
export interface Ingredient {
  id: string;
  name: string;
  sku: string;
  stock: number;
  unit: string;
  minStock: number;
  status?: 'Active' | 'Pending'; // Pending for quick-added ingredients
}

export interface RecipeItem {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
}

export interface AddOnOption {
  id: string;
  name: string;
  price: number;
  recipe?: RecipeItem[]; // Ingredient tracking for add-ons
}

export interface AddOnGroup {
  id: string;
  name: string;
  allowMultiple: boolean;
  isRequired: boolean;
  options: AddOnOption[];
}

export interface ProductVariationOption {
  id: string;
  name: string;
  priceAdjustment: number;
}

export interface ProductVariation {
  id: string;
  name: string;
  options: ProductVariationOption[];
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  recipe?: RecipeItem[];
  addOnGroups?: AddOnGroup[];
  channelPrices?: Record<string, number>; 
  variations?: ProductVariation[];
  /* New fields for alignment with the product list */
  brand?: string;
  businessLocation?: string;
  productType: 'Single' | 'Variable';
  purchasePrice?: number;
  taxAmount?: number;
  taxName?: string;
}

export interface Sale {
  id: string;
  ref: string;
  customer: string;
  total: number;
  status: 'Completed' | 'Pending' | 'Draft';
  date: string;
}

export interface SelectedVariation {
  groupId: string;
  groupName: string;
  optionId: string;
  optionName: string;
}

export interface CartItem extends Product {
  qty: number;
  selectedVariations?: SelectedVariation[];
  uniqueId: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface SystemUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  branch: string;
  avatar: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
}

export interface SalesAgent {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  commissionPercentage: number;
}

export interface CustomerGroup {
  id: string;
  name: string;
  percentage: number;
  sellingPriceGroup?: string;
  description?: string;
}

export interface Supplier {
  id: string;
  contactId: string;
  businessName: string;
  name: string;
  email: string;
  phone: string;
  taxNumber: string;
  payTerm: string;
  openingBalance: number;
  advanceBalance: number;
  addedOn: string;
  address: string;
  suppliedItems?: string[];
}

export interface Customer {
  id: string;
  contactId: string;
  businessName?: string;
  name: string;
  email: string;
  phone: string;
  taxNumber: string;
  creditLimit: number | null;
  payTerm: string;
  openingBalance: number;
  advanceBalance: number;
  addedOn: string;
  customerGroup: string;
  city: string;
}

export interface Discount {
  id: string;
  name: string;
  startsAt: string;
  endsAt: string;
  amount: string;
  priority: number;
  brand: string;
  category: string;
  products: string;
  location: string;
  isActive: boolean;
}

export type BookingStatus = 'Waiting' | 'Booked' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  contactNo: string;
  tableId: string;
  tableName: string;
  staffId: string;
  staffName: string;
  startTime: string;
  endTime: string;
  guests: number;
  status: BookingStatus;
  location: string;
  note?: string;
}

export type KitchenStatus = 'New' | 'Cooking' | 'Ready' | 'Completed';
export type OrderSource = 'Dine-in' | 'GoFood' | 'GrabFood' | 'ShopeeFood' | 'Delivery';

export interface KitchenItem {
  id: string;
  name: string;
  qty: number;
  modifiers?: string[];
  station: string;
  note?: string;
}

export interface KitchenOrder {
  id: string;
  orderNumber: string;
  timestamp: string;
  status: KitchenStatus;
  source: OrderSource;
  table?: string;
  customerName?: string;
  platformId?: string;
  items: KitchenItem[];
}

export interface Unit {
  id: string;
  name: string;
  shortName: string;
  allowDecimal: boolean;
}

