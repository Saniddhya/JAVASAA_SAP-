'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { toast } from 'react-hot-toast';

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  min_stock: number;
}

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProducts = React.useCallback(async () => {
    // In a real app, join with stock_levels and categories
    const { data, error } = await supabase
      .from('products')
      .select('*');
    
    if (error) {
      toast.error('Failed to fetch inventory');
    } else {
      setProducts(data || []);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Dummy products for initial preview if DB is empty
  const displayProducts: Product[] = products.length > 0 ? products : [
    { id: '1', name: 'Airtel WiFi Router Gen 3', sku: 'ART-RTR-G3', category: 'WiFi Router', price: 2500, stock: 450, min_stock: 100 },
    { id: '2', name: 'Airtel Broadband TV Box', sku: 'ART-TV-4K', category: 'TV Box', price: 1800, stock: 85, min_stock: 100 },
    { id: '3', name: 'Nokia Beacon 2 Mesh', sku: 'NOK-BCN-2', category: 'WiFi Router', price: 4200, stock: 120, min_stock: 50 },
    { id: '4', name: 'Cat6 Fiber Cable (100m)', sku: 'CAB-C6-100', category: 'Cable', price: 1200, stock: 15, min_stock: 30 },
  ];

  const filteredProducts = displayProducts.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAction = (action: string, productId: string) => {
    console.log(`${action} product ${productId}`);
    // TODO: Implement actual actions like edit, delete, view details
  };

  const handleAddProduct = async () => {
    // TODO: Implement add product functionality with modal
    console.log('Add new product');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, SKU, or Serial..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-medium text-slate-600 bg-white shadow-sm">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg shadow-blue-500/20"
            onClick={handleAddProduct}
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Product Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">SKU</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Stock Level</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Price</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p) => {
                const isLowStock = p.stock < p.min_stock;
                return (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{p.name}</p>
                          <p className="text-xs text-slate-500 italic">Serial Tracking Enabled</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-mono">{p.sku}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium uppercase tracking-wider">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className={cn("text-sm font-bold", isLowStock ? "text-red-500" : "text-slate-900")}>
                          {p.stock} Units
                        </span>
                        <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full", isLowStock ? "bg-red-500" : "bg-blue-500")}
                            style={{ width: `${Math.min((p.stock / p.min_stock) * 50, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-700">{formatCurrency(p.price)}</td>
                    <td className="px-6 py-4">
                      {isLowStock ? (
                        <div className="flex items-center text-red-600 text-xs font-bold bg-red-50 px-2 py-1 rounded-lg w-max">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          LOW STOCK
                        </div>
                      ) : (
                        <div className="flex items-center text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg w-max">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          IN STOCK
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
                        onClick={() => handleAction('view', p.id)}
                        title="View product details"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="p-20 text-center">
            <div className="inline-flex p-4 bg-slate-100 rounded-full mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No products found</h3>
            <p className="text-slate-500 max-w-sm mx-auto">Try adjusting your search filters or add a new product to the inventory.</p>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center text-sm text-slate-500 px-2">
        <p>Showing <span className="font-bold text-slate-900">{filteredProducts.length}</span> of <span className="font-bold text-slate-900">{displayProducts.length}</span> products</p>
        <div className="flex items-center space-x-4">
          <button className="hover:text-blue-600 font-medium disabled:opacity-50" disabled>Previous</button>
          <div className="flex space-x-1">
            <button className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold">1</button>
            <button className="w-8 h-8 rounded-lg hover:bg-slate-100 font-medium">2</button>
          </div>
          <button className="hover:text-blue-600 font-medium">Next</button>
        </div>
      </div>
    </div>
  );
}
