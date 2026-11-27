import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonImg, IonLabel, ModalController } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { map, startWith, catchError, of, filter } from 'rxjs';

import { HeaderComponent, ContainerComponent, ButtonComponent, ButtonIconComponent } from 'src/app/shared/components';
import { AlertService, LanguageService, LoadingService, NavigationService } from 'src/app/shared/modules';
import { AssetDetail } from 'src/app/core/models';
import { AssetStatusLabelPipe, FirestoreDatePipe } from 'src/app/shared/pipes';
import { AssetsService } from 'src/app/core/services';
import { firstValueFrom, Observable } from 'rxjs';
import { AssetNotFoundComponent, QrModalComponent, SkeletonDetailComponent } from '../components';
import { addIcons } from 'ionicons';
import { qrCodeOutline } from 'ionicons/icons';

interface DataObservable {
  loading: boolean;
  data: AssetDetail | null,
  error: boolean;
}

@Component({
  selector: 'app-detail-asset',
  templateUrl: './detail-asset.page.html',
  styleUrls: ['./detail-asset.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, HeaderComponent, TranslatePipe, ContainerComponent, IonImg, IonLabel,
    AssetStatusLabelPipe, ButtonComponent, SkeletonDetailComponent, ButtonIconComponent, AssetNotFoundComponent, FirestoreDatePipe]
})
export class DetailAssetPage implements OnInit {
  private nav = inject(NavigationService);
  private assetService = inject(AssetsService);
  private loading = inject(LoadingService);
  private translate = inject(LanguageService);
  private alert = inject(AlertService);
  private modalCtrl = inject(ModalController)

  public data$: Observable<DataObservable>;
  public id: string | null;
  public source: 'search' | 'qr';

  constructor() {
    addIcons({ qrCodeOutline });
  }

  ngOnInit() {
  }
  
  ionViewWillEnter() {
    const id = this.nav.getParamByName('id');
    const data = this.nav.getData<{source:'search'|'qr'}>();
    if(data) {
      this.source = data.source;
    }
    this.id = id;
    if(id) {
      this.data$ = this.assetService.getAssetById(id).pipe(
        map(item => ({ loading: false, data: item, error: false })),
        startWith({ loading: true, data: null, error: false }),
        catchError(() => of({ loading: false, data: null, error: true }))
      );
    }
  }

  public eventBack() {
    this.nav.back();
  }

  private async getAsset(): Promise<AssetDetail|null> {
    return firstValueFrom(this.data$.pipe(
      filter(state => !state.loading && state.data !== null),
      map(state => state.data)
    ));
  }

  public async goToFormAsset() {
    const asset = await this.getAsset();
    this.nav.navigateForward('form-asset', asset);
  }

  public async eventArchive() {
    this.alert.confirm(
      this.translate.instant('DETAIL_ASSET.MESSAGES.CONFIRM_ARCHIVE.DESCRIPTION'),
      this.translate.instant('DETAIL_ASSET.MESSAGES.CONFIRM_ARCHIVE.TITLE'),
      () => { this.processArchive() }
    )
  }

  public async processArchive() {
    try {
      await this.loading.show();
      const item = await this.getAsset();
      if(!item) {
        this.alert.error(this.translate.instant('APP.MESSAGES.UNEXPECTED_ERROR'));
        await this.loading.dismiss();
        return;
      }
      const { id } = item;
      const asset = new AssetDetail();
      asset.state = false;
      await this.assetService.update(id!, asset);
      await this.loading.dismiss();
      await this.alert.toast({
        message: this.translate.instant('DETAIL_ASSET.MESSAGES.SUCCESS_ARCHIVE'),
        countdown: 5,
        buttonText: this.translate.instant('APP.BUTTONS.UNDO'),
        onClicButton: () => {this.undoArchiveAsset()}
      });
      setTimeout(() => {
        this.nav.back();
      }, 750);

    } catch(error) {
      await this.loading.dismiss();
      console.error('error', error);
      this.alert.error(this.translate.instant('FORM_ASSET.MESSAGES.ERROR'));
    }
  }

  private async undoArchiveAsset() {
    try {
      const item = await this.getAsset();
      if(!item) {
        this.alert.error(this.translate.instant('APP.MESSAGES.UNEXPECTED_ERROR'));
        return;
      }
      const { id } = item;
      const asset = new AssetDetail();
      asset.state = true;
      await this.assetService.update(id!, asset);
    } catch(error) {
      console.error('error', error);
      this.alert.toast({
        message: this.translate.instant('DETAIL_ASSET.MESSAGES.ERROR_UNDO_ARCHIVE')
      });
    }
  }

  public async generateQr() {
    const asset = await this.getAsset();

    const modal = await this.modalCtrl.create({
      component: QrModalComponent,
      componentProps: {
        assetId: asset!.id!,
        name: asset!.name
      },
      backdropDismiss: false
    });

    await modal.present();
  }

}
