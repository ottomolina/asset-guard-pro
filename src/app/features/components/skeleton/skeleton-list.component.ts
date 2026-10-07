import { Component } from '@angular/core';
import { SkeletonComponent, TYPE_SKELETON } from './skeleton.component';

@Component({
    selector: 'skeleton-list',
    templateUrl: './skeleton.component.html',
    styleUrls: ['./skeleton.component.scss'],
})
export class SkeletonListComponent extends SkeletonComponent {
    override type = TYPE_SKELETON.LIST;
}
