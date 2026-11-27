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
  NAME = 'name',
}

export interface AssetSearch {
  state: boolean;
  status?: STATUS_ASSET;
  id?: string
}

@Injectable({
  providedIn: 'root',
})
export class AssetsService {
  private firebase = inject(FirebaseDbService);
  
  public getAssets(params: AssetSearch): Observable<Array<AssetDetail>> {
    const  { state, status, id } = params;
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

  public getAssetById(id: string): Observable<AssetDetail> {
    return this.firebase.getDocById(ASSETS.COLLECTION, id) as Observable<AssetDetail>;
  }

  public add(asset: AssetDetail) {
    return this.firebase.createDoc(ASSETS.COLLECTION, { ...asset });
  }

  public update(id: string, asset: AssetDetail) {
    const { name, image, serialNumber, status, location, department, state, loadStatus } = asset;
    let dataToUpdate = new AssetDetail();
    if(name) {
      dataToUpdate.name = name;
    }
    if(image) {
      dataToUpdate.image = image;
    }
    if(serialNumber) {
      dataToUpdate.serialNumber = serialNumber;
    }
    if(status !== null && status !== undefined) {
      dataToUpdate.status = status;
    }
    if(location) {
      dataToUpdate.location = location;
    }
    if(department) {
      dataToUpdate.department = department;
    }
    if(state !== null && state !== undefined) {
      dataToUpdate.state = state;
    }
    if(loadStatus) {
      dataToUpdate.loadStatus = loadStatus;
    }
    return this.firebase.updateDoc(ASSETS.COLLECTION, id, {...dataToUpdate});
  }

  public delete(id: string) {
    return this.firebase.deleteDoc(ASSETS.COLLECTION, id);
  }
  
}
