import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-card-base',
  templateUrl: './card-base.component.html',
  styleUrls: ['./card-base.component.scss'],
})
export abstract class CardBaseComponent  implements OnInit {
  
  @Output() public clickCard = new EventEmitter();

  abstract isFlash: boolean;

  constructor() { }

  ngOnInit() {}

  public onClickCard() {
    this.clickCard.emit();
  }

}
