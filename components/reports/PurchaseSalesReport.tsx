
import React, { useState } from 'react';
import { 
  Printer, Filter, Calendar, MapPin, 
  TrendingUp, TrendingDown, DollarSign, 
  ArrowRight, AlertCircle, ShoppingBag, Truck, Info
} from 'lucide-react';

export const PurchaseSalesReport: React.FC = () => {
  const [location, setLocation] = useState('All Locations');
  const [dateRange, setDateRange] = useState('This Month');

  // Mock Data based on your specific scenario
  const data = {
    purchase: {
      total: 2700.00,
      tax: 0,
      return: 0,
      due: 2700.00
    },
    sale: {
      total: 237.50,
      tax: 0,
      return: 0,
      due: 225.00
    }
  };

  const purchaseIncTax = data.purchase.total + data.purchase.tax;
  const saleIncTax = data.sale.total + data.sale.tax;
  
  // Formulas
  // (Sale - Sell Return) - (Purchase - Purchase Return)
  const netCashflow = (data.sale.total - data.sale.return) - (data.purchase.total - data.purchase.return);
  const netDue = data.sale.due - data.purchase.due;

  const formatCurrency = (amount: number) => {
    // Using USD format as per your screenshot reference, but localized code usually prefers local currency.
    // Keeping it generic or matching the requested "Rp" if preferred, but sticking to $ based on the numbers provided in prompt 
    // effectively visualizing the logic. Let's use flexible formatting.
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      
      {/* 1. Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Purchase & Sale Report</h2>
          <p className="text-sm text-gray-500">Cashflow monitoring: Capital Out vs Revenue In</p>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
           {/* Location Filter */}
           <div className="relative">
              <select 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:ring-blue-500 focus:border-blue-500 appearance-none min-w-[160px]"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                 <option>All Locations</option>
                 <option>Main Branch</option>
                 <option>Store 1</option>
              </select>
              <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           {/* Date Filter */}
           <div className="relative">
              <select 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:ring-blue-500 focus:border-blue-500 appearance-none min-w-[160px]"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                 <option>This Month</option>
                 <option>Last Month</option>
                 <option>This Quarter</option>
                 <option>This Year</option>
              </select>
              <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           {/* Print */}
           <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition shadow-sm">
              <Printer size={18} /> Print
           </button>
        </div>
      </div>

      {/* 2. Main Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT PANEL: PURCHASES (Pembelian) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
           <div className="bg-gradient-to-r from-red-50 to-white px-6 py-4 border-b border-red-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-white text-red-600 rounded-lg shadow-sm border border-red-100">
                    <Truck size={24} />
                 </div>
                 <div>
                    <h3 className="font-bold text-gray-800 text-lg">Purchases</h3>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Money Out (Modal)</p>
                 </div>
              </div>
           </div>
           
           <div className="p-6 flex-1 flex flex-col justify-center space-y-6">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                 <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">Total Purchase</p>
                    <h4 className="text-2xl font-bold text-gray-900">{formatCurrency(data.purchase.total)}</h4>
                 </div>
                 <div className="text-right">
                    <p className="text-xs text-gray-400 mb-1">Inc. Tax</p>
                    <p className="text-sm font-semibold text-gray-600">{formatCurrency(purchaseIncTax)}</p>
                 </div>
              </div>

              <div className="space-y-3">
                 <div className="flex justify-between text-sm py-2 border-b border-gray-50">
                    <span className="text-gray-600">Purchase Return (Inc. Tax)</span>
                    <span className="font-medium text-gray-800">{formatCurrency(data.purchase.return)}</span>
                 </div>
                 <div className="flex justify-between text-sm py-2 border-b border-gray-50">
                    <span className="text-gray-600">Purchase Discount</span>
                    <span className="font-medium text-gray-800">{formatCurrency(0)}</span>
                 </div>
              </div>

              <div className="mt-auto pt-4 border-t border-dashed border-red-200">
                 <div className="flex justify-between items-center">
                    <span className="text-red-600 font-bold flex items-center gap-2">
                       <AlertCircle size={16} /> Purchase Due
                    </span>
                    <span className="text-2xl font-bold text-red-600">{formatCurrency(data.purchase.due)}</span>
                 </div>
                 <p className="text-xs text-red-400 mt-1 text-right">Outstanding debt to suppliers</p>
              </div>
           </div>
        </div>

        {/* RIGHT PANEL: SALES (Penjualan) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
           <div className="bg-gradient-to-r from-green-50 to-white px-6 py-4 border-b border-green-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-white text-green-600 rounded-lg shadow-sm border border-green-100">
                    <ShoppingBag size={24} />
                 </div>
                 <div>
                    <h3 className="font-bold text-gray-800 text-lg">Sales</h3>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Money In (Pendapatan)</p>
                 </div>
              </div>
           </div>
           
           <div className="p-6 flex-1 flex flex-col justify-center space-y-6">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                 <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">Total Sale</p>
                    <h4 className="text-2xl font-bold text-gray-900">{formatCurrency(data.sale.total)}</h4>
                 </div>
                 <div className="text-right">
                    <p className="text-xs text-gray-400 mb-1">Inc. Tax</p>
                    <p className="text-sm font-semibold text-gray-600">{formatCurrency(saleIncTax)}</p>
                 </div>
              </div>

              <div className="space-y-3">
                 <div className="flex justify-between text-sm py-2 border-b border-gray-50">
                    <span className="text-gray-600">Sell Return (Inc. Tax)</span>
                    <span className="font-medium text-gray-800">{formatCurrency(data.sale.return)}</span>
                 </div>
                 <div className="flex justify-between text-sm py-2 border-b border-gray-50">
                    <span className="text-gray-600">Total Discount Given</span>
                    <span className="font-medium text-gray-800">{formatCurrency(0)}</span>
                 </div>
              </div>

              <div className="mt-auto pt-4 border-t border-dashed border-green-200">
                 <div className="flex justify-between items-center">
                    <span className="text-yellow-600 font-bold flex items-center gap-2">
                       <AlertCircle size={16} /> Sale Due
                    </span>
                    <span className="text-2xl font-bold text-yellow-600">{formatCurrency(data.sale.due)}</span>
                 </div>
                 <p className="text-xs text-yellow-500 mt-1 text-right">Outstanding receivables from customers</p>
              </div>
           </div>
        </div>
      </div>

      {/* 3. Overall Summary */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
         <div className="p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
               <DollarSign size={20} className="text-blue-600" /> Overall Cashflow Summary
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
               {/* Calculation Card */}
               <div className={`p-6 rounded-2xl border-2 ${netCashflow >= 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                  <p className="text-sm font-medium text-gray-500 mb-2">Net Cashflow (Sale - Purchase)</p>
                  <div className="flex items-center gap-4">
                     <span className={`text-4xl font-extrabold ${netCashflow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(netCashflow)}
                     </span>
                     <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${netCashflow >= 0 ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                        {netCashflow >= 0 ? 'Positive Flow' : 'Negative Flow'}
                     </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                     {netCashflow < 0 
                        ? "Warning: Purchases exceed sales. Ensure you have enough working capital." 
                        : "Great! Your sales revenue covers your purchase costs."}
                  </p>
               </div>

               {/* Due Comparison */}
               <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
                     <span className="text-gray-600 font-medium">Net Due Amount (Receivable - Payable)</span>
                     <span className={`text-xl font-bold ${netDue >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(netDue)}
                     </span>
                  </div>
                  <div className="text-sm text-gray-500">
                     <p className="flex items-start gap-2">
                        <Info size={16} className="mt-0.5 shrink-0" />
                        <span>
                           This report is different from Profit/Loss. It focuses purely on transaction values and cashflow obligations, excluding expenses, COGS calculations, and operational overheads. Use this to monitor daily liquidity.
                        </span>
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

    </div>
  );
};
