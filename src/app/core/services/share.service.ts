import { inject, Injectable } from '@angular/core';
import { Share } from '@capacitor/share';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { LanguageService } from 'src/app/shared/modules';

export interface ShareOptions {
    title: string;
    text: string;
    blobImage: Blob;
}

@Injectable({
    providedIn: 'root'
})
export class ShareService {
    private translate = inject(LanguageService);

    public async shareImage(options: ShareOptions) {
        try {
            const base64 = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const result = reader.result as string;
                    resolve(result.split(',')[1]);
                };
                reader.onerror = reject;
                reader.readAsDataURL(options.blobImage);
            });

            const file = await Filesystem.writeFile({
                path: `image_${Date.now()}.jpg`,
                data: base64,
                directory: Directory.Cache
            }); 
            await Share.share({
                title: options.title,
                text: this.translate.instant(options.text),
                files: [ file.uri ],
                dialogTitle: this.translate.instant('APP.SERVICES.SHARE.TITLE_DIALOG_IMAGE')
            });
        } catch (error) {
            console.error('Error occured while sharing image:', error);
            throw error;
        }
    }
}