
import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SUPPORTED_LANGUAGES, SupportedLanguage } from 'src/app/core/models';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {
    private translate = inject(TranslateService);

    private readonly STORAGE_KEY = 'app_language';
    private readonly DEFAULT_LANG: SupportedLanguage = 'es';

    readonly currentLanguage = signal<SupportedLanguage>(this.DEFAULT_LANG);
    readonly availableLanguages = SUPPORTED_LANGUAGES;

    constructor() {
        this.initLanguage();
    }

    /**
     * Inicializa la configuración de idiomas al iniciar la app.
     */
    private initLanguage(): void {
        this.translate.addLangs(SUPPORTED_LANGUAGES.map(l => l.code));
        this.translate.setFallbackLang(this.DEFAULT_LANG);

        // 1. Obtiene el idioma guardado en el almacenamiento local
        const savedLang = localStorage.getItem(this.STORAGE_KEY) as SupportedLanguage;

        if (savedLang && this.isValidLanguage(savedLang)) {
            this.setLanguage(savedLang);
            return;
        }

        // 2. Si no existe, detectar el idioma del dispositivo
        const browserLang = this.translate.getBrowserLang();
        const targetLang: SupportedLanguage = (browserLang && this.isValidLanguage(browserLang))
            ? (browserLang as SupportedLanguage)
            : this.DEFAULT_LANG;

        this.setLanguage(targetLang);
    }

    /**
     * Cambia el idioma activo en toda la app y lo persiste.
     */
    setLanguage(lang: SupportedLanguage): void {
        console.log('usando lenguaje', lang);
        this.translate.use(lang);
        this.currentLanguage.set(lang);
        localStorage.setItem(this.STORAGE_KEY, lang);
    }

    /**
     * Obtiene la traducción síncrona en código TypeScript cuando no estás en un Template.
     */
    translateInstant(key: string, params?: object): string {
        return this.translate.instant(key, params);
    }

    private isValidLanguage(lang: string): boolean {
        return this.availableLanguages.some(l => l.code === lang);
    }
}