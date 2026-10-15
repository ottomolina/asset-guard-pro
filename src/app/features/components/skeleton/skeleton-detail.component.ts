import { Component } from '@angular/core';
import { SkeletonComponent, TYPE_SKELETON } from './skeleton.component';

@Component({
    selector: 'skeleton-detail',
    templateUrl: './skeleton.component.html',
    styleUrls: ['./skeleton.component.scss'],
})
export class SkeletonDetailComponent  extends SkeletonComponent {
    override type = TYPE_SKELETON.DETAIL_ASSET;
}
