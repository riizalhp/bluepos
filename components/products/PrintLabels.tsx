
import React, { useState } from 'react';
import { 
  Search, Plus, Trash2, Printer, Settings, Calendar, 
  Type, LayoutTemplate, CheckSquare, Eye
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../../constants';
import { Product } from '../../types';

interface LabelItem extends Product {
  labelCount: number;
  packingDate: string;
  priceGroup: string;
}

export const PrintLabels: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<LabelItem[]>([]);
  
  // Settings State
  const [settings, setSettings] = useState({
    showName: true, nameSize: 15,
    showVariation: true, variationSize: 14,
    showPrice: true, priceSize: 15,
    showBusinessName: true, businessNameSize: 20,
    showPackingDate: false, packingDateSize: 12,
    priceType: 'inc', // 'inc' or 'exc'
    barcodeSetting: '20-sheet'
  });

  // Filter products for search
  const searchResults = searchTerm.length > 0 
    ? MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
    : [];

  const handleAddProduct = (product: Product) => {
    const existing = selectedProducts.find(p => p.id === product.id);
    if (existing) {
      // If exists, just increment label count by 1 (or whatever logic preferred)
      updateProduct(product.id, 'labelCount', existing.labelCount + 1);
    } else {
      setSelectedProducts([...selectedProducts, { 
        ...product, 
        labelCount: 1, 
        packingDate: '', 
        priceGroup: 'default' 
      }]);
    }
    setSearchTerm('');
  };

  const removeProduct = (id: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== id));
  };

  const updateProduct = (id: string, field: keyof LabelItem, value: any) => {
    setSelectedProducts(selectedProducts.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof settings] }));
  };

  const updateSettingValue = (key: keyof typeof settings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6 animate-fade-in pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Print Labels</h2>
          <p className="text-sm text-gray-500 mt-1">Generate barcodes and price labels for your products</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Product Selection */}
        <div className="lg:col-span-3 xl:col-span-2 space-y-6">
          
          {/* 1. Add Products Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 overflow-visible">
            <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
              <Plus size={20} className="text-blue-600" /> 
              1. Add products to generate Labels
            </h3>
            
            {/* Search Input */}
            <div className="relative mb-6">
               <div className="relative">
                  <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition" 
                    placeholder="Enter Product name / SKU / Scan bar code"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
               </div>
               
               {/* Search Dropdown */}
               {searchResults.length > 0 && (
                 <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                    {searchResults.map(product => (
                      <button 
                        key={product.id}
                        onClick={() => handleAddProduct(product)}
                        className="w-full text-left px-4 py-3 hover:bg-blue-50 flex items-center justify-between group border-b border-gray-50 last:border-0"
                      >
                        <div>
                          <p className="font-bold text-gray-800 text-sm">{product.name}</p>
                          <p className="text-xs text-gray-500">{product.sku}</p>
                        </div>
                        <Plus size={16} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                 </div>
               )}
            </div>

            {/* Selected Products Table */}
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold tracking-wider">
                  <tr>
                    <th className="p-4 border-b border-gray-200">Products</th>
                    <th className="p-4 border-b border-gray-200 w-32">No. of labels</th>
                    <th className="p-4 border-b border-gray-200 w-40">Packing Date</th>
                    <th className="p-4 border-b border-gray-200 w-40">Price Group</th>
                    <th className="p-4 border-b border-gray-200 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {selectedProducts.length > 0 ? (
                    selectedProducts.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition">
                        <td className="p-4">
                          <p className="font-bold text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">SKU: {item.sku}</p>
                        </td>
                        <td className="p-4">
                          <input 
                            type="number" 
                            className="w-full border border-gray-300 rounded p-1.5 text-center focus:ring-blue-500 focus:border-blue-500"
                            value={item.labelCount}
                            onChange={(e) => updateProduct(item.id, 'labelCount', parseInt(e.target.value) || 0)}
                            min={1}
                          />
                        </td>
                        <td className="p-4">
                           <div className="relative">
                             <input 
                               type="date" 
                               className="w-full border border-gray-300 rounded p-1.5 text-xs focus:ring-blue-500 focus:border-blue-500"
                               value={item.packingDate}
                               onChange={(e) => updateProduct(item.id, 'packingDate', e.target.value)}
                             />
                           </div>
                        </td>
                        <td className="p-4">
                           <select 
                             className="w-full border border-gray-300 rounded p-1.5 text-xs focus:ring-blue-500 focus:border-blue-500"
                             value={item.priceGroup}
                             onChange={(e) => updateProduct(item.id, 'priceGroup', e.target.value)}
                           >
                             <option value="default">Default Price</option>
                             <option value="retail">Retail</option>
                             <option value="wholesale">Wholesale</option>
                           </select>
                        </td>
                        <td className="p-4 text-center">
                          <button 
                            onClick={() => removeProduct(item.id)} 
                            className="text-red-500 hover:bg-red-50 p-1.5 rounded transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-gray-500">
                        No products added. Search and select products above.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Label Configuration */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
               <Settings size={20} className="text-purple-600" /> 
               2. Information to show in Labels
             </h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
                {/* Product Name */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                   <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id="showName" 
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                        checked={settings.showName}
                        onChange={() => toggleSetting('showName')}
                      />
                      <label htmlFor="showName" className="text-sm font-medium text-gray-700 cursor-pointer">Product Name</label>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Size</span>
                      <input 
                        type="number" 
                        className="w-16 border border-gray-300 rounded p-1 text-center text-xs" 
                        value={settings.nameSize}
                        onChange={(e) => updateSettingValue('nameSize', e.target.value)}
                      />
                   </div>
                </div>

                {/* Product Variation */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                   <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id="showVariation" 
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                        checked={settings.showVariation}
                        onChange={() => toggleSetting('showVariation')}
                      />
                      <label htmlFor="showVariation" className="text-sm font-medium text-gray-700 cursor-pointer">Product Variation</label>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Size</span>
                      <input 
                        type="number" 
                        className="w-16 border border-gray-300 rounded p-1 text-center text-xs" 
                        value={settings.variationSize}
                        onChange={(e) => updateSettingValue('variationSize', e.target.value)}
                      />
                   </div>
                </div>

                {/* Product Price */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                   <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id="showPrice" 
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                        checked={settings.showPrice}
                        onChange={() => toggleSetting('showPrice')}
                      />
                      <label htmlFor="showPrice" className="text-sm font-medium text-gray-700 cursor-pointer">Product Price</label>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Size</span>
                      <input 
                        type="number" 
                        className="w-16 border border-gray-300 rounded p-1 text-center text-xs" 
                        value={settings.priceSize}
                        onChange={(e) => updateSettingValue('priceSize', e.target.value)}
                      />
                   </div>
                </div>

                {/* Business Name */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                   <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id="showBusinessName" 
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                        checked={settings.showBusinessName}
                        onChange={() => toggleSetting('showBusinessName')}
                      />
                      <label htmlFor="showBusinessName" className="text-sm font-medium text-gray-700 cursor-pointer">Business Name</label>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Size</span>
                      <input 
                        type="number" 
                        className="w-16 border border-gray-300 rounded p-1 text-center text-xs" 
                        value={settings.businessNameSize}
                        onChange={(e) => updateSettingValue('businessNameSize', e.target.value)}
                      />
                   </div>
                </div>

                {/* Packing Date */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                   <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id="showPackingDate" 
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                        checked={settings.showPackingDate}
                        onChange={() => toggleSetting('showPackingDate')}
                      />
                      <label htmlFor="showPackingDate" className="text-sm font-medium text-gray-700 cursor-pointer">Packing Date</label>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Size</span>
                      <input 
                        type="number" 
                        className="w-16 border border-gray-300 rounded p-1 text-center text-xs" 
                        value={settings.packingDateSize}
                        onChange={(e) => updateSettingValue('packingDateSize', e.target.value)}
                      />
                   </div>
                </div>
             </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Settings */}
        <div className="lg:col-span-3 xl:col-span-1 space-y-6">
           
           {/* 3. Show Price Settings */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
                 <Type size={20} className="text-green-600" /> 3. Show Price
              </h3>
              <div className="flex flex-col gap-3">
                 <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                    <input 
                      type="radio" 
                      name="priceType" 
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300" 
                      checked={settings.priceType === 'inc'}
                      onChange={() => updateSettingValue('priceType', 'inc')}
                    />
                    <span className="ml-3 text-sm font-medium text-gray-700">Inc. Tax</span>
                 </label>
                 <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                    <input 
                      type="radio" 
                      name="priceType" 
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300" 
                      checked={settings.priceType === 'exc'}
                      onChange={() => updateSettingValue('priceType', 'exc')}
                    />
                    <span className="ml-3 text-sm font-medium text-gray-700">Exc. Tax</span>
                 </label>
              </div>
           </div>

           {/* 4. Barcode Setting */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
                 <LayoutTemplate size={20} className="text-orange-600" /> 4. Barcode setting
              </h3>
              <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Paper Layout</label>
                    <select 
                      className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                      value={settings.barcodeSetting}
                      onChange={(e) => updateSettingValue('barcodeSetting', e.target.value)}
                    >
                       <option value="20-sheet">20 Labels per Sheet - (8.5" x 11")</option>
                       <option value="30-sheet">30 Labels per Sheet - (8.5" x 11")</option>
                       <option value="32-sheet">32 Labels per Sheet - (8.5" x 11")</option>
                       <option value="40-sheet">40 Labels per Sheet - (A4)</option>
                       <option value="50-sheet">50 Labels per Sheet - (A4)</option>
                       <option value="continuous">Continuous Rolls - (31.75mm x 25.4mm)</option>
                    </select>
                 </div>
                 <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 text-xs text-blue-700">
                    <p className="font-bold mb-1">Layout Details:</p>
                    <ul className="list-disc pl-4 space-y-1">
                       <li>Paper Size: 8.5" x 11"</li>
                       <li>Label Size: 4" x 1"</li>
                       <li>Rows: 10, Cols: 2</li>
                    </ul>
                 </div>
              </div>
           </div>

        </div>
      </div>

      {/* 5. Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 md:left-20 lg:left-64 p-4 bg-white/95 backdrop-blur-sm border-t border-gray-200 z-10 flex justify-end gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
         <button className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-bold hover:bg-gray-200 transition">
            Reset Configuration
         </button>
         <button className="px-8 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-md flex items-center justify-center gap-2">
            <Eye size={18} /> Preview
         </button>
      </div>
    </div>
  );
};
