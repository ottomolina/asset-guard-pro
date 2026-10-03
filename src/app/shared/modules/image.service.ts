import { HttpClient } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
import { inject, Injectable } from '@angular/core';
import { removeBackground } from '@imgly/background-removal';
import { firstValueFrom } from 'rxjs';

import { environment } from 'src/environments/environment';

export interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
}

@Injectable({
    providedIn: 'root'
})
export class ImageService {
    private sanitizer = inject(DomSanitizer);
    private http = inject(HttpClient);

    private readonly CLOUD_NAME = environment.CLOUDINARY.CLOUD_NAME;
    private readonly API_UPLOAD = environment.CLOUDINARY.API_UPLOAD.replace('{CLOUD_NAME}', this.CLOUD_NAME);
    private readonly PRESET_UPLOAD = environment.CLOUDINARY.PRESET_UPLOAD;

    private async webPathToBlob(webPath: string): Promise<Blob>{
        const response = await fetch(webPath);
        return response.blob();
    }

    public async uploadToCloudinary(imageWebPath: string): Promise<CloudinaryUploadResponse> {
        const fileToUpload: Blob = await this.webPathToBlob(imageWebPath);

        const formData = new FormData();
        formData.append('file', fileToUpload, `photo_${Date.now()}.png`);
        formData.append('upload_preset', this.PRESET_UPLOAD);

        const response = await firstValueFrom(
            this.http.post<CloudinaryUploadResponse>(this.API_UPLOAD, formData)
        );
        return response;
    }

    public async removeBackground(webPath: string): Promise<string> {
        const blobResult: Blob = await removeBackground(webPath);
        const urlResult = URL.createObjectURL(blobResult);
        const processedImage = this.sanitizer.bypassSecurityTrustUrl(urlResult);
        return (processedImage as any).changingThisBreaksApplicationSecurity as string;
    }
}