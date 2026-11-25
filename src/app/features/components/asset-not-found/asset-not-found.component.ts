import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IonImg } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from 'src/app/shared/components';

@Component({
  selector: 'app-asset-not-found',
  templateUrl: './asset-not-found.component.html',
  styleUrls: ['./asset-not-found.component.scss'],
  imports: [ButtonComponent, IonImg, TranslatePipe],
})
export class AssetNotFoundComponent  implements OnInit {
  @Input() public id: string | null;
  @Input() public source: 'search' | 'qr';
  @Output() public onBack = new EventEmitter<void>();

  constructor() { }

  ngOnInit() {}

  public eventBack() {
    this.onBack.emit();
  }

}
