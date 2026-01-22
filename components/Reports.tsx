
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ProfitLossReport } from './reports/ProfitLossReport';
import { PurchaseSalesReport } from './reports/PurchaseSalesReport';
import { TaxReport } from './reports/TaxReport';
import { SupplierCustomerReport } from './reports/SupplierCustomerReport';
import { CustomerGroupsReport } from './reports/CustomerGroupsReport';
import { StockAdjustmentReport } from './reports/StockAdjustmentReport';
import { TrendingProductsReport } from './reports/TrendingProductsReport';
import { ItemsReport } from './reports/ItemsReport';
import { ProductPurchaseReport } from './reports/ProductPurchaseReport';
import { ProductSellReport } from './reports/ProductSellReport';
import { RegisterReport } from './reports/RegisterReport';
import { SalesRepresentativeReport } from './reports/SalesRepresentativeReport';
import { TableReport } from './reports/TableReport';
import { ServiceStaffReport } from './reports/ServiceStaffReport';
import { ActivityLogReport } from './reports/ActivityLogReport';

interface ReportsProps {
    view?: string;
}

const Reports: React.FC<ReportsProps> = ({ view }) => {
  
  if (view === 'profit_loss') {
    return <ProfitLossReport />;
  }

  if (view === 'purchase_sales') {
    return <PurchaseSalesReport />;
  }

  if (view === 'tax') {
    return <TaxReport />;
  }

  if (view === 'supplier_customer') {
    return <SupplierCustomerReport />;
  }

  if (view === 'customer_groups') {
    return <CustomerGroupsReport />;
  }

  if (view === 'stock_adjustment') {
    return <StockAdjustmentReport />;
  }

  if (view === 'trending_products') {
    return <TrendingProductsReport />;
  }

  if (view === 'items') {
    return <ItemsReport />;
  }

  if (view === 'product_purchase') {
    return <ProductPurchaseReport />;
  }

  if (view === 'product_sell') {
    return <ProductSellReport />;
  }

  if (view === 'register') {
    return <RegisterReport />;
  }

  if (view === 'sales_rep') {
    return <SalesRepresentativeReport />;
  }

  if (view === 'table') {
    return <TableReport />;
  }

  if (view === 'service_staff') {
    return <ServiceStaffReport />;
  }

  if (view === 'activity_log') {
    return <ActivityLogReport />;
  }

  const barData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
  ];

  const pieData = [
    { name: 'Beverage', value: 400 },
    { name: 'Food', value: 300 },
    { name: 'Merch', value: 300 },
    { name: 'Equipment', value: 200 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">
          {view ? view.replace(/_/g, ' ').replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase()) : 'Reports'}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Weekly Sales</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                        <YAxis axisLine={false} tickLine={false} fontSize={12} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Sales by Category</h3>
            <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 text-xs text-gray-600 mt-2">
                {pieData.map((entry, index) => (
                    <div key={index} className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                        {entry.name}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
