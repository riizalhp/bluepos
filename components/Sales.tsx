
import React, { useState, useEffect } from 'react';
import { 
  FileText, Eye, Download, CheckCircle, Clock, File, 
  Plus, Search, Filter, FileSpreadsheet, Printer, Columns, 
  ChevronLeft, ChevronRight, MoreVertical, Edit, Trash2, 
  RotateCcw, Truck, AlertCircle, X, Calendar, MapPin, User,
  Save, UploadCloud, Info, CreditCard, Banknote, ChevronDown, ShoppingBag,
  Coins, Percent, PlayCircle, ArrowRightCircle, Undo2, ArrowRight, Package,
  Tag, Power, Layers, Calculator, Construction
} from 'lucide-react';
import { SalesList } from './sales/SalesList';
import { AddSale } from './sales/AddSale';
import { AddDraft } from './sales/AddDraft';
import { Discounts } from './sales/Discounts';
import { ListSellReturn } from './sales/ListSellReturn';
import { Shipments } from './sales/Shipments';
import { ImportSales } from './sales/ImportSales';

interface SalesProps {
  view?: string;
}

// Helper for simple placeholder pages if needed inside Sales
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
    <div className="bg-blue-50 p-6 rounded-full">
      <Info size={48} className="text-blue-50" />
    </div>
    <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
    <p className="text-gray-500">This feature is coming soon.</p>
  </div>
);

const Sales: React.FC<SalesProps> = ({ view = 'all_sales' }) => {
  if (view === 'all_sales') return <SalesList />;
  if (view === 'add_sale') return <AddSale />;
  if (view === 'add_draft') return <AddDraft />;
  if (view === 'list_pos') return <SalesList />; // Reuse SalesList for POS List
  if (view === 'list_drafts') return <PlaceholderPage title="List Drafts" />;
  if (view === 'list_sell_return') return <ListSellReturn />; 
  if (view === 'shipments') return <Shipments />;
  if (view === 'discounts') return <Discounts />;
  if (view === 'import_sales') return <ImportSales />;
  
  // Default fallback for any unhandled view in Sales module
  return (
      <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 capitalize">{view ? view.replace(/_/g, ' ') : 'Sales Module'}</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center text-gray-500">
              <p>Module under construction.</p>
          </div>
      </div>
  );
};

export default Sales;
