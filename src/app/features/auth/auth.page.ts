import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonGrid, IonRow, IonCol, IonImg, IonItem, IonLabel, IonInput, IonIcon, IonButton, IonInputPasswordToggle } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { qrCodeOutline } from 'ionicons/icons';
import { TranslatePipe } from '@ngx-translate/core';
import { AlertService, LanguageService, LoadingService, NavigationService } from 'src/app/shared/modules';
import { AuthApiService } from 'src/app/core/services';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonImg, IonItem, IonLabel, IonInput, IonIcon, IonInputPasswordToggle,
    CommonModule, FormsModule,
    IonButton,
    TranslatePipe
]
})
export class AuthPage implements OnInit {
  private translate = inject(LanguageService);
  private loading = inject(LoadingService);
  private alert = inject(AlertService);
  private router = inject(NavigationService)
  private authService = inject(AuthApiService);

  public model = {
    email: '',
    password: '',
  }
  public readonly email = 'admin@assetguard.com';
  public readonly password = 'admin1234';

  constructor() {
    addIcons({ qrCodeOutline });
  }

  ngOnInit() {
  }
  
  public async loginAsGuest() {
    await this.loading.show(this.translate.instant('LOGIN.MESSAGES.LOADING_GUEST'));
    this.processLogin(this.email, this.password);
  }
  
  public async login() {
    if (!this.model.email || !this.model.password) {
      this.alert.toast({
        message: this.translate.instant('LOGIN.MESSAGES.NO_CREDENTIALS'),
        color: 'warning'
      });
      return;
    }
    await this.loading.show(this.translate.instant('LOGIN.MESSAGES.LOADING'));
    await this.processLogin(this.model.email, this.model.password);
  }
  
  private async processLogin(email: string, password: string) {
    try {
      await this.authService.loginWithCredentials(email, password);
      await this.loading.dismiss();

      setTimeout(() => {
        this.router.navigateRoot('/home');
      }, 500);
        
    } catch (error: any) {
      await this.loading.dismiss();
      this.handleError(error.code);
    }
  }

  private async handleError(code: string) {
    let translateKey = 'LOGIN.MESSAGES.ERROR';
    if (code === 'auth/invalid-credential' || code === 'auth/user-not-found' || code === 'auth/wrong-password') {
      translateKey = 'LOGIN.MESSAGES.INVALID_CREDENTIAL';
    } else if (code === 'auth/too-many-requests') {
      translateKey = 'LOGIN.MESSAGES.TOO_MANY_REQUESTS';
    }
    const message = this.translate.instant(translateKey);
    this.alert.toast({ message, color: 'danger' });
  }

}
