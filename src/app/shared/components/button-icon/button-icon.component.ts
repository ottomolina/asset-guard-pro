import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IonButtons, IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-button-icon',
  templateUrl: './button-icon.component.html',
  styleUrls: ['./button-icon.component.scss'],
  imports: [IonButtons, IonButton, IonIcon],
})
export class ButtonIconComponent  implements OnInit {
  @Input({ required: true }) public icon: string;

  @Output() public onPress = new EventEmitter();

  constructor() { }

  ngOnInit() {}

  public clickButton() {
    this.onPress.emit();
  }

}
