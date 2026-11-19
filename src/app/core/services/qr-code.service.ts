import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class QrCodeService {
    public apiQr = 'https://api.qrserver.com/v1/create-qr-code/?size=350x350&data=';

    private httpClient = inject(HttpClient);

    public generate(data: string): Observable<Blob> {
        return this.httpClient.get(`${this.apiQr}${encodeURIComponent(data)}`, { responseType: 'blob' });
    }
}