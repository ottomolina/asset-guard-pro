import { inject, Injectable } from '@angular/core';
import { Camera } from '@capacitor/camera';
import { LanguageService } from './language.service';
import { AlertService } from './alerts.service';
import { PlatformService } from './platform.service';
import { SettingsService } from './settings.service';

@Injectable({
    providedIn: 'root'
})
export class PermissionsService {
    private translate = inject(LanguageService);
    private alert = inject(AlertService);
    private platform = inject(PlatformService);
    private settings = inject(SettingsService);

    public async requestCameraPermission() {
        if (this.platform.isWeb()) {
            return this.ensureWebPermission();
        }
        let state = await Camera.checkPermissions();

        if (state.camera !== 'granted') {
            const requested = await Camera.requestPermissions({ permissions: ['camera'] });
            state = requested;
        }

        if (state.camera === 'granted') {
            return true;
        }

        await this.notifyPermissionDenied('CAMERA_DENIED');
        return false;
    }

    private async ensureWebPermission(): Promise<boolean> {
        if (!navigator.mediaDevices?.getUserMedia) {
            await this.notifyPermissionDenied('CAMERA_DENIED');
            return false;
        }

        try {
            if (navigator.permissions?.query) {
                const status = await navigator.permissions.query({ name: 'camera' as PermissionName });
                if (status.state === 'denied') {
                    await this.notifyPermissionDenied('CAMERA_DENIED');
                    return false;
                }
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            stream.getTracks().forEach((track) => track.stop());
            return true;
        } catch {
            await this.notifyPermissionDenied('CAMERA_DENIED');
            return false;
        }
    }

    private async notifyPermissionDenied(typePermission: string): Promise<void> {
        const message = this.translate.instant(`PERMISSIONS.${typePermission}.MESSAGE`);
        
        if(!this.platform.isNativePlatform()) {
            const header = this.translate.instant(`PERMISSIONS.${typePermission}.TITLE`);
            await this.alert.confirm(
                message,
                header,
                () => {
                    this.goToSettings();
                }
            )
        } else {
            await this.alert.error(message);
        }
    }

    private async goToSettings() {
        await this.settings.openLocation();
    }
}