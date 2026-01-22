
import React, { useState, useEffect, lazy, Suspense } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Stock from './components/Stock';
import Expenses from './components/Expenses';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Users from './components/Users';
import Roles from './components/Roles';
import Bookings from './components/Bookings';
import Kitchen from './components/Kitchen';
import Profile from './components/Profile';
import Login from './components/Login';
import UserOrdering from './components/UserOrdering';
import { NavSection, Customer, Supplier, SystemUser } from './types';
import { dbOperations, STORES } from './db';

// Lazy loading large modules
const ListQuotations = lazy(() => import('./components/sales/ListQuotations').then(m => ({ default: m.ListQuotations })));
const AddQuotation = lazy(() => import('./components/sales/AddQuotation').then(m => ({ default: m.AddQuotation })));
const Accounting = lazy(() => import('./components/accounting/Accounting'));
const HRIS = lazy(() => import('./components/hris/HRIS'));
const OnlineChannels = lazy(() => import('./components/OnlineChannels'));

// Product Components
import { ProductList } from './components/products/ProductList';
import { AddProduct } from './components/products/AddProduct';
import { Categories } from './components/products/Categories';
import { Brands } from './components/products/Brands';
import { UpdatePrice } from './components/products/UpdatePrice';
import { PrintLabels } from './components/products/PrintLabels';
import { Variations } from './components/products/Variations';
import { ImportProducts } from './components/products/ImportProducts';
import { ImportOpeningStock } from './components/products/ImportOpeningStock';
import { SellingPriceGroups } from './components/products/SellingPriceGroups';
import { Units } from './components/products/Units';
import { InventoryList } from './components/products/InventoryList';
import { RecipeManagement } from './components/products/RecipeManagement';

// Sales Components
import { SalesList } from './components/sales/SalesList';
import { Discounts } from './components/sales/Discounts';
import { AddSale } from './components/sales/AddSale';
import { AddDraft } from './components/sales/AddDraft';
import { ListSellReturn } from './components/sales/ListSellReturn';
import { Shipments } from './components/sales/Shipments';
import { ImportSales } from './components/sales/ImportSales';

// Contact Components
import { CustomerList } from './components/contacts/CustomerList';
import { SupplierList } from './components/contacts/SupplierList';
import { CustomerGroups } from './components/contacts/CustomerGroups';
import { AddContact } from './components/contacts/AddContact';

// Purchase Components
import { PurchaseList } from './components/purchases/PurchaseList';
import { AddPurchase } from './components/purchases/AddPurchase';

// Stock Components
import { StockTransferList } from './components/stock/StockTransferList';
import { AddStockTransfer } from './components/stock/AddStockTransfer';

