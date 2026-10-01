import { inject, Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular/standalone';
import { LanguageService } from './language.service';

@Injectable({
    providedIn: 'root'
})
export class LoadingService {

    private translate = inject(LanguageService)
    private loadingCtrl = inject(LoadingController);
    private instanceLoader: HTMLIonLoadingElement | undefined;

    public async show(message?: string) {
        this.instanceLoader = await this.loadingCtrl.create({
            message: message || this.translate.instant('APP.MSG_LOADING'),
            spinner: 'lines',
            cssClass: 'glass-loading',
            translucent: true
        });
        await this.instanceLoader.present();
        return this.instanceLoader;
    }

    public changeMessage(message: string) {
        if(!this.instanceLoader) {
            return;
        }
        this.instanceLoader.message = message;
    } 
  
    public async dismiss() {
        this.instanceLoader = undefined;
        return await this.loadingCtrl.dismiss();
    }
}