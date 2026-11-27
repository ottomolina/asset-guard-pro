import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IonSearchbar } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.component.html',
  styleUrls: ['./searchbar.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: SearchbarComponent,
      multi: true
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonSearchbar, FormsModule, TranslatePipe]
})
export class SearchbarComponent  implements ControlValueAccessor {
  @Input() disabled: boolean = false;
  @Input() placeholder: string = '';

  @Output() keyEvent = new EventEmitter();
  @Output() focusEvent = new EventEmitter();

  public value: string = '';

  constructor() { }

  onInput(event: any) {
    this.keyEvent.emit(event.target.value);
  }

  onChange = (value: string) => {};
  onTouch = () => {};

  onFocus() {
    this.focusEvent.emit();
  }

  writeValue(value: string): void {
    this.onChange(value);
    this.value = value;
  }
  
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }
  
  registerOnTouched(fn: () => void): void {
    this.onTouch = fn;
  }
  
  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }

}
