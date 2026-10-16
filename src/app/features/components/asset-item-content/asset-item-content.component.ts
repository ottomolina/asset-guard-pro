import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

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

  @Output() public onPress = new EventEmitter<AssetDetail>();

  constructor() { }

  ngOnInit() { }

  public pressCard() {
    this.onPress.emit(this.item);
  }

}
