import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { IonFab, IonFabButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { scanOutline } from 'ionicons/icons';
import { BarcodeScannerService } from 'src/app/core/services';
import { AlertService, LanguageService } from 'src/app/shared/modules';

@Component({
  selector: 'app-button-qr',
  templateUrl: './button-qr.component.html',
  styleUrls: ['./button-qr.component.scss'],
  imports: [IonFab, IonFabButton, IonIcon],
})
export class ButtonQrComponent  implements OnInit {
  @Output() public onScanQR = new EventEmitter<string>();

  private barcodeScannerService = inject(BarcodeScannerService);
  private translate = inject(LanguageService);
  private alert = inject(AlertService);

  constructor() {
    addIcons({ scanOutline });
  }

  ngOnInit() {}

  public async scanQr() {
    (document.activeElement as HTMLElement)?.blur();
    try {
      const qr = await this.barcodeScannerService.scan();
      if(qr) {
        this.onScanQR.emit(qr.trim());
      }
    } catch(error) {
      console.error('error', error);
      this.alert.error(this.translate.instant('QR_BUTTON.MESSAGES.ERROR_SCANNING'));
    }
  }

}
