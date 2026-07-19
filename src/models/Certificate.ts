import { Schema, model, Document } from 'mongoose';

export interface IReading {
  setValue: string;
  masterReading: string;
  actualReading: string;
  deviation: string;
}

export interface ICertificate extends Document {
  certificateNumber: string;
  calibrationDate: Date;
  recallDate: Date;
  clientName: string;
  address: string;
  equipmentName: string;
  clientIdTag: string;
  modelType: string;
  tempRange: string;
  tolerance: string;
  masterEquipment: string;
  masterModelSerial: string;
  traceability: string;
  status: 'PASS' | 'FAIL';
  calibratedBy: string;
  readings: IReading[];
}

const ReadingSchema = new Schema<IReading>({
  setValue: String,
  masterReading: String,
  actualReading: String,
  deviation: String
});

const CertificateSchema = new Schema<ICertificate>(
  {
    certificateNumber: { type: String, required: true, unique: true },
    calibrationDate: { type: Date, default: Date.now },
    recallDate: { type: Date },
    clientName: { type: String, required: true },
    address: String,
    equipmentName: String,
    clientIdTag: String,
    modelType: String,
    tempRange: String,
    tolerance: String,
    masterEquipment: String,
    masterModelSerial: String,
    traceability: String,
    status: { type: String, enum: ['PASS', 'FAIL'], default: 'PASS' },
    calibratedBy: String,
    readings: [ReadingSchema]
  },
  { timestamps: true }
);

export const Certificate = model<ICertificate>('Certificate', CertificateSchema);