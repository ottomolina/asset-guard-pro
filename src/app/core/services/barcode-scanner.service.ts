import { inject, Injectable } from '@angular/core';
import { CapacitorBarcodeScanner, CapacitorBarcodeScannerAndroidScanningLibrary, CapacitorBarcodeScannerTypeHint } from '@capacitor/barcode-scanner';
import { PermissionsService } from 'src/app/shared/modules';

@Injectable({
    providedIn: 'root'
})
export class BarcodeScannerService {
    private permissions = inject(PermissionsService);

    public async scan(): Promise<string|null> {
        try {
            if(!(await this.permissions.requestCameraPermission())) {
                return null;
            }
            const code = await CapacitorBarcodeScanner.scanBarcode({
                hint: CapacitorBarcodeScannerTypeHint.QR_CODE,
                android: {
                    scanningLibrary: CapacitorBarcodeScannerAndroidScanningLibrary.MLKIT
                }
            });
            return code.ScanResult ?? null;
        } catch (error) {
            if (this.isScanCancelled(error)) {
                return null;
            }
            throw error;
        }
    }

    private isScanCancelled(error: unknown): boolean {
        if (!error) {
            return false;
        }
        const errObj = error as { code?: string; message?: string };
        const text = `${errObj.code ?? ''} ${errObj.message ?? String(error)}`.toLowerCase();

        return ['cancel', 'canceled', 'cancelled', 'dismiss', 'user cancelled'].some((word) =>
            text.includes(word)
        );
    }

}