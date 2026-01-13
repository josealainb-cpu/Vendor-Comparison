
export interface Vendor {
  id: string;
  name: string;
  moq: number | string;
  unitPrice: number;
  shippingFees: number | string;
  totalCost: number;
  paymentTerms?: string;
  status?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  artworkUrls: string[];
  vendors: Vendor[];
}

export interface UserSelection {
  preferredVendorId: string | null;
  comment: string;
}

export type SelectionsMap = Record<string, UserSelection>;
