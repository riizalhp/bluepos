
import React, { useState, useEffect } from 'react';
import { 
  Clock, CheckCircle2, PlayCircle, CheckCheck, 
  Utensils, Pizza, Coffee, AlertTriangle, 
  ChevronRight, ArrowRight, History, Settings, Bell, RefreshCw,
  Globe
} from 'lucide-react';
import { MOCK_KITCHEN_ORDERS } from '../constants';
import { KitchenOrder, KitchenStatus, OrderSource } from '../types';

const Kitchen: React.FC = () => {
  const [orders, setOrders] = useState<KitchenOrder[]>(MOCK_KITCHEN_ORDERS);
  const [activeStation, setActiveStation] = useState<string>('All');
  const [now, setNow] = useState(Date.now());

  // Real-time timer update
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const getElapsedSeconds = (timestamp: string) => {
    return Math.floor((now - new Date(timestamp).getTime()) / 1000);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = (seconds: number) => {
    if (seconds < 300) return 'text-emerald-400 bg-emerald-400/10'; // < 5m
    if (seconds < 600) return 'text-amber-400 bg-amber-400/10'; // < 10m
    return 'text-red-500 bg-red-500/20 animate-pulse'; // Overdue
  };

  const getSourceBadge = (source: OrderSource) => {
    switch (source) {
      case 'GoFood': return 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20';
      case 'GrabFood': return 'bg-green-600 text-white shadow-lg shadow-green-600/20';
      case 'ShopeeFood': return 'bg-orange-500 text-white shadow-lg shadow-orange-500/20';
      case 'Dine-in': return 'bg-blue-500 text-white shadow-lg shadow-blue-500/20';
      case 'Delivery': return 'bg-purple-600 text-white shadow-lg shadow-purple-500/20';
      default: return 'bg-slate-500 text-white';
    }
  };

  const updateOrderStatus = (orderId: string, currentStatus: KitchenStatus) => {
    const nextStatusMap: Record<KitchenStatus, KitchenStatus> = {
      'New': 'Cooking',
      'Cooking': 'Ready',
      'Ready': 'Completed',
      'Completed': 'Completed'
    };

    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: nextStatusMap[currentStatus] } : o));
  };

  const filteredOrders = orders.filter(o => {
    if (o.status === 'Completed') return false;
    if (activeStation === 'All') return true;
    return o.items.some(i => i.station === activeStation);
  });

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* 1. KDS Top Bar */}
      <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-primary/20">K</div>
              <h1 className="text-xl font-black tracking-tight uppercase">BluePOS <span className="text-primary">Kitchen</span></h1>
           </div>

           <div className="h-8 w-px bg-slate-800 hidden md:block"></div>

           <div className="hidden lg:flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-500">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700">
                 <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                 Aktif: {filteredOrders.length}
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700">
                 <Globe size={14} className="text-primary" />
                 Platform Online Terkoneksi
              </div>
           </div>
        </div>

        <div className="flex items-center gap-2">
           <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700">
              {['All', 'Kitchen', 'Bar'].map(station => (
                <button 
                  key={station}
                  onClick={() => setActiveStation(station)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase transition-all
                    ${activeStation === station ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {station}
                </button>
              ))}
           </div>
           <button className="p-2.5 hover:bg-slate-800 rounded-xl text-slate-400 transition"><History size={20}/></button>
           <button className="p-2.5 hover:bg-slate-800 rounded-xl text-slate-400 transition"><Settings size={20}/></button>
        </div>
      </header>

      {/* 2. Orders Grid Area */}
      <main className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar bg-slate-950 p-4">
        <div className="flex h-full gap-4 min-w-max">
           {filteredOrders.length === 0 ? (
             <div className="flex-1 flex flex-col items-center justify-center text-slate-700">
                <CheckCircle2 size={120} strokeWidth={1} className="opacity-10 mb-4" />
                <p className="text-2xl font-black uppercase tracking-tighter opacity-50">Kitchen is Clean</p>
                <p className="text-sm font-medium opacity-30 mt-2">Menunggu pesanan baru dari terminal atau marketplace...</p>
             </div>
           ) : (
             filteredOrders.map((order) => {
               const elapsed = getElapsedSeconds(order.timestamp);
               const isNew = elapsed < 10;
               const isOverdue = elapsed > 600;

               return (
                 <div 
                   key={order.id} 
                   className={`w-[340px] flex flex-col rounded-3xl overflow-hidden border-2 transition-all duration-500 bg-slate-900 shadow-2xl
                     ${order.status === 'Ready' ? 'border-emerald-500 shadow-emerald-500/10' : 
                       isOverdue ? 'border-red-600 animate-pulse' : 
                       isNew ? 'border-primary animate-pulse' : 'border-slate-800'}`}
                 >
                    {/* Card Header */}
                    <div className={`p-4 flex flex-col gap-1 shrink-0 ${order.status === 'Ready' ? 'bg-emerald-500/10' : 'bg-slate-800/50'}`}>
                       <div className="flex justify-between items-start">
                          <div>
                             <div className="flex items-center gap-2 mb-1">
                                <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${getSourceBadge(order.source)}`}>
                                   {order.source}
                                </span>
                                {order.platformId && <span className="text-[10px] font-bold text-slate-500 tracking-widest">{order.platformId}</span>}
                             </div>
                             <h4 className="text-2xl font-black text-white leading-none">{order.orderNumber}</h4>
                          </div>
                          <div className={`px-3 py-2 rounded-2xl font-black text-lg flex items-center gap-2 ${getTimerColor(elapsed)}`}>
                             <Clock size={20} />
                             {formatTimer(elapsed)}
                          </div>
                       </div>
                       <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-bold text-slate-300">
                             {order.table || order.customerName}
                          </span>
                          <span className="text-[10px] font-bold text-slate-500">
                             {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                       </div>
                    </div>

                    {/* Items List */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                       {order.items.map((item) => (
                         <div key={item.id} className="group relative">
                            <div className="flex items-start gap-3">
                               <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center font-black text-lg text-primary shrink-0 border border-slate-700">
                                  {item.qty}
                               </div>
                               <div className="flex-1">
                                  <h5 className="text-lg font-bold leading-tight text-white">{item.name}</h5>
                                  
                                  {/* Modifiers (CRITICAL) */}
                                  {item.modifiers && item.modifiers.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-1">
                                       {item.modifiers.map((mod, mIdx) => (
                                         <span key={mIdx} className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border border-red-500/30">
                                            {mod}
                                         </span>
                                       ))}
                                    </div>
                                  )}

                                  {/* Note */}
                                  {item.note && (
                                    <div className="mt-2 p-2 bg-amber-400/5 border border-amber-400/20 rounded-lg text-xs font-medium text-amber-300 flex items-start gap-2">
                                       <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                                       {item.note}
                                    </div>
                                  )}
                               </div>
                            </div>
                         </div>
                       ))}
                    </div>

                    {/* Bottom Action Button */}
                    <div className="p-4 bg-slate-800/30 border-t border-slate-800 shrink-0">
                       <button 
                         onClick={() => updateOrderStatus(order.id, order.status)}
                         className={`w-full py-4 rounded-[1.25rem] font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95
                           ${order.status === 'New' ? 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/20' : 
                             order.status === 'Cooking' ? 'bg-amber-500 hover:bg-amber-600 text-slate-900 shadow-lg shadow-amber-500/20' : 
                             'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'}`}
                       >
                          {order.status === 'New' && <><PlayCircle size={24}/> Start Cooking</>}
                          {order.status === 'Cooking' && <><CheckCircle2 size={24}/> Mark Ready</>}
                          {order.status === 'Ready' && <><CheckCheck size={24}/> Serve / Complete</>}
                       </button>
                    </div>
                 </div>
               );
             })
           )}
        </div>
      </main>

      {/* Floating Status Bar */}
      <div className="h-10 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
         <div className="flex gap-6">
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div> GoFood Online</span>
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div> GrabFood Online</span>
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]"></div> ShopeeFood Offline</span>
         </div>
         <div className="flex items-center gap-2">
            System Connected <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
         </div>
      </div>
    </div>
  );
};

export default Kitchen;
