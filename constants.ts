
import { Contact, Product, Sale, SystemUser, Role, SalesAgent, CustomerGroup, Supplier, Booking, KitchenOrder, Ingredient, Customer, Discount } from "./types";

export const MOCK_INGREDIENTS: Ingredient[] = [
  { id: 'ing1', name: 'Biji Kopi Arabika', sku: 'RAW-001', stock: 5000, unit: 'gram', minStock: 1000 },
  { id: 'ing2', name: 'Susu Segar', sku: 'RAW-002', stock: 10000, unit: 'ml', minStock: 2000 },
  { id: 'ing3', name: 'Sirup Karamel', sku: 'RAW-003', stock: 2000, unit: 'ml', minStock: 500 },
  { id: 'ing4', name: 'Susu Gandum (Oat)', sku: 'RAW-004', stock: 5000, unit: 'ml', minStock: 1000 },
  { id: 'ing5', name: 'Gula Cair', sku: 'RAW-005', stock: 3000, unit: 'ml', minStock: 500 },
];

export const MOCK_PRODUCTS: Product[] = [
  { 
    id: '1', name: 'Kopi Susu Gula Aren', sku: 'KS-001', price: 25000, stock: 45, category: 'Minuman', image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=200&h=200&auto=format&fit=crop',
    productType: 'Variable',
    recipe: [{ ingredientId: 'ing1', ingredientName: 'Biji Kopi Arabika', quantity: 15, unit: 'gram' }],
    variations: [
      { id: 'v1', name: 'Ukuran', options: [{ id: 'o1', name: 'M', priceAdjustment: 0 }, { id: 'o2', name: 'L', priceAdjustment: 5000 }] },
      { id: 'v2', name: 'Suhu', options: [{ id: 'o3', name: 'Panas', priceAdjustment: 0 }, { id: 'o4', name: 'Dingin', priceAdjustment: 2000 }] }
    ]
  },
  { id: '2', name: 'Cangkir Keramik Putih', sku: 'MG-002', price: 35000, stock: 120, category: 'Merchandise', image: 'https://picsum.photos/200/200?random=2', productType: 'Single' },
  { id: '4', name: 'Susu Oat 1L', sku: 'OM-004', price: 45000, stock: 8, category: 'Minuman', image: 'https://picsum.photos/200/200?random=4', productType: 'Single', recipe: [{ ingredientId: 'ing4', ingredientName: 'Susu Gandum', quantity: 1000, unit: 'ml' }] },
  { id: '7', name: 'Karamel Latte', sku: 'CS-007', price: 35000, stock: 100, category: 'Minuman', image: 'https://picsum.photos/200/200?random=7', productType: 'Single' },
  { id: '8', name: 'Kopi Susu Klasik', sku: 'GT-008', price: 22000, stock: 100, category: 'Minuman', image: 'https://picsum.photos/200/200?random=8', productType: 'Single' },
];

export const MOCK_SALES: Sale[] = [
  { id: '1', ref: 'INV-001', customer: 'Pelanggan Umum', total: 185000, status: 'Completed', date: '2023-10-25' },
  { id: '2', ref: 'INV-002', customer: 'Budi Santoso', total: 450000, status: 'Pending', date: '2023-10-25' },
  { id: '3', ref: 'INV-003', customer: 'Siti Aminah', total: 125000, status: 'Completed', date: '2023-10-26' },
  { id: '4', ref: 'INV-004', customer: 'Rudi Tabuti', total: 95000, status: 'Completed', date: '2023-10-26' },
  { id: '5', ref: 'INV-005', customer: 'Pelanggan Umum', total: 250000, status: 'Completed', date: '2023-10-27' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: '1', contactId: 'CO0001', businessName: '', name: 'Pelanggan Umum', email: '', phone: '', taxNumber: '', creditLimit: null, payTerm: 'Tunai', openingBalance: 0, advanceBalance: 0, addedOn: '01/01/2023', customerGroup: 'Umum', city: 'Jakarta' },
  { id: '2', contactId: 'CO0002', businessName: 'Roti Sedap', name: 'Herry Potter', email: 'herry@roti.com', phone: '+62 812 3456 789', taxNumber: '45781005', creditLimit: 15000000, payTerm: '15 Hari', openingBalance: 250000, advanceBalance: 0, addedOn: '13/07/2018', customerGroup: 'Grosir', city: 'Bandung' },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: '1', contactId: 'SUP001', businessName: 'Global Supplier', name: 'Jackson Hill', email: 'jackson@global.com', phone: '+62 555 123 456', taxNumber: '99887766', payTerm: '30 Hari', openingBalance: 250000, advanceBalance: 150000, addedOn: '20/05/2019', address: 'Jl. Industri No. 45, Jakarta', suppliedItems: ['Biji Kopi Arabika', 'Filter Kertas'] },
];

