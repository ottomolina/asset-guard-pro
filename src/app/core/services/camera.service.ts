import { inject, Injectable } from '@angular/core';
import { Camera, EncodingType, MediaTypeSelection } from '@capacitor/camera';
import heic2any from 'heic2any';
import { PlatformService } from 'src/app/shared/modules';

export interface ProcessedPhoto {
  webPath: string;
}

@Injectable({
  providedIn: 'root',
})
export class CameraService {
  private platform = inject(PlatformService);
  
  public async takePhoto(): Promise<ProcessedPhoto> {
    try {
      const result = await Camera.takePhoto({
        quality: 70,
        encodingType: EncodingType.JPEG,
        correctOrientation: true,
        includeMetadata: true,
        targetWidth: 1920,
        targetHeight: 1080
      });

      return {
        webPath: result.webPath
      } as ProcessedPhoto;
    } catch (error: any) {
      const message = error.code ? `[${error.code}] ${error.message}` : error.message;
      console.error('takePhoto failed:', message);
      throw new Error('The photo could not be captured. Retry again.')
    }
  }

  public async selectFromGallery() {
    try {
      const isWeb = !this.platform.isNativePlatform();
      if(isWeb) {
        return await this.selectFromGalleryOnWeb();
      } else {
        return await this.selectFromGalleryOnNative();
      }
    } catch (error: any) {
      const message = error.code ? `[${error.code}] ${error.message}` : error.message;
      console.error('chooseFromGallery failed:', message);
      throw new Error('An error occurred while processing the selected image.')
    }
  }

  private async selectFromGalleryOnNative(): Promise<ProcessedPhoto | null> {
    const result = await Camera.chooseFromGallery({
      mediaType: MediaTypeSelection.Photo,
      limit: 1,
      includeMetadata: true,
    });
    const { results: photos } = result;
    if (photos && photos.length > 0) {
      return {
        webPath: photos[0].webPath,
      } as ProcessedPhoto;
    }
    throw new Error('It was not possible to process the selected image.');
  }

  // PWA / Web Flow: Allows HEIC y process with heic2any
  private async selectFromGalleryOnWeb(): Promise<ProcessedPhoto | null> {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*, .heic, .heif';

      input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) {
          reject('No file selected.');
          return;
        }
        const isHeic = file.name.toLowerCase().endsWith('.heic') || 
                       file.name.toLowerCase().endsWith('.heif') || 
                       file.type === 'image/heic';

        try {
          let finalBlob: Blob = file;
          if (isHeic) {
            finalBlob = await this.convertHeicToImage(file) as Blob;
          }

          resolve({
            webPath: URL.createObjectURL(finalBlob)
          });
        } catch (error) {
          console.error('Error processing image with heic2any:', error);
          reject(error);
        }
      };

      input.oncancel = () => resolve(null);
      input.click();
    });
  }

  private async convertHeicToImage(heicBlob: Blob) {
    const converted = await heic2any({
      blob: heicBlob,
      toType: 'image/png',
      quality: 0.8
    });
    return converted;
  }

}
