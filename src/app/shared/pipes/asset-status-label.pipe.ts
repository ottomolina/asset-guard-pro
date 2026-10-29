import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export enum STATUS_ASSET {
    ACTIVE = 0,
    REPAIR = 1,
    UNFUNCTIONAL = 2
}

@Pipe({
  name: 'assetStatusLabel',
  standalone: true,
  pure: false
})
export class AssetStatusLabelPipe implements PipeTransform {
    private translate = inject(TranslateService);

    private readonly statusMap: Record<number, string> = {
        [STATUS_ASSET.ACTIVE]: 'active',
        [STATUS_ASSET.REPAIR]: 'repair',
        [STATUS_ASSET.UNFUNCTIONAL]: 'unfunctional'
    };

    transform(status: number | null | undefined, returnForClassName: boolean = false): string {
        if (status === null || status === undefined) {
            return '';
        }
        if(returnForClassName) {
            return this.statusMap[status] ?? 'unknown';
        }
        return this.translate.instant('DETAIL_ASSET.STATUS_TEXT.'+(this.statusMap[status].toUpperCase()));
    }
}