export const MOCK_USERS: SystemUser[] = [
  // OWNER / GLOBAL ADMIN
  { id: '1', username: 'admin_demo', name: 'Bpk. Owner (CEO)', email: 'ceo@bluepos.com', role: 'Admin', status: 'Active', branch: 'Pusat (Global)', avatar: 'https://ui-avatars.com/api/?name=Owner+Pusat&background=0f172a&color=fff' },
  
  // CABANG SUDIRMAN (PUSAT)
  { id: '2', username: 'manager_sudirman', name: 'Anita Manager', email: 'anita@bluepos.com', role: 'Manajer', status: 'Active', branch: 'Cabang Sudirman', avatar: 'https://ui-avatars.com/api/?name=Anita+Manager&background=2463eb&color=fff' },
  { id: '3', username: 'kasir_sudirman', name: 'Sarah Kasir', email: 'sarah@bluepos.com', role: 'Kasir', status: 'Active', branch: 'Cabang Sudirman', avatar: 'https://ui-avatars.com/api/?name=Sarah+Kasir&background=22c55e&color=fff' },
  { id: '4', username: 'chef_sudirman', name: 'Chef Juna', email: 'juna@bluepos.com', role: 'Kitchen', status: 'Active', branch: 'Cabang Sudirman', avatar: 'https://ui-avatars.com/api/?name=Chef+Juna&background=ef4444&color=fff' },

  // CABANG DAGO (BANDUNG)
  { id: '5', username: 'manager_dago', name: 'Budi Bandung', email: 'budi@bluepos.com', role: 'Manajer', status: 'Active', branch: 'Cabang Dago', avatar: 'https://ui-avatars.com/api/?name=Budi+Manager&background=2463eb&color=fff' },
  { id: '6', username: 'kasir_dago', name: 'Rina Kasir', email: 'rina@bluepos.com', role: 'Kasir', status: 'Active', branch: 'Cabang Dago', avatar: 'https://ui-avatars.com/api/?name=Rina+Kasir&background=22c55e&color=fff' },
  { id: '7', username: 'chef_dago', name: 'Chef Renatta', email: 'renatta@bluepos.com', role: 'Kitchen', status: 'Active', branch: 'Cabang Dago', avatar: 'https://ui-avatars.com/api/?name=Chef+Renatta&background=ef4444&color=fff' },

  // CUSTOMER VIEW
  { id: '8', username: 'user_order', name: 'Pelanggan Demo', email: 'customer@demo.com', role: 'Customer', status: 'Active', branch: 'Online Ordering', avatar: 'https://ui-avatars.com/api/?name=Customer&background=f59e0b&color=fff' },
];

export const MOCK_ROLES: Role[] = [
  { id: '1', name: 'Admin', description: 'Akses penuh seluruh cabang & sistem', userCount: 1 },
  { id: '2', name: 'Manajer', description: 'Manajemen operasional cabang spesifik', userCount: 2 },
  { id: '3', name: 'Kasir', description: 'Akses POS & Laporan harian cabang', userCount: 2 },
  { id: '4', name: 'Kitchen', description: 'Akses Kitchen Display System (KDS)', userCount: 2 },
  { id: '5', name: 'Customer', description: 'Akses User Self-Ordering Interface', userCount: 1 },
];

export const MOCK_CUSTOMER_GROUPS: CustomerGroup[] = [
  { id: '1', name: 'Umum', percentage: 0, sellingPriceGroup: 'Retail', description: 'Grup pelanggan standar' },
  { id: '2', name: 'VIP', percentage: 10, sellingPriceGroup: 'Retail', description: 'Pelanggan loyal' },
];

export const MOCK_KITCHEN_ORDERS: KitchenOrder[] = [
  {
    id: 'k1', orderNumber: '#1001', timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
    status: 'Cooking', source: 'Dine-in', table: 'Meja 3',
    items: [
      { id: 'ki1', name: 'Kopi Susu Gula Aren', qty: 2, modifiers: ['Ekstra Es'], station: 'Bar' },
      { id: 'ki2', name: 'Chicken Doner Pita', qty: 1, note: 'Pedas sedang', station: 'Kitchen' }
    ]
  },
  {
    id: 'k2', orderNumber: '#1002', timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    status: 'New', source: 'GoFood', table: '-',
    items: [
      { id: 'ki3', name: 'Karamel Latte', qty: 1, modifiers: ['Less Sugar'], station: 'Bar' }
    ]
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  { id: '1', customerId: '1', customerName: 'Pelanggan Umum', contactNo: '08123456789', tableId: 't1', tableName: 'Meja 1', staffId: '1', staffName: 'Bpk. Admin Demo', startTime: '2025-12-05 10:00', endTime: '2025-12-05 11:00', guests: 2, status: 'Booked', location: 'Cabang Utama' },
];

export const MOCK_SALES_AGENTS: SalesAgent[] = [
  { id: '1', name: 'Budi Sales', email: 'budi@bluepos.com', phone: '0812333444', address: 'Jl. Melati No. 5', commissionPercentage: 5 },
];

export const MOCK_DISCOUNTS: Discount[] = [
  { id: '1', name: 'Diskon Akhir Tahun', startsAt: '2023-12-01 00:00', endsAt: '2023-12-31 23:59', amount: '10%', priority: 1, brand: 'Semua', category: 'Minuman', products: 'Semua', location: 'Semua', isActive: true },
];
