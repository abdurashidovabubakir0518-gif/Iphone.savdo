export type CurrencyCode = 'USD' | 'UZS';

export type IphoneSeries = '17' | '16' | '15';

export type StorageSize = '128 GB' | '256 GB' | '512 GB' | '1 TB';

export interface StorageVariant {
  size: StorageSize;
  priceUsd: number;
  inStock: boolean;
}

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  image: string;
}

export interface IphoneProduct {
  id: string;
  series: IphoneSeries;
  name: string;
  tagline: string;
  conditionLabel: string;
  batteryHealthPercent: number;
  batteryCapacityMah: number;
  videoPlaybackHours: number;
  chip: string;
  display: string;
  camera: string;
  simType: string;
  warrantyLabel: string;
  featured?: boolean;
  colors: ColorOption[];
  storageOptions: StorageVariant[];
}

export interface CartItem {
  key: string;
  productId: string;
  productName: string;
  series: IphoneSeries;
  storage: StorageSize;
  colorName: string;
  colorHex: string;
  image: string;
  batteryHealthPercent: number;
  unitPriceUsd: number;
  quantity: number;
}

export type PaymentMethod = 'cash' | 'card' | 'installment';

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  paymentMethod: PaymentMethod;
  currency: CurrencyCode;
  totalUsd: number;
  items: CartItem[];
}
