import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonImg, IonLabel } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { map, startWith, catchError, of, filter } from 'rxjs';

import { HeaderComponent, ContainerComponent, ButtonComponent } from 'src/app/shared/components';
import { NavigationService } from 'src/app/shared/modules';
import { AssetDetail } from 'src/app/core/models';
import { AssetStatusLabelPipe } from 'src/app/shared/pipes';
import { AssetsService } from 'src/app/core/services';
import { firstValueFrom, Observable } from 'rxjs';
import { SkeletonDetailComponent } from '../components';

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
    AssetStatusLabelPipe, ButtonComponent, SkeletonDetailComponent]
})
export class DetailAssetPage implements OnInit {
  private nav = inject(NavigationService);
  private assetService = inject(AssetsService);
  public data$: Observable<DataObservable>;
  public id: string | null;

  constructor() {
  }

  ngOnInit() {
  }
  
  ionViewWillEnter() {
    const id = this.nav.getParamByName('id');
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

  public async goToFormAsset() {
    const asset = await firstValueFrom(this.data$.pipe(
      filter(state => !state.loading && state.data !== null),
      map(state => state.data)
    ));
    this.nav.navigateForward('form-asset', asset);
  }

}
