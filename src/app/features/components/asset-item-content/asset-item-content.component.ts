import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

import { AssetDetail } from 'src/app/core/models';
import { AssetStatusLabelPipe } from 'src/app/shared/pipes';

@Component({
  selector: 'app-asset-item-content',
  templateUrl: './asset-item-content.component.html',
  styleUrls: ['./asset-item-content.component.scss'],
  imports: [CommonModule, AssetStatusLabelPipe]
})
export class AssetItemContentComponent  implements OnInit {
  @Input({ required: true }) public item: AssetDetail;

  constructor() { }

  ngOnInit() { }

}
