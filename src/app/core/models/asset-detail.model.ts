import { Timestamp, FieldValue } from '../services/firebase-db';

export class AssetDetail {
    public id?: string;
    public name: string;
    public image: string;
    public serialNumber: string;
    public status: number;
    public location: string;
    public department: string;
    public state: boolean;
    public loadStatus?: 'pending' | 'failure' | 'completed';
    public createdAt?: Timestamp | FieldValue | Date;
    public updatedAt?: Timestamp | FieldValue | Date;
}