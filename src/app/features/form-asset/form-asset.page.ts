import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { addIcons } from 'ionicons';
import { cameraOutline } from 'ionicons/icons';

import { HeaderComponent, ContainerComponent, InputComponent, ButtonUploadComponent, ButtonComponent, SelectComponent } from "src/app/shared/components";
import { AlertService, ImageService, LanguageService, LoadingService, NavigationService } from 'src/app/shared/modules';
import { AssetDetail } from 'src/app/core/models';
import { AssetsService } from 'src/app/core/services';
import { SelectOption } from 'src/app/shared/interfaces/select-option';

@Component({
  selector: 'app-form-asset',
  templateUrl: './form-asset.page.html',
  styleUrls: ['./form-asset.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, ReactiveFormsModule, HeaderComponent, ContainerComponent,
    TranslatePipe, InputComponent, ButtonUploadComponent, ButtonComponent, SelectComponent]
})
export class FormAssetPage implements OnInit {
  private nav = inject(NavigationService);
  private loading = inject(LoadingService);
  private alert = inject(AlertService);
  private translate = inject(LanguageService);
  private imageService = inject(ImageService);
  private assetService = inject(AssetsService);

  public title: string = ''
  public asset: AssetDetail | null;
  public image: string = '';
  public selectOptions: Array<SelectOption> = [
    { value: 0, text: 'DETAIL_ASSET.STATUS_TEXT.ACTIVE' },
    { value: 1, text: 'DETAIL_ASSET.STATUS_TEXT.REPAIR' },
    { value: 2, text: 'DETAIL_ASSET.STATUS_TEXT.UNFUNCTIONAL' },
  ];
  
  public form: FormGroup
  constructor(
    private formBuilder: FormBuilder,
  ) {
    addIcons({ cameraOutline });
  }
  
  ngOnInit() {
    this.asset = this.nav.getData<AssetDetail>();
    if(this.asset) {
      this.image = this.asset.image;
    }
    this.form = this.formBuilder.group({
      name:       [this.asset ? this.asset.name         : '', [Validators.required, Validators.minLength(2), Validators.maxLength(64)]],
      serial:     [this.asset ? this.asset.serialNumber : '', [Validators.required, Validators.minLength(4), Validators.maxLength(20)]],
      location:   [this.asset ? this.asset.location     : '', [Validators.required]],
      department: [this.asset ? this.asset.department   : '', [Validators.required]],
      image:      [this.asset ? this.asset.image        : '', [Validators.required]],
      status:     [this.asset ? this.asset.status       : '', [Validators.required]]
    });
  }

  public backToHome() {
    this.nav.back();
  }

  public loadImage(webPath: string) {
    this.form.controls['image'].setValue(webPath?webPath:'');
  }

  private getAssetData(): AssetDetail | undefined {
    const { name, serial, location, department, image, status } = this.form.value;
    if(this.asset && (
      this.asset.name === name &&
      this.asset.serialNumber === serial &&
      this.asset.location === location &&
      this.asset.department === department &&
      this.asset.image === image &&
      this.asset.status === status
      )
    ) {
      this.alert.toast({ message: this.translate.instant('FORM_ASSET.NO_CHANGES') });
      return undefined;
    } else if(this.form.invalid) {
      return undefined;
    }
    const asset = new AssetDetail();
    if(!this.asset || (this.asset && this.asset.name !== name)) {
      asset.name = name;
    }
    if(!this.asset || (this.asset && this.asset.serialNumber !== serial)) {
      asset.serialNumber = serial;
    }
    if(!this.asset || (this.asset && this.asset.location !== location)) {
      asset.location = location;
    }
    if(!this.asset || (this.asset && this.asset.department !== department)) {
      asset.department = department;
    }
    if(!this.asset || (this.asset && this.asset.status !== status)) {
      asset.status = status;
    }
    if(!this.asset) {
      asset.state = true;
    }
    if(!this.asset || (this.asset && this.asset.image !== image)) {
      asset.loadStatus = 'pending';
    }
    return asset;
  }

  public async saveAsset() {
    let ref;
    let id: string = '';
    try {
      const data = this.getAssetData();
      if(!data) {
        return;
      }
      await this.loading.show();
      if(!this.asset) {
        ref = await this.assetService.add(data);
        id = ref.id;
      } else {
        ref = await this.assetService.update(this.asset.id!, data);
        id = this.asset.id!;
      }

      if(!this.asset || (this.asset && this.asset.image !== this.form.value.image)) {
        this.loading.changeMessage(this.translate.instant('FORM_ASSET.MESSAGES.UPLOAD_IMAGE'));

        const image = await this.imageService.uploadToCloudinary(this.form.value.image);
        this.loading.changeMessage(this.translate.instant('FORM_ASSET.MESSAGES.FINISH'));
  
        const asset = new AssetDetail();
        asset.image = image.secure_url;
        asset.loadStatus = 'completed';
  
        await this.assetService.update(id, asset);
        this.asset && (this.asset.image = asset.image);
      }
      
      await this.loading.dismiss();
      await this.alert.toast({ message: this.translate.instant('FORM_ASSET.MESSAGES.SUCCESS') });

      setTimeout(() => {
        this.backToHome();
      }, 100);

    } catch(error) {
      if(this.asset) {
        await this.assetService.update(this.asset.id!, this.asset);
      } else {
        id !== '' && await this.assetService.delete(id);
      }
      await this.loading.dismiss();
      console.error('error', error);
      this.alert.error(this.translate.instant('FORM_ASSET.MESSAGES.ERROR'));
    }
  }

}
