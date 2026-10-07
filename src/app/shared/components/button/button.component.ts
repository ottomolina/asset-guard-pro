import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { Color } from '../../interfaces';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  imports: [CommonModule, IonButton, IonIcon, TranslatePipe],
})
export class ButtonComponent  implements OnInit {
  @Input() public icon: string;
  @Input() public label: string;

  @Input() public color: Color | undefined = undefined;
  @Input() public shape: 'round' | undefined = undefined;
  @Input() public expand: 'block' | 'full' | undefined = undefined;
  @Input() public size: 'default' | 'large' | 'small' | undefined = undefined;
  @Input() public fill: 'clear' | 'default' | 'outline' | 'solid' | undefined = undefined;
  
  @Input() public disabled: boolean = false;
  @Input() public mode: 'md' | 'ios' | undefined = undefined;
  @Input() public type: 'button' | 'reset' | 'submit' = 'button';
  @Input() public customClass: string = '';

  @Output() public onPress = new EventEmitter<void>();

  constructor() { }

  ngOnInit() {}

  public btn_click() {
    (document.activeElement as HTMLElement)?.blur();
    this.onPress.emit();
  }

}
