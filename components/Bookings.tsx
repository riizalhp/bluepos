import React, { useState } from 'react';
/* Added Info and ChevronDown to the imports from lucide-react to fix "Cannot find name" errors. */
import { 
  Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight, 
  MapPin, User, Users, Utensils, Clock, MessageSquare, 
  CheckCircle2, XCircle, Clock4, Timer, X, Save, Search, Bell, Info, ChevronDown
} from 'lucide-react';
import { MOCK_BOOKINGS, MOCK_CUSTOMERS, MOCK_USERS } from '../constants';
import { Booking, BookingStatus } from '../types';

const Bookings: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 5)); // Dec 2025 for demo
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'Month' | 'Week' | 'Day' | 'List'>('Month');
  
  // Form State
  const [formData, setFormData] = useState<Partial<Booking>>({
    customerName: '',
    tableName: '',
    guests: 2,
    startTime: '',
    endTime: '',
    status: 'Booked',
    note: ''
  });

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  // Calendar Helpers
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const getStatusColor = (status: BookingStatus) => {
    switch (status) {
      case 'Waiting': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Booked': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusDot = (status: BookingStatus) => {
    switch (status) {
      case 'Waiting': return 'bg-orange-500';
      case 'Booked': return 'bg-blue-500';
      case 'Completed': return 'bg-green-500';
      case 'Cancelled': return 'bg-red-500';
    }
  };

  const todayBookings = bookings.filter(b => b.startTime.startsWith('2025-12-05'));

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
             <CalendarIcon className="text-primary" size={28} /> Bookings
           </h2>
           <p className="text-sm text-slate-500 mt-1">Manage restaurant table reservations and schedules</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-primary-dark transition shadow-lg shadow-primary/20 flex items-center gap-2"
        >
          <Plus size={18} /> Add New Booking
        </button>
      </div>

      {/* 1. Today's Summary Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
         <div className="p-5 border-b border-slate-50 bg-slate-50/30 flex justify-between items-center">
            <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-widest flex items-center gap-2">
               Today's Bookings <span className="bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full">{todayBookings.length}</span>
            </h3>
            <span className="text-xs font-bold text-slate-400">Friday, 05 Dec 2025</span>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
               <thead className="bg-white text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-slate-50">
                  <tr>
                     <th className="p-4 pl-6">Customer</th>
                     <th className="p-4">Time</th>
                     <th className="p-4">Table</th>
                     <th className="p-4">Location</th>
                     <th className="p-4">Staff</th>
                     <th className="p-4 text-center pr-6">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 text-sm">
                  {todayBookings.length > 0 ? (
                    todayBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50 transition cursor-pointer group">
                        <td className="p-4 pl-6">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black text-xs">
                                {b.customerName.charAt(0)}
                              </div>
                              <div>
                                 <span className="font-bold text-slate-900 block">{b.customerName}</span>
                                 <span className="text-[10px] text-slate-400">{b.contactNo}</span>
                              </div>
                           </div>
                        </td>
                        <td className="p-4">
                           <div className="flex items-center gap-2 text-slate-600 font-medium">
                              <Clock size={14} className="text-slate-400" />
                              {b.startTime.split(' ')[1]} - {b.endTime.split(' ')[1]}
                           </div>
                        </td>
                        <td className="p-4">
                           <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-lg font-black text-[10px] uppercase">
                             {b.tableName}
                           </span>
                        </td>
                        <td className="p-4 text-slate-500 italic text-xs">{b.location}</td>
                        <td className="p-4 font-medium text-slate-600">{b.staffName}</td>
                        <td className="p-4 text-center pr-6">
                           <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${getStatusColor(b.status)}`}>
                             {b.status}
                           </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                       <td colSpan={6} className="p-12 text-center text-slate-400">No bookings scheduled for today.</td>
                    </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>

      {/* 2. Main Calendar Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         {/* Calendar Grid */}
         <div className="lg:col-span-3 bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white">
               <div className="flex items-center gap-4">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">
                    {months[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                  <div className="flex bg-slate-100 p-1 rounded-xl">
                     <button onClick={handlePrevMonth} className="p-1.5 hover:bg-white rounded-lg transition text-slate-600 shadow-sm"><ChevronLeft size={18}/></button>
                     <button onClick={handleNextMonth} className="p-1.5 hover:bg-white rounded-lg transition text-slate-600 shadow-sm"><ChevronRight size={18}/></button>
                  </div>
                  <button onClick={() => setCurrentDate(new Date(2025, 11, 5))} className="text-xs font-bold text-primary hover:underline">Today</button>
               </div>
               
               <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-200">
                  {['Month', 'Week', 'Day', 'List'].map(mode => (
                    <button 
                      key={mode} 
                      onClick={() => setViewMode(mode as any)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition
                        ${viewMode === mode ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      {mode}
                    </button>
                  ))}
               </div>
            </div>

            {/* Monthly Grid */}
            <div className="flex-1 p-4 bg-white">
               <div className="grid grid-cols-7 mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</div>
                  ))}
               </div>
               <div className="grid grid-cols-7 gap-1 h-[500px]">
                  {Array.from({ length: getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth()) }).map((_, i) => (
                    <div key={`empty-${i}`} className="bg-slate-50/30 rounded-2xl border border-transparent"></div>
                  ))}
                  {Array.from({ length: getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth()) }).map((_, i) => {
                    const day = i + 1;
                    const dateStr = `2025-12-${day.toString().padStart(2, '0')}`;
                    const dayBookings = bookings.filter(b => b.startTime.startsWith(dateStr));
                    const isToday = day === 5 && currentDate.getMonth() === 11;
                    
                    return (
                      <div key={day} className={`relative p-2 rounded-2xl border transition group cursor-pointer flex flex-col hover:shadow-md
                        ${isToday ? 'bg-primary/5 border-primary/20' : 'bg-white border-slate-100 hover:border-primary/20'}
                      `}>
                         <span className={`text-xs font-black mb-1 ${isToday ? 'text-primary' : 'text-slate-400'}`}>{day}</span>
                         <div className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
                            {dayBookings.map(b => (
                               <div key={b.id} className={`px-1.5 py-0.5 rounded-md text-[8px] font-bold truncate flex items-center gap-1 border ${getStatusColor(b.status)}`}>
                                  <div className={`w-1 h-1 rounded-full ${getStatusDot(b.status)}`}></div>
                                  {b.startTime.split(' ')[1]} {b.customerName}
                               </div>
                            ))}
                         </div>
                      </div>
                    );
                  })}
               </div>
            </div>
         </div>

         {/* Sidebar Info */}
         <div className="lg:col-span-1 space-y-6">
            {/* Status Legend */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
               <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-widest mb-5">Booking Status</h3>
               <div className="space-y-4">
                  {[
                    { label: 'Waiting', color: 'bg-orange-500', desc: 'Customer arriving soon' },
                    { label: 'Booked', color: 'bg-blue-500', desc: 'Confirmed reservation' },
                    { label: 'Completed', color: 'bg-green-500', desc: 'Finished dining' },
                    { label: 'Cancelled', color: 'bg-red-500', desc: 'Customer revoked' },
                  ].map(status => (
                    <div key={status.label} className="flex items-center gap-4 group">
                       <div className={`w-10 h-10 rounded-2xl ${status.color} flex items-center justify-center text-white shadow-lg shadow-current/10`}>
                          <Clock4 size={20} />
                       </div>
                       <div>
                          <p className="text-sm font-black text-slate-800 leading-tight">{status.label}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{status.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
               <div className="absolute right-0 top-0 w-20 h-20 bg-white/5 rounded-bl-full -mr-4 -mt-4"></div>
               <h4 className="font-black uppercase tracking-widest text-[10px] text-blue-300 mb-3 flex items-center gap-2">
                 <Info size={14} /> Quick Guide
               </h4>
               <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                  <li className="flex gap-2">
                    <span className="w-4 h-4 bg-white/10 rounded flex items-center justify-center shrink-0 text-[10px] font-bold">1</span>
                    Double click a date in calendar to quickly add a booking.
                  </li>
                  <li className="flex gap-2">
                    <span className="w-4 h-4 bg-white/10 rounded flex items-center justify-center shrink-0 text-[10px] font-bold">2</span>
                    Drag and drop bookings to reschedule (Coming soon).
                  </li>
                  <li className="flex gap-2 text-primary-light font-bold">
                    <Bell size={12} className="mt-0.5" />
                    System auto-sends SMS reminders 2 hours before start time.
                  </li>
               </ul>
            </div>
         </div>
      </div>

      {/* Add Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-slide-up border border-slate-200">
              <div className="p-8 border-b border-slate-50 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-10">
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                       <CalendarIcon size={24} strokeWidth={2.5} />
                    </div>
                    <div>
                       <h3 className="text-2xl font-black text-slate-900 tracking-tight">Reserve a Table</h3>
                       <p className="text-sm text-slate-500 font-medium">Schedule a new visit for your guest</p>
                    </div>
                 </div>
                 <button onClick={() => setIsModalOpen(false)} className="p-2.5 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-600 transition"><X size={24}/></button>
              </div>

              <form onSubmit={(e) => {e.preventDefault(); setIsModalOpen(false);}} className="p-8 space-y-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Customer Selection */}
                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2 flex items-center gap-2">
                          <User size={14} /> Guest Identity
                       </h4>
                       <div className="space-y-4">
                          <div>
                             <label className="block text-xs font-bold text-slate-500 mb-2">Search Customer <span className="text-red-500">*</span></label>
                             <div className="relative group">
                                <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 pl-11 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-primary/20 appearance-none">
                                   {MOCK_CUSTOMERS.map(c => <option key={c.id}>{c.name}</option>)}
                                </select>
                                <Search className="absolute left-4 top-3.5 text-slate-400 group-hover:text-primary transition-colors" size={18} />
                                <ChevronDown className="absolute right-4 top-4 text-slate-400 pointer-events-none" size={14} />
                             </div>
                          </div>
                          <div>
                             <label className="block text-xs font-bold text-slate-500 mb-2">Correspondent / Phone</label>
                             <div className="relative">
                                <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 pl-11 text-sm font-bold text-slate-800" placeholder="+62 ..." />
                                <Bell className="absolute left-4 top-3.5 text-slate-400" size={18} />
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Service Assignment */}
                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2 flex items-center gap-2">
                          <Users size={14} /> Table & Team
                       </h4>
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                             <label className="block text-xs font-bold text-slate-500 mb-2">Select Table</label>
                             <div className="relative">
                                <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 pl-10 text-sm font-bold text-slate-800 appearance-none">
                                   <option>Table 01</option>
                                   <option>Table 02</option>
                                   <option>VIP Box</option>
                                   <option>Outdoor 5</option>
                                </select>
                                <Utensils className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                                <ChevronDown className="absolute right-3 top-4 text-slate-400 pointer-events-none" size={14} />
                             </div>
                          </div>
                          <div>
                             <label className="block text-xs font-bold text-slate-500 mb-2">Total Guests</label>
                             <div className="relative">
                                <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 pl-10 text-sm font-bold text-slate-800" placeholder="0" defaultValue={2} />
                                <Users className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
                             </div>
                          </div>
                       </div>
                       <div>
                          <label className="block text-xs font-bold text-slate-500 mb-2">Service Staff</label>
                          <div className="relative">
                             <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 pl-11 text-sm font-bold text-slate-800 appearance-none">
                                {MOCK_USERS.filter(u => u.role === 'Waiter').map(u => <option key={u.id}>{u.name}</option>)}
                             </select>
                             <User className="absolute left-4 top-3.5 text-slate-400" size={18} />
                             <ChevronDown className="absolute right-4 top-4 text-slate-400 pointer-events-none" size={14} />
                          </div>
                       </div>
                    </div>

                    {/* Timing */}
                    <div className="md:col-span-2 space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2 flex items-center gap-2">
                          <Timer size={14} /> Schedule Window
                       </h4>
                       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                          <div>
                             <label className="block text-xs font-bold text-slate-500 mb-2">Start Time <span className="text-red-500">*</span></label>
                             <input type="datetime-local" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-primary/20" required />
                          </div>
                          <div>
                             <label className="block text-xs font-bold text-slate-500 mb-2">End Time <span className="text-red-500">*</span></label>
                             <input type="datetime-local" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-primary/20" required />
                          </div>
                          <div>
                             <label className="block text-xs font-bold text-slate-500 mb-2">Booking Status</label>
                             <select className="w-full bg-blue-50 border border-blue-100 text-blue-700 rounded-2xl p-3 text-sm font-black appearance-none outline-none">
                                <option>Booked</option>
                                <option>Waiting</option>
                                <option>Completed</option>
                                <option>Cancelled</option>
                             </select>
                          </div>
                       </div>
                    </div>

                    {/* Note */}
                    <div className="md:col-span-2">
                       <label className="block text-xs font-bold text-slate-500 mb-2 flex items-center gap-2">
                         <MessageSquare size={14} /> Customer Special Requests
                       </label>
                       <textarea 
                         rows={4} 
                         className="w-full bg-slate-50 border border-slate-200 rounded-[2rem] p-5 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-primary/20"
                         placeholder="E.g. Table near window, Nut allergy, Birthday cake arrangement..."
                       ></textarea>
                    </div>
                 </div>

                 {/* Notifications */}
                 <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-200">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="p-2 bg-white rounded-xl shadow-sm text-primary">
                             <Bell size={20} />
                          </div>
                          <div>
                             <p className="text-sm font-black text-slate-900">Notifications</p>
                             <p className="text-xs text-slate-500">Send confirmation to guest via SMS & Email</p>
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <label className="flex items-center gap-2 cursor-pointer">
                             <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300" defaultChecked />
                             <span className="text-xs font-bold text-slate-700">SMS</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                             <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300" />
                             <span className="text-xs font-bold text-slate-700">Email</span>
                          </label>
                       </div>
                    </div>
                 </div>

                 {/* Footer Actions */}
                 <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-slate-50">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-8 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition">Discard</button>
                    <button type="submit" className="px-10 py-3 bg-primary text-white rounded-2xl font-black hover:bg-primary-dark transition shadow-xl shadow-primary/25 flex items-center justify-center gap-2">
                       <Save size={20} /> Save Reservation
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;
