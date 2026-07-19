import { Schema, model, Document } from 'mongoose';

export interface IAccountLedger extends Document {
  accountCode: string;
  accountName: string;
  category: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';
  debit: number;
  credit: number;
  balance: number;
  description?: string;
}

const AccountLedgerSchema = new Schema<IAccountLedger>(
  {
    accountCode: { type: String, required: true, unique: true },
    accountName: { type: String, required: true },
    category: { 
      type: String, 
      enum: ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'], 
      required: true 
    },
    debit: { type: Number, default: 0 },
    credit: { type: Number, default: 0 },
    balance: { type: Number, default: 0 },
    description: { type: String, default: '' }
  },
  { timestamps: true }
);

export const AccountLedger = model<IAccountLedger>('AccountLedger', AccountLedgerSchema);