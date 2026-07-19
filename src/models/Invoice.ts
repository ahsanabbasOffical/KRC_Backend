import { Schema, model, Document } from 'mongoose';

export interface IInvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface IInvoice extends Document {
  invoiceNumber: string;
  clientName: string;
  clientEmail?: string;
  issueDate: Date;
  dueDate: Date;
  status: 'Draft' | 'Sent' | 'Paid' | 'Cancelled';
  totalAmount: number;
  items: IInvoiceItem[];
}

const InvoiceItemSchema = new Schema<IInvoiceItem>({
  description: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  unitPrice: { type: Number, required: true, default: 0 }
});

const InvoiceSchema = new Schema<IInvoice>(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    clientName: { type: String, required: true },
    clientEmail: { type: String, default: '' },
    issueDate: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },
    status: { 
      type: String, 
      enum: ['Draft', 'Sent', 'Paid', 'Cancelled'], 
      default: 'Draft' 
    },
    totalAmount: { type: Number, required: true },
    items: [InvoiceItemSchema]
  },
  { timestamps: true }
);

export const Invoice = model<IInvoice>('Invoice', InvoiceSchema);