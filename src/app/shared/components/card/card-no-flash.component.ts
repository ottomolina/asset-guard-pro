import { Component } from '@angular/core';
import { CardBaseComponent } from './card-base.component';

@Component({
  selector: 'card-no-flash',
  templateUrl: './card-base.component.html',
  styleUrls: ['./card-base.component.scss']
})
export class CardNoFlashComponent extends CardBaseComponent {
  override isFlash = false;
}