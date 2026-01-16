
export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
}

export type OrderStatus = 'pending' | 'paid';

export interface Order {
  id: string;
  productName: string;
  amount: number;
  status: OrderStatus;
  createdAt: string;
  trackingId?: string;
}

export interface Analytics {
  totalLeads: number;
  totalSales: number;
  totalRevenue: number;
}
