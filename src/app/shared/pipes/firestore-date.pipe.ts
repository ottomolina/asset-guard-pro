import { inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';
import { Timestamp } from '../../core/services/firebase-db';
import { LanguageService } from '../modules';


@Pipe({
    name: 'firestoreDate',
    standalone: true,
})
export class FirestoreDatePipe implements PipeTransform {
    private locale = inject(LOCALE_ID);
    private translate = inject(LanguageService);

    transform(
        value: Timestamp | Date | string | number | null | undefined
    ): string {
        if (!value) {
            return ''
        };
        const date = this.toDate(value);
        if (!date || isNaN(date.getTime())) {
            return ''
        };

        const lang = this.translate.currentLanguage();
        const locale = lang.startsWith('en')
            ? 'en-US'
            : lang.startsWith('es')
                ? 'es-ES'
                : this.locale || 'es-ES';

        const formattedDate = new Intl.DateTimeFormat(locale, {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(date);

        const formattedTime = new Intl.DateTimeFormat(locale, {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        }).format(date);

        return `${formattedDate} ${formattedTime}`;
    }

    private toDate(value: Timestamp | Date | string | number): Date | null {
        if (value instanceof Timestamp) {
            return value.toDate();
        }
        if (typeof value === 'object' &&
            value !== null &&
            'seconds' in value &&
            typeof value.seconds === 'number'
        ) {
            return new Date(value.seconds * 1000);
        }
        return new Date(value);
    }
}