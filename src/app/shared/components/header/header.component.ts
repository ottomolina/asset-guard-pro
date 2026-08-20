import { Component, inject, Input, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonIcon, IonButton, Platform } from "@ionic/angular/standalone";
import { TranslatePipe } from '@ngx-translate/core';
import { arrowBackOutline, chevronBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonIcon, IonButton, TranslatePipe],
})
export class HeaderComponent  implements OnInit {
  @Input() public title: string = 'APP.NAME';
  @Input() public showTitle: boolean = true;
  @Input() public canBack: boolean = false;

  private platform = inject(Platform);

  public backIcon = this.platform.is('ios') ? chevronBackOutline : arrowBackOutline;

  constructor() {
    
   }

  ngOnInit() {}

  public goBack() {

  }

}
