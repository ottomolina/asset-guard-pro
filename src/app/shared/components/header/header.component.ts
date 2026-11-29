import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonIcon, IonButton, Platform } from "@ionic/angular/standalone";
import { TranslatePipe } from '@ngx-translate/core';
import { addIcons } from 'ionicons';
import { add, arrowBackOutline, chevronBackOutline, close, logOutOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonIcon, IonButton, TranslatePipe],
})
export class HeaderComponent  implements OnInit {
  @Input() public title: string = 'APP.NAME';
  
  @Input() public back: boolean = false;
  @Input() public add: boolean = false;
  @Input() public close: boolean = false;
  @Input() public logout: boolean = false;

  @Output() onBack = new EventEmitter();
  @Output() onAdd = new EventEmitter();
  @Output() onClose = new EventEmitter();
  @Output() onLogout = new EventEmitter();

  private platform = inject(Platform);

  public backIcon = this.platform.is('ios') ? chevronBackOutline : arrowBackOutline;

  constructor() {
    addIcons({ add, close, logOutOutline })
   }

  ngOnInit() {}

  public eventBack() {
    this.onBack.emit();
  }

  public eventAdd() {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    this.onAdd.emit();
  }

  public eventClose() {
    this.onClose.emit();
  }

  public eventLogout() {
    this.onLogout.emit();
  }

}
