import { inject, Injectable } from '@angular/core';
import { FirebaseDbService } from './firebase-db';
import { Observable } from 'rxjs';
import { AssetDetail } from '../models';
import { STATUS_ASSET } from 'src/app/shared/pipes';

export enum ASSETS {
  COLLECTION = 'assets',
  ID = 'id',
  STATUS = 'status',
  STATE = 'state',
}

@Injectable({
  providedIn: 'root',
})
export class AssetsService {
  private firebase = inject(FirebaseDbService);
  
  public getAssets(state: boolean, status?: STATUS_ASSET, id?: string): Observable<Array<AssetDetail>> {
    let queryConstraint = [this.firebase.buildWhere(ASSETS.STATE, '==', state)];

    if(id !== undefined) {
      queryConstraint.push(this.firebase.buildWhere(ASSETS.ID, "==", id));
    }
    if(status !== undefined) {
      queryConstraint.push(this.firebase.buildWhere(ASSETS.STATUS, "==", status));
    }

    const data = this.firebase.getDocs(ASSETS.COLLECTION, queryConstraint) as Observable<Array<AssetDetail>>;
    return data;
  }
  
}
