import { inject, Injectable } from '@angular/core';
import { NativeSettings, AndroidSettings, IOSSettings } from 'capacitor-native-settings';
import { PlatformService } from './platform.service';
import { AlertService } from './alerts.service';
import { LanguageService } from './language.service';

@Injectable({
    providedIn: 'root'
})
export class SettingsService {
    private platform = inject(PlatformService);
    private alert = inject(AlertService);
    private translate = inject(LanguageService);

    public async openLocation(): Promise<void> {
        await this.open(AndroidSettings.Location);
    }

    private async open(optionAndroid: AndroidSettings): Promise<void> {
        if(!this.platform.isNativePlatform()){
            return;
        }
        try {
            await NativeSettings.open({ 
                optionAndroid,
                optionIOS: IOSSettings.App
            });
        } catch (error) {
            console.error('Error opening native settings:', error);
            this.alert.toast({ message: this.translate.instant('APP.SETTINGS.ERROR_OPEN') });
        }
    }
}