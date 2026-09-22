import { inject, Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular/standalone';
import { LanguageService } from './language.service';

@Injectable({
    providedIn: 'root'
})
export class LoadingService {

    private translate = inject(LanguageService)
    private loadingCtrl = inject(LoadingController);
    private isLoading = false;
    

    public async show(message?: string) {
        this.isLoading = true;
        return await this.loadingCtrl.create({
            message: message || this.translate.instant('APP.MSG_LOADING'),
            spinner: 'lines',
            cssClass: 'glass-loading',
            translucent: true
        }).then(a => {
            a.present().then(() => {
                if(!this.isLoading) {
                    a.dismiss().then(() => { });
                }
            });
        });
    }
  
    public async dismiss() {
        this.isLoading = false;
        return await this.loadingCtrl.dismiss().then(() => { }).catch(() => {} );
    }
}