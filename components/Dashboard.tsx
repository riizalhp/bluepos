
import React from 'react';
import { 
  DollarSign, ShoppingBag, ArrowDownLeft, AlertCircle, 
  TrendingUp, Package, RefreshCw, MoreHorizontal,
  Hash, Calculator, PackageCheck, ListOrdered, ShieldAlert,
  CreditCard, Store, PieChart as PieChartIcon, UserCheck, 
  ArrowRight, AlertTriangle, Star, Globe
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from 'recharts';

const salesData = [
  { name: 'Sen', sales: 4000, buy: 2400 },
  { name: 'Sel', sales: 3000, buy: 1398 },
  { name: 'Rab', sales: 2000, buy: 9800 },
  { name: 'Kam', sales: 2780, buy: 3908 },
  { name: 'Jum', sales: 1890, buy: 4800 },
  { name: 'Sab', sales: 2390, buy: 3800 },
  { name: 'Min', sales: 3490, buy: 4300 },
];

const paymentData = [
  { name: 'In-Store', value: 4500000, color: '#2463eb' },
  { name: 'GoFood', value: 2800000, color: '#10b981' },
  { name: 'GrabFood', value: 1200000, color: '#059669' },
  { name: 'ShopeeFood', value: 900000, color: '#f97316' },
];

const categoryData = [
  { name: 'Minuman', value: 1200, color: '#3b82f6' },
  { name: 'Makanan', value: 850, color: '#10b981' },
  { name: 'Merchandise', value: 300, color: '#f59e0b' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* 1. Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Executive Summary</h1>
           <p className="text-slate-500 text-sm mt-1">Real-time performance and operational health of your outlets.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <select className="flex-1 md:flex-none bg-white border border-slate-200 text-xs font-black uppercase tracking-widest rounded-xl p-3 focus:ring-4 focus:ring-primary/10 shadow-sm text-slate-600 outline-none transition-all">
            <option>Today (Realtime)</option>
            <option>Last 7 Days</option>
            <option>Monthly View</option>
          </select>
          <button className="flex-1 md:flex-none bg-primary text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary-dark transition shadow-xl shadow-primary/25">
            Export Report
          </button>
        </div>
      </div>

      {/* 2. Top Tier KPIs - Core Financials */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 group hover:border-primary/20 transition-all">
           <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/5 rounded-2xl text-primary"><DollarSign size={24} /></div>
              <span className="text-[10px] font-black text-success uppercase">+12.5%</span>
           </div>
           <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Total Sales</p>
           <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Rp 4,525,000</h3>
        </div>

        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 group hover:border-red-200 transition-all">
           <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-red-50 rounded-2xl text-red-600"><Globe size={24} /></div>
              <span className="text-[10px] font-black text-red-500 uppercase">Alert</span>
           </div>
           <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Marketplace Sales</p>
           <h3 className="text-2xl font-black text-emerald-600 tracking-tighter">Rp 1,450,000</h3>
        </div>

        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 group transition-all">
           <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-50 rounded-2xl text-blue-600"><Hash size={24} /></div>
           </div>
           <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Total Trans.</p>
           <h3 className="text-2xl font-black text-slate-900 tracking-tighter">142 Orders</h3>
        </div>

        <div className="bg-slate-900 p-6 rounded-[2rem] shadow-xl text-white group transition-all relative overflow-hidden">
           <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-full"></div>
           <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-white/10 rounded-2xl text-primary-light"><Calculator size={24} /></div>
           </div>
           <p className="text-blue-200/50 text-[10px] font-black uppercase tracking-widest">Sale Per Trans.</p>
           <h3 className="text-2xl font-black tracking-tighter">Rp 31,866</h3>
        </div>
      </div>

      {/* 3. Mid Tier KPIs - Volume Efficiency */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-[1.75rem] shadow-sm border border-slate-100 flex items-center gap-4">
           <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><PackageCheck size={22} /></div>
           <div>
              <p className="text-[9px] font-black text-slate-400 uppercase">Products Sold</p>
              <h4 className="text-lg font-black">324 Units</h4>
           </div>
        </div>
        <div className="bg-white p-5 rounded-[1.75rem] shadow-sm border border-slate-100 flex items-center gap-4">
           <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><ListOrdered size={22} /></div>
           <div>
              <p className="text-[9px] font-black text-slate-400 uppercase">Prod/Trans</p>
              <h4 className="text-lg font-black">2.3 Avg.</h4>
           </div>
        </div>
        <div className="bg-white p-5 rounded-[1.75rem] shadow-sm border border-slate-100 flex items-center gap-4">
           <div className="p-3 bg-orange-50 text-orange-600 rounded-xl"><RefreshCw size={22} /></div>
           <div>
              <p className="text-[9px] font-black text-slate-400 uppercase">Sell Return</p>
              <h4 className="text-lg font-black">0 Items</h4>
           </div>
        </div>
        <div className="bg-white p-5 rounded-[1.75rem] shadow-sm border border-slate-100 flex items-center gap-4">
           <div className="p-3 bg-slate-100 text-slate-400 rounded-xl"><Package size={22} /></div>
           <div>
              <p className="text-[9px] font-black text-slate-400 uppercase">Expenses</p>
              <h4 className="text-lg font-black">Rp 350k</h4>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Sales Chart */}
        <div className="xl:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Performance Forecast</h3>
              <div className="flex gap-4">
                 <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase">
                    <div className="w-2 h-2 rounded-full bg-primary"></div> Sales
                 </div>
                 <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase">
                    <div className="w-2 h-2 rounded-full bg-slate-200"></div> Cost
                 </div>
              </div>
           </div>
           <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`} />
                    <Tooltip 
                       contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                    />
                    <Line type="monotone" dataKey="sales" stroke="#2463eb" strokeWidth={4} dot={{ r: 4, fill: '#fff', strokeWidth: 3 }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="buy" stroke="#e2e8f0" strokeWidth={2} dot={false} />
                 </LineChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Payment Methods & Order Types */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col">
           <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Globe size={18} className="text-primary" /> Revenue by Channel
           </h3>
           <div className="flex-1 min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie data={paymentData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                       {paymentData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                 </PieChart>
              </ResponsiveContainer>
           </div>
           <div className="grid grid-cols-2 gap-2 mt-6">
              {paymentData.map(item => (
                <div key={item.name} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                   <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div>
                      <span className="text-[10px] font-black text-slate-400 uppercase">{item.name}</span>
                   </div>
                   <p className="text-sm font-black text-slate-800">Rp {(item.value/1000000).toFixed(1)}M</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
         {/* 4. Fraud Control Log */}
         <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-red-50/20">
               <h3 className="text-xs font-black text-red-600 uppercase tracking-widest flex items-center gap-2">
                  <ShieldAlert size={16} /> Fraud Control Monitor
               </h3>
               <span className="text-[9px] font-bold px-2 py-0.5 bg-red-100 text-red-600 rounded-full">Auditing Active</span>
            </div>
            <div className="divide-y divide-slate-50">
               {[
                 { action: 'Price Override', user: 'sarah_k', time: '10 min ago', details: 'Item "Latte" manual price Rp 5.000' },
                 { action: 'Invoice Deleted', user: 'admin_demo', time: '45 min ago', details: 'INV-0098 was removed from system' },
                 { action: 'Void Item', user: 'sarah_k', time: '2 hrs ago', details: 'Voided 3x "Tuna Toast" after print' },
               ].map((log, i) => (
                 <div key={i} className="p-4 hover:bg-slate-50 transition cursor-pointer group">
                    <div className="flex justify-between items-start mb-1">
                       <span className="text-xs font-black text-slate-800 group-hover:text-red-600 transition-colors">{log.action}</span>
                       <span className="text-[9px] font-medium text-slate-400 uppercase">{log.time}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium mb-1">{log.details}</p>
                    <span className="text-[9px] font-black text-primary uppercase bg-primary/5 px-2 py-0.5 rounded-md">User: {log.user}</span>
                 </div>
               ))}
            </div>
            <button className="w-full py-4 text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest transition border-t border-slate-50">View Full Security Audit</button>
         </div>

         {/* 5. Sales by Category & Order Types */}
         <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-6 flex flex-col">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-6 flex items-center gap-2">
               <Store size={16} className="text-primary" /> Sales Analytics
            </h3>
            <div className="space-y-6 flex-1">
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-3">Penjualan Per Kategori</p>
                  <div className="space-y-4">
                     {categoryData.map(cat => (
                        <div key={cat.name}>
                           <div className="flex justify-between text-xs font-bold mb-1.5">
                              <span className="text-slate-700">{cat.name}</span>
                              <span className="text-slate-900">{cat.value} Units</span>
                           </div>
                           <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${(cat.value/1500)*100}%`, backgroundColor: cat.color }}></div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               
               <div className="pt-6 border-t border-slate-50">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-3">Jenis Order</p>
                  <div className="grid grid-cols-3 gap-3">
                     <div className="text-center">
                        <p className="text-lg font-black text-blue-600">85%</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Dine-in</p>
                     </div>
                     <div className="text-center">
                        <p className="text-lg font-black text-emerald-600">12%</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Takeaway</p>
                     </div>
                     <div className="text-center">
                        <p className="text-lg font-black text-purple-600">3%</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Delivery</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* 6. Staff Performance (Sales & Commission) */}
         <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
               <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                  <UserCheck size={16} className="text-primary" /> Performa Tim (MTD)
               </h3>
               <button className="text-[10px] font-black text-primary uppercase">Details</button>
            </div>
            <div className="divide-y divide-slate-50 flex-1">
               {[
                 { name: 'Sarah Cashier', sales: 12500000, comm: 625000, rank: 1 },
                 { name: 'John Nightstaff', sales: 8450000, comm: 422500, rank: 2 },
                 { name: 'Ani Waitress', sales: 6200000, comm: 310000, rank: 3 },
               ].map((staff, i) => (
                 <div key={i} className="p-5 flex items-center justify-between group hover:bg-slate-50 transition">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-black relative">
                          {staff.name.charAt(0)}
                          {staff.rank === 1 && <div className="absolute -top-1 -right-1 p-1 bg-yellow-400 rounded-full border-2 border-white"><Star size={10} className="fill-white text-white"/></div>}
                       </div>
                       <div>
                          <p className="text-xs font-black text-slate-800">{staff.name}</p>
                          <p className="text-[9px] font-black text-emerald-500 uppercase">Komisi: {formatSimpleCurrency(staff.comm)}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-black text-slate-900">{formatSimpleCurrency(staff.sales)}</p>
                       <p className="text-[9px] font-bold text-slate-400 uppercase">Total Sales</p>
                    </div>
                 </div>
               ))}
            </div>
            <div className="p-6 bg-slate-900 text-white rounded-b-[2.5rem]">
               <div className="flex justify-between items-center">
                  <div>
                     <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Total Payout Pending</p>
                     <h4 className="text-xl font-black">Rp 1.357.500</h4>
                  </div>
                  <button className="p-3 bg-white/10 rounded-2xl hover:bg-white/20 transition"><ArrowRight size={20}/></button>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
         {/* 7. Trending Products */}
         <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
               <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp size={16} className="text-primary" /> Produk Terlaris
               </h3>
               <button className="text-[10px] font-black text-slate-400 uppercase hover:text-primary">Download Stats</button>
            </div>
            <div className="p-6">
               <div className="space-y-4">
                  {[
                    { name: 'Kopi Susu Gula Aren', sold: 452, trend: '+15%', color: 'bg-primary' },
                    { name: 'Chicken Doner Pita', sold: 385, trend: '+8%', color: 'bg-emerald-500' },
                    { name: 'Hazelnut Latte', sold: 298, trend: '-2%', color: 'bg-purple-500' },
                  ].map((prod, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                       <div className={`w-12 h-12 rounded-2xl ${prod.color} flex items-center justify-center text-white font-black shadow-lg shadow-current/10`}>
                          #{i+1}
                       </div>
                       <div className="flex-1">
                          <div className="flex justify-between items-end mb-1">
                             <p className="text-sm font-black text-slate-800">{prod.name}</p>
                             <p className="text-xs font-black text-slate-900">{prod.sold} Sold</p>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                             <div className={`h-full ${prod.color} rounded-full`} style={{ width: `${(prod.sold/500)*100}%` }}></div>
                          </div>
                       </div>
                       <span className={`text-[10px] font-black ${prod.trend.includes('+') ? 'text-emerald-500' : 'text-red-400'} uppercase`}>{prod.trend}</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* 8. Lowest Stock Monitor */}
         <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
               <h3 className="text-xs font-black text-red-600 uppercase tracking-widest flex items-center gap-2">
                  <AlertTriangle size={16} /> Stok Terendah (Bahan Baku)
               </h3>
               <button className="px-4 py-2 bg-red-50 text-red-600 text-[10px] font-black uppercase rounded-xl hover:bg-red-100 transition border border-red-100">Buat Purchase Order</button>
            </div>
            <div className="divide-y divide-slate-50">
               {[
                 { name: 'Biji Kopi Arabika', stock: '1,2 kg', min: '2,0 kg', status: 'critical' },
                 { name: 'Susu Fresh Milk', stock: '5 liter', min: '15 liter', status: 'low' },
                 { name: 'Gula Aren Cair', stock: '0,5 liter', min: '2,0 liter', status: 'critical' },
                 { name: 'Paper Filter V60', stock: '12 pcs', min: '100 pcs', status: 'critical' },
               ].map((item, i) => (
                 <div key={i} className="p-4 flex items-center justify-between group hover:bg-red-50/30 transition">
                    <div className="flex items-center gap-3">
                       <div className={`w-2 h-2 rounded-full ${item.status === 'critical' ? 'bg-red-600 animate-pulse' : 'bg-orange-400'}`}></div>
                       <div>
                          <p className="text-xs font-black text-slate-800">{item.name}</p>
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Min. Stock: {item.min}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className={`text-sm font-black ${item.status === 'critical' ? 'text-red-600' : 'text-orange-500'}`}>{item.stock}</p>
                       <p className="text-[9px] font-black text-slate-400 uppercase">Remaining</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

const formatSimpleCurrency = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

export default Dashboard;
