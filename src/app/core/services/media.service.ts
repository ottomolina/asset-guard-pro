
import { inject, Injectable } from '@angular/core';
import { Media } from '@capacitor-community/media';
import { PlatformService } from 'src/app/shared/modules';

@Injectable({
    providedIn: 'root'
})
export class MediaService {
    private platform = inject(PlatformService);
    private readonly albumName = 'AssetGuardPro';

    public async downloadImage(imageUrl: string): Promise<void> {
        try {
            const platform = this.platform.getPlatform();
            if (platform === 'web') {
                const response = await fetch(imageUrl);
                if (!response.ok) {
                    throw new Error('Could not get the image.');
                }
                const blob = await response.blob();
                const blobUrl = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = blobUrl;
                link.download = `image_${Date.now()}.png`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(blobUrl);
                return;
            }
            const options: {
                path: string;
                albumIdentifier?: string;
                fileName?: string;
            } = {
                path: imageUrl
            };

            if (platform === 'android') {
                let { albums } = await Media.getAlbums();
                let album = albums.find( a => a.name === this.albumName );
                if (!album) {
                    await Media.createAlbum({
                        name: this.albumName
                    });
                    ({ albums } = await Media.getAlbums());
                    album = albums.find( a => a.name === this.albumName );
                }
                if (!album) {
                    throw new Error('Could not get the album.');
                }
                options.albumIdentifier = album.identifier;
                options.fileName = `image_${Date.now()}`;
            }
            await Media.savePhoto(options);
        } catch (error) {
            console.error('Error while saving image', error);
            throw error;
        }
    }
}
