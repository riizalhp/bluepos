
import React, { useState } from 'react';
import { 
  Plus, Search, Edit, Trash2, Shield, ChevronLeft, ChevronRight, 
  Users as UsersIcon, Save, X, CheckSquare, Info,
  Settings, ShoppingCart, Package, Truck, PieChart, Landmark,
  Calendar, Utensils, Zap, Database, Smartphone, Globe, Briefcase,
  TrendingUp, ArrowRight, FileText, DollarSign, Tag, Info as InfoIcon,
  // Added Monitor icon to fix "Cannot find name 'Monitor'" error
  Monitor
} from 'lucide-react';
import { MOCK_ROLES } from '../constants';
import { Role } from '../types';

interface PermissionGroupProps {
  title: string;
  icon: any;
  permissions: string[];
  colorClass?: string;
}

const PermissionCard: React.FC<PermissionGroupProps> = ({ title, icon: Icon, permissions, colorClass = "text-primary" }) => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  
  const toggleAll = () => {
    if (checkedItems.length === permissions.length) {
      setCheckedItems([]);
    } else {
      setCheckedItems([...permissions]);
    }
  };

  const toggleItem = (item: string) => {
    setCheckedItems(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  return (
    <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="p-5 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl bg-white shadow-sm ${colorClass}`}>
            <Icon size={18} />
          </div>
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">{title}</h4>
        </div>
        <button 
          type="button"
          onClick={toggleAll}
          className="text-[10px] font-black text-primary uppercase hover:underline"
        >
          {checkedItems.length === permissions.length ? 'Unselect All' : 'Select All'}
        </button>
      </div>
      <div className="p-5 grid grid-cols-1 gap-3">
        {permissions.map(perm => (
          <label key={perm} className="flex items-center gap-3 cursor-pointer group">
            <div 
              onClick={() => toggleItem(perm)}
              className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all
                ${checkedItems.includes(perm) ? 'bg-primary border-primary' : 'border-slate-200 bg-white group-hover:border-primary/50'}`}
            >
              {checkedItems.includes(perm) && <CheckSquare size={12} className="text-white" />}
            </div>
            <span className={`text-xs font-bold transition-colors ${checkedItems.includes(perm) ? 'text-slate-900' : 'text-slate-500'}`}>
              {perm}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};

const Roles: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>(MOCK_ROLES);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);

  const filteredRoles = roles.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredRoles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredRoles.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      setRoles(roles.filter(r => r.id !== id));
    }
  };

  if (editingRole) {
    return (
      <div className="space-y-6 animate-fade-in pb-20 max-w-[1400px] mx-auto">
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-background-light/80 backdrop-blur-md py-4 border-b border-slate-200/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20">
               <Shield size={24} strokeWidth={2.5} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Permissions Matrix</h2>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-tighter border border-primary/10">
                  Editing: {editingRole.name}
                </span>
              </div>
              <p className="text-sm text-slate-500 font-medium">Select or unselect access levels for this role</p>
            </div>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button 
              onClick={() => setEditingRole(null)}
              className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button 
              onClick={() => setEditingRole(null)}
              className="px-10 py-2.5 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/25 hover:bg-primary-dark transition flex items-center gap-2"
            >
              <Save size={18} /> Update Permissions
            </button>
          </div>
        </div>

        {/* Role Context Banner (Read-only) */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-50 rounded-2xl text-slate-400">
                 <InfoIcon size={20} />
              </div>
              <div>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Role Description</p>
                 <p className="text-sm font-bold text-slate-700 italic">"{editingRole.description}"</p>
              </div>
           </div>
           <div className="flex items-center gap-4 px-6 border-l border-slate-100">
              <div className="text-right">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Users</p>
                 <p className="text-lg font-black text-slate-900">{editingRole.userCount}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                 <UsersIcon size={20} />
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <PermissionCard title="Others (General)" icon={Monitor} permissions={["Service staff", "Access export buttons (CSV/Excel/Print/PDF)"]} />
          <PermissionCard title="User Management" icon={UsersIcon} permissions={["View user", "Add user", "Edit user", "Delete user", "View role", "Add role", "Edit role", "Delete role"]} colorClass="text-indigo-600" />
          <PermissionCard title="Supplier" icon={Truck} permissions={["View all supplier", "View own supplier", "Add supplier", "Edit supplier", "Delete supplier"]} colorClass="text-orange-500" />
          <PermissionCard title="Customer" icon={UsersIcon} permissions={["View all customer", "View own customer", "Segment: 1 Month Inactive", "Segment: 3 Month Inactive", "Segment: 6 Month Inactive", "Segment: 1 Year Inactive", "Add customer", "Edit customer", "Delete customer"]} colorClass="text-blue-500" />
          <PermissionCard title="Product" icon={Package} permissions={["View product", "Add product", "Edit product", "Delete product", "Add Opening Stock", "View Purchase Price"]} colorClass="text-emerald-600" />
          <PermissionCard title="Purchase" icon={ShoppingCart} permissions={["View all purchase", "View own purchase", "Add purchase", "Edit purchase", "Delete purchase", "Add payment", "Edit payment", "Delete payment", "Update status"]} colorClass="text-red-500" />
          <PermissionCard title="Stock Adjustment" icon={Database} permissions={["View all", "View own", "Add adjustment", "Edit adjustment", "Delete adjustment"]} colorClass="text-purple-600" />
          <PermissionCard title="Stock Transfer" icon={ArrowRight} permissions={["View all", "View own", "Add transfer", "Edit transfer", "Delete transfer"]} colorClass="text-amber-600" />
          <PermissionCard title="POS (Cashier)" icon={Smartphone} permissions={["View POS", "Add POS", "Edit POS", "Delete POS", "Edit Price & Discount", "Add/Edit Payment", "Print Invoice", "Disable Multiple Pay", "Disable Draft", "Disable Express Checkout", "Disable Suspend", "Disable Credit Sale"]} colorClass="text-primary" />
          <PermissionCard title="Sell (Invoice)" icon={TrendingUp} permissions={["View all sell", "View own sell", "Add sell", "Edit sell", "Delete sell", "Sell Return access", "Edit invoice number", "Access types of service"]} colorClass="text-emerald-500" />
          <PermissionCard title="Draft" icon={X} permissions={["View all draft", "View own draft", "Edit draft", "Delete draft"]} colorClass="text-slate-400" />
          <PermissionCard title="Quotation" icon={FileText} permissions={["View all quotation", "View own quotation", "Edit quotation", "Delete quotation"]} colorClass="text-blue-400" />
          <PermissionCard title="Shipments" icon={Truck} permissions={["Access all", "Access own", "Access pending", "Commission agent access"]} colorClass="text-teal-600" />
          <PermissionCard title="Cash Register" icon={Landmark} permissions={["View cash register", "Close cash register"]} colorClass="text-pink-600" />
          <PermissionCard title="Master Data" icon={Database} permissions={["Manage Brand", "Manage Tax Rate", "Manage Unit", "Manage Category"]} colorClass="text-cyan-600" />
          <PermissionCard title="Reports" icon={PieChart} permissions={["Purchase & Sell Report", "Tax Report", "Supplier & Customer Report", "Expense Report", "Profit / Loss", "Stock Report", "Trending Products", "Register Report", "Sales Representative Report"]} colorClass="text-indigo-500" />
          <PermissionCard title="Settings" icon={Settings} permissions={["Business Settings", "Barcode Settings", "Invoice Settings", "Printers Configuration"]} colorClass="text-slate-700" />
          <PermissionCard title="Expense" icon={DollarSign} permissions={["View all expense", "View own expense", "Add expense", "Edit expense", "Delete expense"]} colorClass="text-rose-500" />
          <PermissionCard title="Home" icon={Monitor} permissions={["View dashboard data"]} colorClass="text-sky-600" />
          <PermissionCard title="Accounting" icon={Landmark} permissions={["Access accounting module", "Manage accounts", "Journal entries", "Transfers", "Budgeting", "Accounting reports"]} colorClass="text-amber-700" />
          <PermissionCard title="Bookings" icon={Calendar} permissions={["Add/Edit all bookings", "View all bookings", "View own bookings"]} colorClass="text-violet-600" />
          <PermissionCard title="Restaurant" icon={Utensils} permissions={["Access table management"]} colorClass="text-orange-600" />
          <PermissionCard title="Pricing" icon={Tag} permissions={["Access Selling Price Groups", "Manage Default Selling Price"]} colorClass="text-yellow-600" />
          <PermissionCard title="AI Assistance" icon={Zap} permissions={["Access AI module"]} colorClass="text-yellow-400" />
          <PermissionCard title="Assets" icon={Briefcase} permissions={["View assets", "Add/Edit assets", "Delete assets", "View maintenance"]} colorClass="text-slate-800" />
          <PermissionCard title="CRM" icon={UsersIcon} permissions={["Manage leads", "Follow up tracking", "Campaigns", "Proposals", "Contact login"]} colorClass="text-blue-700" />
          <PermissionCard title="HR & Payroll" icon={Briefcase} permissions={["Leave management", "Attendance", "Payroll processing", "Department & Designation", "Sales Targets"]} colorClass="text-emerald-800" />
          <PermissionCard title="Integrations" icon={Globe} permissions={["WooCommerce Sync", "Sync products/orders", "API Settings", "ZATCA Integration"]} colorClass="text-blue-900" />
        </div>

        {/* Floating Bottom Helper */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-[2rem] shadow-2xl border border-white/10 z-40 animate-slide-up">
           <div className="flex items-center gap-3 pr-6 border-r border-white/10">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest">Editing Permissions</span>
           </div>
           <button 
             onClick={() => setEditingRole(null)}
             className="px-8 py-2 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-wider hover:bg-primary-dark transition active:scale-95"
           >
              Finalize & Save Role
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">Role Management</h2>
           <p className="text-sm text-slate-500 font-medium">Manage system access and permissions</p>
        </div>
        <button 
          onClick={() => setEditingRole({ id: 'new', name: 'New Role', description: 'Create new access level', userCount: 0 })}
          className="bg-primary text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-primary-dark transition flex items-center gap-2 shadow-xl shadow-primary/20"
        >
          <Plus size={18} strokeWidth={3} />
          Add New Role
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 border-b border-slate-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/30">
          
          {/* Entries Selector */}
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest w-full sm:w-auto">
              <span>Show</span>
              <select 
                className="border border-slate-200 rounded-xl p-2 text-xs font-bold focus:ring-4 focus:ring-primary/10 bg-white outline-none"
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                 <option value={10}>10</option>
                 <option value={25}>25</option>
                 <option value={50}>50</option>
              </select>
              <span>entries</span>
           </div>

          {/* Search */}
          <div className="w-full sm:w-80 relative group">
             <Search className="absolute left-4 top-3 text-slate-400 group-hover:text-primary transition-colors" size={18} />
             <input 
               type="text" 
               placeholder="Search roles..." 
               className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all shadow-sm"
               value={searchTerm}
               onChange={(e) => {
                 setSearchTerm(e.target.value);
                 setCurrentPage(1);
               }}
             />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
              <tr>
                <th className="p-5 pl-8 w-1/4">Role Name</th>
                <th className="p-5 w-1/2">Key Responsibilities</th>
                <th className="p-5 text-center">User Count</th>
                <th className="p-5 text-center pr-8">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {currentItems.length > 0 ? (
                currentItems.map((role) => (
                  <tr key={role.id} className="hover:bg-slate-50/80 transition duration-150 group">
                    <td className="p-5 pl-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-primary/5 text-primary flex items-center justify-center border border-primary/10 shadow-sm group-hover:scale-110 transition-transform">
                          <Shield size={18} strokeWidth={2.5} />
                        </div>
                        <span className="font-black text-slate-900 tracking-tight">{role.name}</span>
                      </div>
                    </td>
                    <td className="p-5 text-slate-500 font-medium">
                      {role.description}
                    </td>
                    <td className="p-5">
                       <div className="flex items-center justify-center gap-1.5 text-slate-400 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl w-fit mx-auto text-[10px] font-black uppercase tracking-tighter">
                          <UsersIcon size={12} />
                          {role.userCount} Users
                       </div>
                    </td>
                    <td className="p-5 pr-8">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => setEditingRole(role)}
                          className="flex items-center gap-1.5 px-4 py-2 text-blue-600 bg-white border border-slate-100 hover:bg-blue-50 rounded-xl transition font-black text-[10px] uppercase tracking-widest shadow-sm hover:scale-105"
                        >
                          <Edit size={14} strokeWidth={2.5} />
                          Permissions
                        </button>
                        <button 
                          onClick={() => handleDelete(role.id)}
                          className="p-2 text-red-500 bg-white border border-slate-100 hover:bg-red-50 rounded-xl transition shadow-sm hover:scale-105"
                          title="Delete Role"
                        >
                          <Trash2 size={16} strokeWidth={2.5} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-20 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center">
                      <Shield size={64} strokeWidth={1} className="opacity-10 mb-4" />
                      <p className="text-lg font-black text-slate-600 uppercase tracking-tighter">No Roles Found</p>
                      <p className="text-xs font-medium text-slate-400 mt-1 uppercase">Try refining your search</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="p-6 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/20 rounded-b-[2.5rem]">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Showing <span className="text-slate-900">{filteredRoles.length > 0 ? startIndex + 1 : 0}</span> to{' '}
            <span className="text-slate-900">{Math.min(startIndex + itemsPerPage, filteredRoles.length)}</span> of{' '}
            <span className="text-slate-900">{filteredRoles.length}</span> Roles
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2.5 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black transition-all
                    ${currentPage === page 
                      ? 'bg-primary text-white shadow-xl shadow-primary/25 scale-110' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'}`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 border border-slate-200 rounded-xl hover:bg-white disabled:opacity-30 transition bg-white text-slate-400 shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roles;
