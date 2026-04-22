'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Truck, 
  ChevronRight, 
  FileText,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

interface PurchaseOrder {
  id: string;
  supplier: string;
  date: string;
  status: string;
  amount: number;
  items: number;
  tracking: string | null;
}

export default function PurchasePage() {

  const purchaseOrders: PurchaseOrder[] = [
    { 
      id: 'PO-1001', 
      supplier: 'Telecom Global Shenzhen', 
      date: '2026-03-25', 
      status: 'shipped', 
      amount: 450000, 
      items: 500,
      tracking: 'DHL-4529302'
    },
    { 
      id: 'PO-1002', 
      supplier: 'Nokia India Pvt Ltd', 
      date: '2026-04-02', 
      status: 'pending', 
      amount: 120000, 
      items: 120,
      tracking: null
    },
    { 
      id: 'PO-0998', 
      supplier: 'ZTE Corporation', 
      date: '2026-03-10', 
      status: 'received', 
      amount: 890000, 
      items: 1000,
      tracking: 'FEDEX-99201'
    },
  ];
  
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = purchaseOrders.filter(order =>
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'received': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const handleAction = (action: string, orderId: string) => {
    console.log(`${action} order ${orderId}`);
    // TODO: Implement actual actions like view details, track shipment, etc.
  };

  const handleNewOrder = () => {
    console.log('Create new purchase order');
    // TODO: Implement new order functionality
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Purchase Orders & Imports</h2>
          <p className="text-sm text-slate-500">Track shipments and incoming inventory from global suppliers.</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-bold shadow-lg shadow-slate-900/20"
          onClick={handleNewOrder}
        >
          <Plus className="w-5 h-5" />
          <span>New Purchase Order</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium mb-1">Total Ordered Value</p>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(1460000)}</p>
          <div className="mt-4 flex items-center text-xs text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded w-max">
            <Clock className="w-3 h-3 mr-1" />
            3 Orders in Transit
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-amber-600">
           <p className="text-slate-500 text-sm font-medium mb-1">Awaiting Duty Payment</p>
           <p className="text-2xl font-bold text-slate-900">{formatCurrency(54000)}</p>
           <div className="mt-4 flex items-center text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded w-max">
             <FileText className="w-3 h-3 mr-1" />
             Pending Bill of Entry
           </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-emerald-600">
           <p className="text-slate-500 text-sm font-medium mb-1">Received this Month</p>
           <p className="text-2xl font-bold text-slate-900">1,250 Units</p>
           <div className="mt-4 flex items-center text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded w-max">
             <CheckCircle2 className="w-3 h-3 mr-1" />
             All QC Passed
           </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Order History</h3>
            <div className="flex items-center space-x-2">
                <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                   <input 
                    type="text" 
                    placeholder="PO# or Supplier..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm outline-none w-64"
                   />
                </div>
            </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-6 py-4">Order#</th>
                <th className="px-6 py-4">Supplier</th>
                <th className="px-6 py-4 text-center">Date</th>
                <th className="px-6 py-4 text-center">Items</th>
                <th className="px-6 py-4 text-center">Total Value</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Tracking</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/50 transition-all cursor-pointer group">
                  <td className="px-6 py-5">
                    <span className="font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs">
                      {order.id}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-semibold text-slate-900">{order.supplier}</p>
                    <p className="text-xs text-slate-500">International Import</p>
                  </td>
                  <td className="px-6 py-5 text-center text-sm font-medium text-slate-600">
                    {formatDate(order.date)}
                  </td>
                  <td className="px-6 py-5 text-center text-sm font-bold text-slate-900">
                    {order.items} <span className="text-[10px] text-slate-400">PCS</span>
                  </td>
                  <td className="px-6 py-5 text-center text-sm font-bold text-slate-900">
                    {formatCurrency(order.amount)}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                      getStatusColor(order.status)
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    {order.tracking ? (
                      <div className="flex items-center justify-center space-x-1 text-xs text-slate-500 hover:text-blue-600">
                         <Truck className="w-3 h-3" />
                         <span>{order.tracking}</span>
                      </div>
                    ) : (
                      <span className="text-slate-300 text-xs">—</span>
                    )}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button className="p-2 hover:bg-white border border-transparent hover:border-slate-200 rounded-lg shadow-none hover:shadow-sm transition-all"
                      onClick={() => handleAction('view', order.id)}
                      title="View order details"
                    >
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

