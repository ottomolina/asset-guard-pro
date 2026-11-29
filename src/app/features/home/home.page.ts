import { Component, inject, OnInit, signal } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { IonContent, IonFabButton, IonFab, IonIcon } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { folderOpenOutline, scanOutline } from 'ionicons/icons';
import { TranslatePipe } from '@ngx-translate/core';
import { HeaderComponent, CardNoFlashComponent, ContainerComponent, ButtonComponent, SearchbarComponent } from "src/app/shared/components/";
import { AssetItemContentComponent, SkeletonListComponent, NoDataComponent } from "../components";
import { AssetDetail } from 'src/app/core/models';
import { AssetsService, AuthApiService, BarcodeScannerService } from 'src/app/core/services';
import { AlertService, LanguageService, LoadingService, NavigationService } from 'src/app/shared/modules';

export interface AssetsData {
  data: AssetDetail[];
  error: boolean;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, HeaderComponent, CardNoFlashComponent, AssetItemContentComponent,
    AsyncPipe, ContainerComponent, SkeletonListComponent, NoDataComponent, ButtonComponent, TranslatePipe, SearchbarComponent,
    IonFabButton, IonFab, IonIcon ]
})
export class HomePage implements OnInit {
  private barcodeScannerService = inject(BarcodeScannerService);
  private authService = inject(AuthApiService);
  private loadingService = inject(LoadingService);
  private assetService = inject(AssetsService);
  private translate = inject(LanguageService);
  private alert = inject(AlertService);
  private nav = inject(NavigationService);

  public listAssets$: Observable<AssetsData>;
  public loading = signal(false);
  public isSearching: boolean;

  constructor() {
    addIcons({ folderOpenOutline, scanOutline });
  }

  ngOnInit() {
    this.loadAssets();
  }

  public loadAssets(name?: string) {
    this.loading.set(true);
    this.listAssets$ = this.assetService.getAssets(
      { state: true }
    ).pipe(
      map((data) => {
        if(name) {
          data = data.filter(
            asset =>
              asset.name.toLowerCase().includes(name.toLowerCase()) ||
              asset.department.toLowerCase().includes(name.toLowerCase())
          );
        }
        this.loading.set(false);
        return { data, error: false }
      }),
      startWith({ data: [], error: false }),
      catchError((err) => {
        this.loading.set(false)
        console.error('Error loading assets:', err);
        return of({ data: [], error: true });
      })
    );;
  }

  private timeout: any;
  public searchAsset(word: string) {
    this.isSearching = !!word;
    this.loading.set(true);
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      this.loadAssets(word);
    }, this.isSearching ? 750 : 100);
  }

  public goToFormAsset() {
    this.nav.navigateForward('form-asset');
  }

  public editAsset(item: AssetDetail) {
    this.nav.navigateForward(`detail-asset/${item.id}`, { source: 'search' });
  }

  public async scanQr() {
    (document.activeElement as HTMLElement)?.blur();
    try {
      const qr = await this.barcodeScannerService.scan();
      if(qr) {
        this.qrScanned(qr.trim());
      }
    } catch(error) {
      console.error('error', error);
      this.alert.error(this.translate.instant('QR_BUTTON.MESSAGES.ERROR_SCANNING'));
    }
  }
  public qrScanned(assetid: string) {
    this.nav.navigateForward(`detail-asset/${assetid}`, { source: 'qr' });
  }

  public async logout() {
    try {
      await this.loadingService.show(this.translate.instant('APP.LOGOUT.MESSAGE'));
      await this.authService.logout();
      await this.loadingService.dismiss();

      setTimeout(() => {
        this.nav.navigateRoot('/auth');
      }, 500);
        
    } catch (error: any) {
      await this.loadingService.dismiss();
      const message = this.translate.instant('APP.LOGOUT.ERROR');
      this.alert.toast({ message, color: 'danger' });
    }
  }

}
