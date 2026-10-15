import { Component, Input, OnInit } from '@angular/core';

export enum TYPE_SKELETON {
  LIST = 'list',
  DETAIL_ASSET = 'detail_asset'
}

@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss'],
})
export abstract class SkeletonComponent  implements OnInit {
  
  abstract type: TYPE_SKELETON;
  
  public TYPE = TYPE_SKELETON;
  constructor() { }

  ngOnInit() {}

}