export enum NavSection {
  Dashboard = 'dashboard',
  Profile = 'profile',
  Users = 'users',
  Roles = 'roles',
  MarketplaceHub = 'marketplace_hub',
  MarketplacePrices = 'marketplace_prices',
  Contacts = 'contacts',
  Suppliers = 'suppliers',
  Customers = 'customers',
  CustomerGroups = 'customer_groups',
  AddSupplier = 'add_supplier',
  AddCustomer = 'add_customer',
  ListProducts = 'list_products',
  AddProduct = 'add_product',
  UpdatePrice = 'update_price',
  PrintLabels = 'print_labels',
  Variations = 'variations',
  ImportProducts = 'import_products',
  ImportOpeningStock = 'import_opening_stock',
  SellingPriceGroup = 'selling_price_group',
  Units = 'units',
  Categories = 'categories',
  Brands = 'brands',
  RecipeManagement = 'recipe_management',
  InventoryList = 'inventory_list',
  ListPurchases = 'list_purchases',
  AddPurchase = 'add_purchase',
  ListPurchaseReturn = 'list_purchase_return',
  AllSales = 'all_sales',
  AddSale = 'add_sale',
  ListPOS = 'list_pos',
  POS = 'pos',
  UserOrdering = 'user_ordering',
  AddDraft = 'add_draft',
  ListQuotations = 'list_quotations',
  AddQuotation = 'add_quotation',
  ListSellReturn = 'list_sell_return',
  Shipments = 'shipments',
  Discounts = 'discounts',
  ImportSales = 'import_sales',
  ListStockTransfers = 'list_stock_transfers',
  AddStockTransfer = 'add_stock_transfer',
  ListStockAdjustments = 'list_stock_adjustments',
  AddStockAdjustment = 'add_stock_adjustment',
  ListExpenses = 'list_expenses',
  AddExpense = 'add_expense',
  ExpenseCategories = 'expense_categories',
  ProfitLossReport = 'profit_loss_report',
  PurchaseSales = 'purchase_sales',
  TaxReport = 'tax_report',
  SupplierCustomerReport = 'supplier_customer_report',
  CustomerGroupsReport = 'customer_groups_report',
  StockAdjustmentReport = 'stock_adjustment_report',
  TrendingProducts = 'trending_products',
  ItemsReport = 'items_report',
  ProductPurchaseReport = 'product_purchase_report',
  ProductSellReport = 'product_sell_report',
  PurchasePaymentReport = 'purchase_payment_report',
  SellPaymentReport = 'sell_payment_report',
  ExpenseReport = 'expense_report',
  RegisterReport = 'register_report',
  TableReport = 'table_report',
  ServiceStaffReport = 'service_staff_report',
  ActivityLog = 'activity_log',
  Bookings = 'bookings',
  Kitchen = 'kitchen',
  Orders = 'orders',
  Notifications = 'notifications',
  HRIS_Dashboard = 'hris_dashboard',
  HRIS_Payroll = 'hris_payroll',
  HRIS_Attendance = 'hris_attendance',
  HRIS_Leaves = 'hris_leaves',
  HRIS_Holidays = 'hris_holidays',
  Acc_Dashboard = 'acc_dashboard',
  Acc_COA = 'acc_coa',
  Acc_Journal = 'acc_journal',
  Acc_BalanceSheet = 'acc_balance_sheet',
  Acc_TrialBalance = 'acc_trial_balance',
  Acc_CashFlow = 'acc_cashflow',
  Settings = 'settings',
  BS_Business = 'bs_business',
  BS_Tax = 'bs_tax',
  BS_Product = 'bs_product',
  BS_Contact = 'bs_contact',
  BS_Sale = 'bs_sale',
  BS_POS = 'bs_pos',
  BS_Display = 'bs_display',
  BS_Purchases = 'bs_purchases',
  BS_Payment = 'bs_payment',
  BS_Dashboard = 'bs_dashboard',
  BS_System = 'bs_system',
  BS_Prefixes = 'bs_prefixes',
  BS_Email = 'bs_email',
  BS_SMS = 'bs_sms',
  BS_Reward = 'bs_reward',
  BS_Modules = 'bs_modules',
  BS_CustomLabels = 'bs_custom_labels',
  SettingsLocations = 'settings_locations',
  SettingsInvoice = 'settings_invoice',
  SettingsBarcode = 'settings_barcode',
  SettingsPrinters = 'settings_printers',
  SettingsTax = 'settings_tax',
  SettingsTables = 'settings_tables',
  SettingsModifiers = 'settings_modifiers',
  SettingsServices = 'settings_services',
  SettingsSubscription = 'settings_subscription',
  More = 'more'
}
