import { CapacitorBarcodeScanner } from '@capacitor/barcode-scanner';

window.scannerPurpose = 'add';
window.scannerActive = false;

window.startScanner = async function (purpose = 'add') {
  if (window.scannerActive) return;
  window.scannerPurpose = purpose;
  window.scannerActive = true;

  try {
    const result = await CapacitorBarcodeScanner.scanBarcode({
      hint: 17,
      scanInstructions: 'وجّه الكاميرا نحو الباركود',
      scanText: 'مسح',
      cameraDirection: 1,
      scanOrientation: 3,
      android: { scanningLibrary: 'zxing' },
      web: { scannerFPS: 15 }
    });

    const barcode = String(result?.ScanResult ?? '').trim();
    if (barcode && typeof window.handleScannedBarcode === 'function') {
      window.handleScannedBarcode(barcode);
    }
  } catch (error) {
    const message = error?.message || String(error);
    if (!/cancel|dismiss/i.test(message)) {
      alert('تعذر قراءة الباركود: ' + message);
    }
  } finally {
    window.scannerActive = false;
  }
};

window.stopScanner = async function () {
  window.scannerActive = false;
};
