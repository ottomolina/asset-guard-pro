import { Component, OnInit } from '@angular/core';
import { IonGrid, IonRow, IonCol } from "@ionic/angular/standalone";

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss'],
  imports: [IonGrid, IonRow, IonCol],
})
export class ContainerComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
