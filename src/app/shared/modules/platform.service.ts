import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';

@Injectable({
    providedIn: 'root'
})
export class PlatformService {

    public isNativePlatform() {
        return Capacitor.isNativePlatform();
    }

    public isAndroid() {
        return Capacitor.getPlatform() === 'android'
    }
    
    public isIOS() {
        return Capacitor.getPlatform() === 'ios'
    }
    
    public isWeb() {
        return Capacitor.getPlatform() === 'web'
    }

    public getPlatform() {
        return Capacitor.getPlatform();
    }
}