import { Pipe, PipeTransform } from '@angular/core';

export enum STATUS_ASSET {
    ACTIVE = 0,
    REPAIR = 1,
    UNFUNCTIONAL = 2
}

@Pipe({
  name: 'assetStatusLabel',
  standalone: true
})
export class AssetStatusLabelPipe implements PipeTransform {

    private readonly statusMap: Record<number, string> = {
        [STATUS_ASSET.ACTIVE]: 'active',
        [STATUS_ASSET.REPAIR]: 'repair',
        [STATUS_ASSET.UNFUNCTIONAL]: 'unfunctional'
    };

    transform(status: number | null | undefined): string {
        if (status === null || status === undefined) {
            return '';
        }
        return this.statusMap[status] ?? 'unknown';
    }
}