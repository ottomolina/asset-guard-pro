import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Optional, Output, Self, ViewChild } from '@angular/core';
import { ControlValueAccessor, FormsModule, NgControl } from '@angular/forms';
import { IonInput, IonItem, IonLabel } from "@ionic/angular/standalone";
import { FormService } from '../../modules';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  imports: [IonInput, CommonModule, FormsModule, IonItem, IonLabel],
  standalone: true
})
export class InputComponent implements ControlValueAccessor {
  private formService = inject(FormService)
  @ViewChild('input') inputElement: IonInput;

  @Input() type: "email" | "number" | "password" | "search" | "tel" | "text" | "url" = 'text';
  @Input() inputMode: "decimal" | "email" | "none" | "numeric" | "search" | "tel" | "text" | "url" | undefined = 'text';
  @Input({required: true}) label = '';
  @Input() readonly = false;
  @Input() disabled = false;
  @Input() placeholder: string;
  @Input() maxLength: number = 128;
  @Input() id: string = '';

  public value: string = '';

  @Output() onPress = new EventEmitter();

  constructor(@Optional() @Self() public ngControl: NgControl) {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  ngOnInit() {}

  public blur() {
    this.inputElement.getInputElement().then((inputElement) => inputElement.blur());
  }
  
  public focus() {
    this.inputElement.getInputElement().then((inputElement) => inputElement.focus());
  }
  
  onChange = (value: string) => {};
  onTouch() { }

  onInput(event: any) {
    this.value = event.detail.value;
    this.onChange(this.value);
  }

  eventBlur() {
    this.onTouch();
  };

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
}
