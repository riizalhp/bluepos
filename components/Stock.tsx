
import React from 'react';
import { Layers, ArrowRightLeft, ClipboardList } from 'lucide-react';

interface StockProps {
    view?: string;
}

const Stock: React.FC<StockProps> = ({ view }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">
          {view ? view.replace(/_/g, ' ').replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase()) : 'Stock Management'}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-blue-300 transition cursor-pointer group">
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition">
                    <ArrowRightLeft size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-lg text-gray-800">Stock Transfer</h3>
                    <p className="text-sm text-gray-500">Move items between locations</p>
                </div>
            </div>
            <div className="space-y-4">
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="w-8 h-8 rounded bg-gray-200"></div>
                    <div className="h-2 w-24 bg-gray-200 rounded"></div>
                    <div className="ml-auto h-2 w-8 bg-gray-200 rounded"></div>
                </div>
                <button className="w-full py-2 text-sm font-bold text-blue-600 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition">Start Transfer</button>
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-orange-300 transition cursor-pointer group">
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-lg group-hover:bg-orange-600 group-hover:text-white transition">
                    <ClipboardList size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-lg text-gray-800">Stock Adjustment</h3>
                    <p className="text-sm text-gray-500">Correct discrepancies or damage</p>
                </div>
            </div>
            <div className="space-y-4">
                 <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="w-8 h-8 rounded bg-gray-200"></div>
                    <div className="h-2 w-24 bg-gray-200 rounded"></div>
                    <div className="ml-auto h-2 w-8 bg-gray-200 rounded"></div>
                </div>
                <button className="w-full py-2 text-sm font-bold text-orange-600 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition">New Adjustment</button>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-lg text-gray-800 mb-4">Recent Movements</h3>
          <div className="space-y-4">
             {[1,2,3].map(i => (
                 <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition">
                     <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">IMG</div>
                         <div>
                             <p className="font-medium text-gray-800 text-sm">Premium Coffee Beans</p>
                             <p className="text-xs text-gray-500">Transfer to Warehouse B</p>
                         </div>
                     </div>
                     <div className="text-right">
                         <p className="font-bold text-red-600 text-sm">-50 kg</p>
                         <p className="text-xs text-gray-400">2 hours ago</p>
                     </div>
                 </div>
             ))}
          </div>
      </div>
    </div>
  );
};

export default Stock;
