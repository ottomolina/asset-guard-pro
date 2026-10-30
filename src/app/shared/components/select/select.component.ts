import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, inject, Input, Optional, Output, Self, ViewChild } from '@angular/core';
import { ControlValueAccessor, FormsModule, NgControl } from '@angular/forms';
import { IonSelect, IonSelectOption, IonItem } from "@ionic/angular/standalone";
import { SelectOption } from '../../interfaces/select-option';
import { TranslatePipe } from '@ngx-translate/core';
import { FormService } from '../../modules';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  imports: [IonSelect, IonSelectOption, CommonModule, FormsModule, IonItem, TranslatePipe],
})
export class SelectComponent implements ControlValueAccessor {
  private formService = inject(FormService)

  @Input({required: true}) public  label = '';
  @Input() public disabled = false;
  @Input() public placeholder: string;
  @Input() public maxLength: number = 128;
  @Input() public id: string = '';
  @Input() public itemsOption: Array<SelectOption>;

  public value: string = '';

  @Output() onPress = new EventEmitter();

  customPopoverOptions: any = {
    cssClass: 'selector-centered glass-select-popover',
    showBackdrop: true,
    dismissOnSelect: true
  };

  constructor(@Optional() @Self() public ngControl: NgControl) {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  ngOnInit() {}
  
  onChange = (value: string) => {};
  onTouched = () => {};

  onSelectionChange(event: any) {
    this.value = event.detail.value;
    this.onChange(this.value);
    this.onTouched();
  }

  onSelectionDismiss() {
    this.onTouched();
  }

  public writeValue(value: any): void {
    this.value = value !== undefined ? value : '';
  }

  public registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  get isInvalid(): boolean {
    return !!(
      this.ngControl &&
      this.ngControl.invalid &&
      (this.ngControl.dirty || this.ngControl.touched)
    );
  }

  get getError(): string {
    return this.formService.getErrorControl(this.ngControl);
  }

  getSelectedText() {
    const selectedItem = this.itemsOption.find(i => i.value === this.value);
    return selectedItem ? selectedItem.text : '';
  }
}
