
import { inject, Injectable } from '@angular/core';
import { NgControl } from '@angular/forms';
import { LanguageService } from './language.service';

@Injectable({
    providedIn: 'root'
})
export class FormService {
    private translate = inject(LanguageService);

    /**
     * Gets a specific error message from the form control
     * @param ngControl control form
     * @returns: specific error from the form control
    */  
    public getErrorControl(ngControl: NgControl): string {
        const errors = ngControl.errors!;
        if(errors['required']) {
            return this.translate.instant(`APP.ERRORS-FORM.REQUIRED`).toString();
        }
        if(errors['minlength']) {
            const error = ngControl.errors?.['minlength'];
            return this.translate.instant('APP.ERRORS-FORM.MINLENGTH', {requiredLength: error['requiredLength']}).toString();
        }
        if(errors['maxlength']) {
            const error = ngControl.errors?.['maxlength'];
            return this.translate.instant('APP.ERRORS-FORM.MAXLENGTH', {requiredLength: error['requiredLength']}).toString();
        }
        if(errors['min']) {
            const error = ngControl.errors?.['min'];
            return this.translate.instant('APP.ERRORS-FORM.MIN', {min: error['min']}).toString();
        }
        if(errors['max']) {
            const error = ngControl.errors?.['max'];
            return this.translate.instant('APP.ERRORS-FORM.MAX', {max: error['max']}).toString();
        }
        if(errors['pattern']) {
            return this.translate.instant('APP.ERRORS-FORM.PATTERN').toString();
        }
        return '';
    }

}