import { Component, Input, OnInit, inject } from '@angular/core';
import { HeaderComponent, ButtonComponent } from 'src/app/shared/components';
import { IonContent, IonSpinner, IonImg, ModalController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { downloadOutline, shareSocialOutline } from 'ionicons/icons';
import { TranslatePipe } from '@ngx-translate/core';
import { MediaService, QrCodeService } from 'src/app/core/services';
import { AlertService, LanguageService, PlatformService } from 'src/app/shared/modules';
import { ShareService } from 'src/app/core/services/share.service';

@Component({
  selector: 'app-qr-modal',
  templateUrl: './qr-modal.component.html',
  styleUrls: ['./qr-modal.component.scss'],
  imports: [HeaderComponent, IonContent, IonSpinner, IonImg, ButtonComponent, TranslatePipe],
})
export class QrModalComponent  implements OnInit {
  @Input() assetId: string;
  @Input() name: string;

  private modalCtrl = inject(ModalController);
  private alert = inject(AlertService);
  private platform = inject(PlatformService);
  private mediaService = inject(MediaService);
  private shareService = inject(ShareService);
  private translate = inject(LanguageService);
  private qrCodeService = inject(QrCodeService);

  private qrBlob: Blob | null = null;
  public isLoading: boolean = true;
  public qrImageUrl: string = '';

  constructor() {
    addIcons({ downloadOutline, shareSocialOutline });
  }

  ngOnInit() {
    this.fetchQrBlob();
  }

  fetchQrBlob() {
    this.isLoading = true;
    this.qrCodeService.generate(this.assetId).subscribe({
      next: (blob) => {
        this.qrBlob = blob;
        this.qrImageUrl = URL.createObjectURL(blob);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error generating QR:', err);
        this.isLoading = false;
        this.alert.error(this.translate.instant('QR_MODAL.MESSAGES.ERROR_GENERATE'));
      }
    });
  }

  closeModal() {
    this.modalCtrl.dismiss();
  }

  async shareQr() {
    try {
      if(this.platform.isNativePlatform()) {
        await this.shareService.shareImage({
          title: this.name,
          blobImage: this.qrBlob!,
          text: 'QR_MODAL.TEXT_SHARE'
        });
      } else {
        console.warn('This environment does not support direct file sharing. The image has been downloaded.');
        await this.downloadQr();
      }
    } catch(error) {
      console.error('An error occured', error);
      this.alert.error(this.translate.instant('QR_MODAL.MESSAGES.ERROR_SHARING'));
    }
  }

  private getUrlToDownload() {
    return `${this.qrCodeService.apiQr}${encodeURIComponent(this.assetId)}`;
  }

  async downloadQr() {
    try {
      await this.mediaService.downloadImage(this.getUrlToDownload());
      this.alert.toast({ message: this.translate.instant('QR_MODAL.MESSAGES.SUCCESS_SAVING')});

    } catch (error) {
      console.error('error', error);
      this.alert.error(this.translate.instant('QR_MODAL.MESSAGES.ERROR_SAVING'));
    }
  }

}
