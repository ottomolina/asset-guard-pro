import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';

@Injectable({
    providedIn: 'root'
})
export class NavigationService {
    private nav = inject(NavController);
    private router = inject(Router);

    /**
     * Navega hacia adelante pasando un objeto de estado
     */
    public navigateForward<T = any>(url: string, data?: T): void {
        this.nav.navigateForward(url, { state: { data } });
    }

    /**
     * Navega hacia atrás pasando datos a la vista destino
     */
    public navigateBack<T = any>(url: string, data?: T): void {
        this.nav.navigateBack(url, { state: { data } });
    }

    /**
     * Reemplaza la raíz de navegación con estado opcional
     */
    public navigateRoot<T = any>(url: string, data?: T): void {
        this.nav.navigateRoot(url, { state: { data } });
    }

    /**
     * Realiza un pop en el historial de Ionic
     */
    public back(): void {
        this.nav.back();
    }

    /**
     * Recupera el dato enviado a la pantalla actual de forma segura y tipada
     */
    public getData<T>(): T | null {
        const navigation = this.router.currentNavigation();
        if (navigation?.extras.state) {
            return navigation.extras.state['data'] as T;
        }
        return (history.state?.['data'] as T) || null;
    }

    /**
     * Recupera el valor de un parámetro enviado mediante la url
     * @param name 
     * @returns string | null
     */
    public getParamByName(paramName: string): string | null {
        let route = this.router.routerState.snapshot.root;
        while (route.firstChild) {
            route = route.firstChild;
        }
        return route.paramMap.get(paramName);
    }

}