// Report Components
import { ProductPurchaseReport } from './components/reports/ProductPurchaseReport';
import { ProductSellReport } from './components/reports/ProductSellReport';
import { PurchasePaymentReport } from './components/reports/PurchasePaymentReport';
import { SellPaymentReport } from './components/reports/SellPaymentReport';
import { ExpenseReport } from './components/reports/ExpenseReport';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<SystemUser | null>(null);
  const [activeSection, setActiveSection] = useState<NavSection>(NavSection.Dashboard);
  const [isCustomerMode, setIsCustomerMode] = useState(false);
  const [editingContact, setEditingContact] = useState<Customer | Supplier | null>(null);
  
  // Persisted Contacts State
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadInitialData = async () => {
      const s = await dbOperations.getAll(STORES.SUPPLIERS);
      const c = await dbOperations.getAll(STORES.CUSTOMERS);
      
      // Persist login state from localStorage if available
      const savedUser = localStorage.getItem('bluepos_user');
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setCurrentUser(parsedUser);
        if (parsedUser.role === 'Customer') {
          setIsCustomerMode(true);
        }
      }

      setSuppliers(s);
      setCustomers(c);
      setIsLoading(false);
    };
    loadInitialData();
  }, []);

  const handleLogin = (user: SystemUser) => {
    setCurrentUser(user);
    localStorage.setItem('bluepos_user', JSON.stringify(user));
    
    if (user.role === 'Customer') {
      setIsCustomerMode(true);
    } else {
      setIsCustomerMode(false);
      setActiveSection(NavSection.Dashboard);
    }
  };

  const handleEnterCustomerMode = () => {
    setIsCustomerMode(true);
  };

  const handleExitCustomerMode = () => {
    setIsCustomerMode(false);
    // If we had a staff user, keep them logged in, otherwise go to login
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsCustomerMode(false);
    localStorage.removeItem('bluepos_user');
  };

  const handleEditContact = (section: NavSection, contact: Customer | Supplier) => {
    setEditingContact(contact);
    setActiveSection(section);
  };

  const handleAddNewContact = (section: NavSection) => {
    setEditingContact(null);
    setActiveSection(section);
  };

  const handleSaveContact = async (type: 'Supplier' | 'Customer', data: any) => {
    const store = type === 'Supplier' ? STORES.SUPPLIERS : STORES.CUSTOMERS;
    const finalData = { 
      ...data, 
      id: data.id || Math.random().toString(36).substr(2, 9), 
      addedOn: data.addedOn || new Date().toLocaleDateString() 
    };

    await dbOperations.put(store, finalData);
    
    // Refresh local state
    if (type === 'Supplier') {
      const s = await dbOperations.getAll(STORES.SUPPLIERS);
      setSuppliers(s);
      setActiveSection(NavSection.Suppliers);
    } else {
      const c = await dbOperations.getAll(STORES.CUSTOMERS);
      setCustomers(c);
      setActiveSection(NavSection.Customers);
    }
    setEditingContact(null);
  };

  const handleDeleteContact = async (type: 'Supplier' | 'Customer', id: string) => {
    const store = type === 'Supplier' ? STORES.SUPPLIERS : STORES.CUSTOMERS;
    await dbOperations.delete(store, id);
    if (type === 'Supplier') {
      setSuppliers(prev => prev.filter(s => s.id !== id));
    } else {
      setCustomers(prev => prev.filter(c => c.id !== id));
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background-light">
        <div className="flex flex-col items-center gap-4">
           <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
           <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Initializing Database...</p>
        </div>
      </div>
    );
  }

  // CUSTOMER MODE BYPASSES LAYOUT AND LOGIN
  if (isCustomerMode) {
    return <UserOrdering onExit={handleExitCustomerMode} />;
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} onEnterCustomerMode={handleEnterCustomerMode} />;
  }

  const renderSection = () => {
    switch (activeSection) {
      case NavSection.Dashboard: return <Dashboard />;
      case NavSection.Profile: return <Profile user={currentUser} onLogout={handleLogout} />;
      case NavSection.MarketplaceHub: return <Suspense><OnlineChannels view="overview" /></Suspense>;
      case NavSection.MarketplacePrices: return <Suspense><OnlineChannels view="pricing" /></Suspense>;
      
      // Staff Management
      case NavSection.Users: return <Users />;
      case NavSection.Roles: return <Roles />;

      // Contacts
      case NavSection.Suppliers: 
        return <SupplierList 
          suppliers={suppliers}
          onNavigateToAdd={() => handleAddNewContact(NavSection.AddSupplier)} 
          onEdit={(s) => handleEditContact(NavSection.AddSupplier, s)}
          onDelete={(id) => handleDeleteContact('Supplier', id)}
        />;
      case NavSection.Customers: 
        return <CustomerList 
          customers={customers}
          onNavigateToAdd={() => handleAddNewContact(NavSection.AddCustomer)} 
          onEdit={(c) => handleEditContact(NavSection.AddCustomer, c)}
          onDelete={(id) => handleDeleteContact('Customer', id)}
        />;
      case NavSection.CustomerGroups: return <CustomerGroups />;
      case NavSection.AddSupplier: 
        return <AddContact 
          initialType="Supplier" 
          initialData={editingContact as Supplier}
          onSave={(data) => handleSaveContact('Supplier', data)}
          onCancel={() => setActiveSection(NavSection.Suppliers)} 
        />;
      case NavSection.AddCustomer: 
        return <AddContact 
          initialType="Customer" 
          initialData={editingContact as Customer}
          onSave={(data) => handleSaveContact('Customer', data)}
          onCancel={() => setActiveSection(NavSection.Customers)} 
        />;

      // Menu Management
      case NavSection.ListProducts: return <ProductList onNavigateToAdd={() => setActiveSection(NavSection.AddProduct)} />;
      case NavSection.InventoryList: return <InventoryList />;
      case NavSection.RecipeManagement: return <RecipeManagement />;
      case NavSection.AddProduct: return <AddProduct onCancel={() => setActiveSection(NavSection.ListProducts)} />;
      case NavSection.Categories: return <Categories />;
      case NavSection.Brands: return <Brands />;
      case NavSection.UpdatePrice: return <UpdatePrice />;
      case NavSection.PrintLabels: return <PrintLabels />;
      case NavSection.Variations: return <Variations />;
      case NavSection.ImportProducts: return <ImportProducts />;
      case NavSection.ImportOpeningStock: return <ImportOpeningStock />;
      case NavSection.SellingPriceGroup: return <SellingPriceGroups />;
      case NavSection.Units: return <Units />;

      // Purchases
      case NavSection.ListPurchases: return <PurchaseList />;
      case NavSection.AddPurchase: return <AddPurchase />;
      
      // Sales
      case NavSection.AllSales: return <SalesList />;
      case NavSection.AddSale: return <AddSale />;
      case NavSection.AddDraft: return <AddDraft />;
      case NavSection.ListQuotations: return <Suspense><ListQuotations onNavigate={setActiveSection} /></Suspense>;
      case NavSection.AddQuotation: return <Suspense><AddQuotation onCancel={() => setActiveSection(NavSection.ListQuotations)} /></Suspense>;
      case NavSection.Discounts: return <Discounts />;
      case NavSection.Shipments: return <Shipments />;
      case NavSection.ImportSales: return <ImportSales />;
      case NavSection.ListSellReturn: return <ListSellReturn />;

      // Accounting
      case NavSection.Acc_Dashboard:
      case NavSection.Acc_COA:
      case NavSection.Acc_Journal:
      case NavSection.Acc_BalanceSheet:
      case NavSection.Acc_TrialBalance:
      case NavSection.Acc_CashFlow:
        return <Suspense><Accounting view={activeSection} /></Suspense>;

      // HRIS
      case NavSection.HRIS_Dashboard:
      case NavSection.HRIS_Attendance:
      case NavSection.HRIS_Payroll:
      case NavSection.HRIS_Leaves:
      case NavSection.HRIS_Holidays:
        return <Suspense><HRIS view={activeSection} /></Suspense>;

      // Stock
      case NavSection.ListStockTransfers: return <StockTransferList />;
      case NavSection.AddStockTransfer: return <AddStockTransfer />;

      // Reports
      case NavSection.ProfitLossReport: return <Reports view="profit_loss" />;
      case NavSection.TrendingProducts: return <Reports view="trending_products" />;
      case NavSection.ItemsReport: return <Reports view="items" />;
      case NavSection.ActivityLog: return <Reports view="activity_log" />;
      case NavSection.ProductPurchaseReport: return <ProductPurchaseReport />;
      case NavSection.ProductSellReport: return <ProductSellReport />;
      case NavSection.PurchasePaymentReport: return <PurchasePaymentReport />;
      case NavSection.SellPaymentReport: return <SellPaymentReport />;
      case NavSection.ExpenseReport: return <ExpenseReport />;
      case NavSection.TableReport: return <Reports view="table" />;
      case NavSection.ServiceStaffReport: return <Reports view="service_staff" />;

      // Operational
      case NavSection.Bookings: return <Bookings />;
      case NavSection.Kitchen: return <Kitchen />;
      case NavSection.POS: return <POS onExit={() => setActiveSection(NavSection.Dashboard)} />;
      case NavSection.UserOrdering: return <UserOrdering />;

      // Settings
      case NavSection.BS_Business:
      case NavSection.BS_Tax:
      case NavSection.BS_Product:
      case NavSection.BS_Contact:
      case NavSection.BS_Sale:
      case NavSection.BS_POS:
      case NavSection.BS_Dashboard:
      case NavSection.BS_System:
      case NavSection.BS_Prefixes:
      case NavSection.BS_Email:
      case NavSection.BS_SMS:
      case NavSection.BS_Reward:
      case NavSection.BS_Modules:
      case NavSection.BS_CustomLabels:
      case NavSection.SettingsLocations:
      case NavSection.SettingsInvoice:
      case NavSection.SettingsBarcode:
      case NavSection.SettingsPrinters:
      case NavSection.SettingsTax:
      case NavSection.SettingsTables:
      case NavSection.SettingsModifiers:
      case NavSection.SettingsServices:
      case NavSection.SettingsSubscription:
        return <Settings view={activeSection} />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeSection={activeSection} onNavigate={(s) => { setActiveSection(s); setEditingContact(null); }} user={currentUser}>
      {renderSection()}
    </Layout>
  );
};

export default App;
