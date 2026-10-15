import { EnvironmentInjector, inject, Injectable, runInInjectionContext } from '@angular/core';
import { Firestore, collectionData, docData, serverTimestamp, Timestamp, FieldValue } from '@angular/fire/firestore';
import { collection, 
  doc, 
  query, 
  where, 
  addDoc as firestoreAdd, 
  updateDoc as firestoreUpdate, 
  deleteDoc as firestoreDelete, 
  QueryConstraint, 
  FieldPath, 
  WhereFilterOp 
} from 'firebase/firestore';

export { serverTimestamp, Timestamp, FieldValue };

@Injectable({
    providedIn: 'root'
})
export class FirebaseDbService {
    private db: Firestore = inject(Firestore);
    private injector = inject(EnvironmentInjector);

    public getDocs(nameCollection: string, filter?: QueryConstraint[]) {
        const reference = filter
            ? query(collection(this.db, nameCollection), ...filter)
            : query(collection(this.db, nameCollection));
            
        return runInInjectionContext(this.injector, () => {
            return collectionData(reference, { idField: 'id'});
        });
    }
    
    public getDocById(nameCollection: string, id: string) {
        const document = doc(this.db, `${nameCollection}/${id}`);
        return runInInjectionContext(this.injector, () => {
            return docData(document, { idField: 'id'});
        });
    }

    public createDoc(nameCollection: string, document: any) {
        const collectionRef = collection(this.db, nameCollection);
        const plainDoc = this.toPlainObject(document);
        const dataToSave = {
            ...plainDoc,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        }

        return runInInjectionContext(this.injector, () => {
            return firestoreAdd(collectionRef, dataToSave);
        });

    }

    public updateDoc(nameCollection: string, id: string, document: any) {
        const documentRef = doc(this.db, `${nameCollection}/${id}`);
        const plainDoc = this.toPlainObject(document);
        const dataToUpdate = {
            ...plainDoc,
            updatedAt: serverTimestamp()
        }
        
        return runInInjectionContext(this.injector, () => {
            return firestoreUpdate(documentRef, dataToUpdate);
        });
    }
    
    public deleteDoc(nameCollection: string, id: string) {
        const documentRef = doc(this.db, `${nameCollection}/${id}`);

        return runInInjectionContext(this.injector, () => {
            return firestoreDelete(documentRef);
        });
    }

    private toPlainObject(obj: any): any {
        return JSON.parse(JSON.stringify(obj));
    }

    public buildWhere(fieldPath: string | FieldPath, opStr: WhereFilterOp, value: unknown) {
        return where(fieldPath, opStr, value);
    }

}