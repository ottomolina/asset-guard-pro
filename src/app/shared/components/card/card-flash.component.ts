import { Component } from '@angular/core';
import { CardBaseComponent } from './card-base.component';

@Component({
  selector: 'card-flash',
  templateUrl: './card-base.component.html',
  styleUrls: ['./card-base.component.scss']
})
export class CardFlashComponent extends CardBaseComponent {
  override isFlash = true;
}