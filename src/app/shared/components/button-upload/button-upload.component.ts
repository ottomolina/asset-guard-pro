import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { addIcons } from 'ionicons';
import { cameraOutline, imagesOutline, trash } from 'ionicons/icons';

import { IonItem, IonIcon, IonLabel, IonPopover, IonSegment, IonSegmentButton, PopoverController, 
         IonToggle, IonButton, IonButtons, IonImg } from '@ionic/angular/standalone';
import { CameraService } from 'src/app/core/services';
import { AlertService, ImageService, LanguageService, LoadingService } from '../../modules';


@Component({
  selector: 'app-button-upload',
  templateUrl: './button-upload.component.html',
  styleUrls: ['./button-upload.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonItem, IonIcon, IonLabel, IonPopover, IonSegment, IonSegmentButton, 
    IonToggle, TranslatePipe, IonButton, IonButtons, IonImg]
})
export class ButtonUploadComponent  implements OnInit {
  @Input() public label: string = 'APP.BUTTON_UPLOAD.LABEL';
  @Input() public required: boolean = false;
  @Input() errorMessage = '';
  @Input() public value = '';

  @Output() public onLoadImage = new EventEmitter();

  private imageService = inject(ImageService);
  private translate = inject(LanguageService);
  private loading = inject(LoadingService);
  private cameraService = inject(CameraService);
  private alert = inject(AlertService);

  public originalImage: string | undefined;
  public processedImage: string | undefined;

  public optionSegment: 'original'|'no-background' = 'original';
  public valueToggle: boolean = false;
  
  public touched: boolean = false;
  private cleanBackground: boolean = false;

  constructor(
    private popoverController: PopoverController,
  ) {
    addIcons({ cameraOutline, imagesOutline, trash });
  }

  ngOnInit() {
    if(this.value !== '') {
      this.originalImage = this.value;
    }
  }

  public async openCamera() {
    try {
      await this.popoverController.dismiss();
      const image = await this.cameraService.takePhoto();
      if(!image) {
        this.touched = true;
        return;
      }
      await this.processImage(image.webPath!);
    } catch(e) {
      const error = e as Error;
      console.error('error', error);
      this.alert.error(error.message);
    }
  }

  public async openGallery() {
    try {
      await this.popoverController.dismiss();
      const image = await this.cameraService.selectFromGallery();
      if(!image) {
        this.touched = true;
        return;
      }
      await this.processImage(image.webPath!);
    } catch(e) {
      const error = e as Error;
      console.error('error', error);
      this.alert.error(error.message);
    }
  }

  private async processImage(webPath: string) {
    this.cleanBackground = false;
    this.touched = false; // To erase error if any
    this.optionSegment = 'original';
    this.originalImage = webPath;
    this.processedImage = undefined;
    this.value = '';

    if(!this.valueToggle) {
      this.onLoadImage.emit(webPath);
      this.touched = true;
      return;
    }

    await this.loading.show(this.translate.instant('APP.BUTTON_UPLOAD.LOADING_ERASE_BACKGROUND'));
    this.processedImage = await this.imageService.removeBackground(webPath);
    this.cleanBackground = true;
    this.onLoadImage.emit(this.processedImage);
    this.optionSegment = 'no-background';
    await this.loading.dismiss();
    this.touched = true;
  }

  public async changeToggle(option: any) {
    const checkedToggle = option.detail.checked;
    if(checkedToggle) {
      if(!this.cleanBackground) {
        await this.processImage(this.originalImage!);
      } else {
        this.optionSegment = 'no-background';
        this.onLoadImage.emit(this.processedImage);
      }
    } else {
      this.optionSegment = 'original';
      this.originalImage && this.onLoadImage.emit(this.originalImage);
    }
  }

  public cleanImage() {
    this.originalImage = undefined;
    this.processedImage = undefined;
    this.optionSegment = 'original';
    this.valueToggle = false;
    this.onLoadImage.emit(undefined);
  }

  get isInvalid(): boolean {
    return this.required && this.touched && (this.originalImage === undefined && this.processedImage === undefined);
  }

  get getError(): string {
    return this.errorMessage;
  }

}
