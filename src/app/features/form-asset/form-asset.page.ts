import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { addIcons } from 'ionicons';
import { cameraOutline } from 'ionicons/icons';

import { HeaderComponent, ContainerComponent, InputComponent, ButtonUploadComponent, ButtonComponent } from "src/app/shared/components";
import { AlertService, ImageService, LanguageService, LoadingService, NavigationService } from 'src/app/shared/modules';
import { AssetDetail } from 'src/app/core/models';
import { AssetsService } from 'src/app/core/services';

@Component({
  selector: 'app-form-asset',
  templateUrl: './form-asset.page.html',
  styleUrls: ['./form-asset.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, ReactiveFormsModule, HeaderComponent, ContainerComponent, 
    TranslatePipe, InputComponent, ButtonUploadComponent, ButtonComponent]
})
export class FormAssetPage implements OnInit {
  private nav = inject(NavigationService);
  private loading = inject(LoadingService);
  private alert = inject(AlertService);
  private translate = inject(LanguageService);
  private imageService = inject(ImageService);
  private assetService = inject(AssetsService);

  public title: string = ''
  
  public form: FormGroup
  constructor(
    private formBuilder: FormBuilder,
  ) {
    addIcons({ cameraOutline });
  }
  
  ngOnInit() {
    this.form = this.formBuilder.group({
      name: ['' , [Validators.required, Validators.minLength(2), Validators.maxLength(64)]],
      serial: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(20)]],
      location: ['', Validators.required],
      department: ['', Validators.required],
      image: ['', [Validators.required]]
    });
  }

  public backToHome() {
    this.nav.back();
  }

  public loadImage(webPath: string) {
    this.form.controls['image'].setValue(webPath?webPath:'');
  }

  private getAssetData(): AssetDetail | undefined {
    const { name, serial, location, department, image } = this.form.value;
    if(this.form.invalid) {
      return undefined;
    }
    const asset = new AssetDetail();
    asset.name = name;
    asset.serialNumber = serial;
    asset.location = location;
    asset.department = department;
    asset.state = true;
    asset.status = 0;
    asset.loadStatus = 'pending';
    return asset;
  }

  public async saveAsset() {
    let ref;
    try {
      const data = this.getAssetData();
      if(!data) {
        return;
      }
      await this.loading.show();
      ref = await this.assetService.add(data);

      this.loading.changeMessage(this.translate.instant('FORM_ASSET.MESSAGES.UPLOAD_IMAGE'));

      const image = await this.imageService.uploadToCloudinary(this.form.value.image);
      this.loading.changeMessage(this.translate.instant('FORM_ASSET.MESSAGES.FINISH'));

      const asset = new AssetDetail();
      asset.image = image.secure_url;
      asset.loadStatus = 'completed';

      await this.assetService.update(ref.id, asset);
      
      await this.loading.dismiss();
      await this.alert.toast(this.translate.instant('FORM_ASSET.MESSAGES.SUCCESS'));

      setTimeout(() => {
        this.backToHome();
      }, 100);

    } catch(error) {
      ref && await this.assetService.delete(ref.id);
      await this.loading.dismiss();
      console.error('error', error);
      this.alert.error(this.translate.instant('FORM_ASSET.MESSAGES.ERROR'));
    }
  }

}
