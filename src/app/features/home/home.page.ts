import { Component, inject, OnInit, signal } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { folderOpenOutline } from 'ionicons/icons';
import { TranslatePipe } from '@ngx-translate/core';
import { HeaderComponent, CardNoFlashComponent, ContainerComponent, ButtonComponent, SearchbarComponent } from "src/app/shared/components/";
import { AssetItemContentComponent, SkeletonListComponent, NoDataComponent, ButtonQrComponent } from "../components";
import { AssetDetail } from 'src/app/core/models';
import { AssetsService } from 'src/app/core/services';
import { NavigationService } from 'src/app/shared/modules';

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
    AsyncPipe, ContainerComponent, SkeletonListComponent, NoDataComponent, ButtonComponent, TranslatePipe, ButtonQrComponent, SearchbarComponent]
})
export class HomePage implements OnInit {
  private assetService = inject(AssetsService);
  private nav = inject(NavigationService);

  public listAssets$: Observable<AssetsData>;
  public loading = signal(false);
  public isSearching: boolean;

  constructor() {
    addIcons({ folderOpenOutline });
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

  public qrScanned(assetid: string) {
    this.nav.navigateForward(`detail-asset/${assetid}`, { source: 'qr' });
  }

}
