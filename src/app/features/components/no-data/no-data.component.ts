import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { IonIcon, IonCard, IonCardContent, IonCardTitle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-no-data',
  templateUrl: './no-data.component.html',
  styleUrls: ['./no-data.component.scss'],
  imports: [IonIcon, CommonModule, IonCard, IonCardContent, IonCardTitle]
})
export class NoDataComponent  implements OnInit {
  @Input() public icon: string;
  @Input() public title: string;
  @Input() public message: string;
  @Input() public iconSize: 'small' | 'medium' | 'large' = 'medium';

  constructor() { }

  ngOnInit() {}

}
