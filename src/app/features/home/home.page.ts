import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { folderOpenOutline } from 'ionicons/icons';
import { TranslatePipe } from '@ngx-translate/core';
import { HeaderComponent, CardNoFlashComponent, ContainerComponent, ButtonComponent } from "src/app/shared/components/";
import { AssetItemContentComponent, SkeletonListComponent, NoDataComponent, ButtonQrComponent } from "../components";
import { AssetDetail } from 'src/app/core/models';
import { AssetsService } from 'src/app/core/services';
import { NavigationService } from 'src/app/shared/modules';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, HeaderComponent, CardNoFlashComponent, AssetItemContentComponent,
    AsyncPipe, ContainerComponent, SkeletonListComponent, NoDataComponent, ButtonComponent, TranslatePipe, ButtonQrComponent]
})
export class HomePage implements OnInit {
  private assetService = inject(AssetsService);
  private nav = inject(NavigationService);

  public listAssets$: Observable<Array<AssetDetail>>;

  constructor() {
    addIcons({ folderOpenOutline });
  }

  ngOnInit() {
    this.loadAssets();
  }

  public loadAssets() {
    this.listAssets$ = this.assetService.getAssets(
      true
    );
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
