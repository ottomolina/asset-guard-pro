import { inject, Injectable } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular/standalone';
import { Color } from '../interfaces';
import { LanguageService } from './language.service';

@Injectable({
    providedIn: 'root'
})
export class AlertService {
    private toastCtrl = inject(ToastController);
    private alertController = inject(AlertController);
    private translate = inject(LanguageService);

    public async toast(message: string, color?: Color, duration=3000) {
        const toast = await this.toastCtrl.create({
            message,
            swipeGesture: 'vertical',
            duration: duration,
            position: 'bottom',
            color
        });
        await toast.present();
    }

    private async alert(message: string,
                        callback?: () => void,
                        cssClass?: string,
                        backdropDismiss = false,
    ) {
        const alert = await this.alertController.create({
            backdropDismiss,
            message,
            buttons: [{ 
                id: 'btn-accept',
                text: this.translate.instant('APP.BUTTONS.OK'),
                handler: callback
            }],
            mode: 'ios',
            cssClass: 'glass-alert ' + (cssClass ? cssClass : '')
        });
        await alert.present();
        return alert;
    }

    public success(message: string, callback?: () => void) {
        return this.alert(
            message,
            callback,
            'glass-alert-success',
            false,
        );
    }
    public error(message: string, callback?: () => void) {
        return this.alert(
            message,
            callback,
            'glass-alert-error',
            false,
        );
    }
    public warning(message: string, callback?: () => void) {
        return this.alert(
            message,
            callback,
            'glass-alert-warning',
            false,
        );
    }
    public info(message: string, callback?: () => void) {
        return this.alert(
            message,
            callback,
            'glass-alert-info',
            false,
        );
    }

    public async confirm(message: string, header?: string, callbackYes?: () => void, callbackNo?: () => void, showCancel: boolean = false) {
        let alert: HTMLIonAlertElement = await this.alertController.create({
            backdropDismiss: false,
            mode: 'ios',
            header,
            message,
            cssClass: 'glass-alert glass-alert-confirm'
        });
        if (callbackYes) {
            alert.buttons = [
                { text: this.translate.instant('APP.BUTTONS.YES'), handler: callbackYes, id: 'btnYes' },
                { text: this.translate.instant('APP.BUTTONS.NO'), handler: callbackNo, role: 'cancel', id: 'btnNo' },
            ];
        } else {
            alert.buttons = [this.translate.instant('APP.BUTTONS.OK')];
        }
        if(showCancel) {
            alert.buttons = [
                ...alert.buttons,
                { text: this.translate.instant('APP.BUTTONS.CANCEL'), id: 'btnCancel' }
            ]
        }
        await alert.present();
        return alert;
    }
}