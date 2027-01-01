// src/app/pages/implement/implement.ts
export interface SalesRegisterRow {
  id: string;
  salesDate: string;
  terms: string;
  customerName: string;
  billNo: string;
  salesBillNo: string;
  location: string;
  salesLocation: string;
  totalQuantity: number;
  totalAmount: number;
  freightInsuranceOther: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  grandTotal: number;
  transportName: string;
  mobileNo: string;
  vehicalNo: string;
  status: string;
  verified: boolean;
  allOutward: boolean;
  hasBookedItem: boolean;
  createdBy?: string;
  createdById?: number;
  createdType?: string;
}