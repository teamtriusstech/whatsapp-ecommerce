
import { Product, Order, Analytics } from '../types';

const STORAGE_KEY_ORDERS = 'catalog_orders_db';
const WHATSAPP_NUMBER = '9901724479';

export const SEED_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 199.99,
    imageUrl: 'https://picsum.photos/seed/headphones/600/400',
    description: 'Noise-cancelling with 40-hour battery life.'
  },
  {
    id: 2,
    name: 'Smart Watch Series X',
    price: 299.50,
    imageUrl: 'https://picsum.photos/seed/watch/600/400',
    description: 'Full health tracking and high-res OLED display.'
  },
  {
    id: 3,
    name: 'Minimalist Leather Wallet',
    price: 45.00,
    imageUrl: 'https://picsum.photos/seed/wallet/600/400',
    description: 'Handcrafted genuine leather with RFID protection.'
  }
];

export const dbService = {
  getOrders: (): Order[] => {
    const data = localStorage.getItem(STORAGE_KEY_ORDERS);
    return data ? JSON.parse(data) : [];
  },

  createOrder: (productName: string, amount: number): Order => {
    const orders = dbService.getOrders();
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      productName,
      amount,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    const updatedOrders = [newOrder, ...orders];
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(updatedOrders));
    return newOrder;
  },

  markAsPaid: (orderId: string): void => {
    const orders = dbService.getOrders();
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: 'paid' as const } : order
    );
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(updatedOrders));
  },

  updateTrackingId: (orderId: string, trackingId: string): void => {
    const orders = dbService.getOrders();
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, trackingId } : order
    );
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(updatedOrders));
  },

  getAnalytics: (): Analytics => {
    const orders = dbService.getOrders();
    const totalLeads = orders.length;
    const paidOrders = orders.filter(o => o.status === 'paid');
    const totalSales = paidOrders.length;
    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.amount, 0);

    return { totalLeads, totalSales, totalRevenue };
  },

  getWhatsAppLink: (productName: string, price: number): string => {
    const message = encodeURIComponent(`Hello! I would like to order "${productName}" for $${price}. Please provide payment details.`);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  },

  getTrackingWhatsAppLink: (trackingId: string): string => {
    const trackingUrl = "https://www.indiapost.gov.in/_layouts/15/dop.tracking.ui/trackconsignment.aspx";
    const message = encodeURIComponent(`Hi! Your order has been shipped. Your India Post Tracking ID is: ${trackingId}. You can track it here: ${trackingUrl}`);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  }
};
