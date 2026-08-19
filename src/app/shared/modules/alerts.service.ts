import { inject, Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular/standalone';
import { Color } from '../interfaces';

@Injectable({
    providedIn: 'root'
})
export class AlertService {
    private toastCtrl = inject(ToastController);

    public async toast(message: string, color?: Color, duration=3000) {
        const toast = await this.toastCtrl.create({
            message,
            duration: duration,
            position: 'bottom',
            color
        });
        await toast.present();
    }
}