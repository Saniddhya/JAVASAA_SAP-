'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Download, 
  ExternalLink, 
  Search,
  CheckCircle2,
  Clock,
  Printer
} from 'lucide-react';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

interface SalesOrder {
  id: string;
  customer: string;
  date: string;
  status: 'delivered' | 'processing';
  amount: number;
  gst: number;
  total: number;
  payment: 'paid' | 'pending';
}

export default function SalesPage() {
  const salesOrders: SalesOrder[] = [
    { 
      id: 'INV-2026-001', 
      customer: 'Airtel MP Circle', 
      date: '2026-04-10', 
      status: 'delivered', 
      amount: 154000, 
      gst: 27720,
      total: 181720,
      payment: 'paid'
    },
    { 
      id: 'INV-2026-002', 
      customer: 'Reliance Jio Bhopal', 
      date: '2026-04-12', 
      status: 'processing', 
      amount: 85000, 
      gst: 15300,
      total: 100300,
      payment: 'pending'
    },
    { 
      id: 'INV-2026-003', 
      customer: 'TATA Play Ltd', 
      date: '2026-04-11', 
      status: 'delivered', 
      amount: 220000, 
      gst: 39600,
      total: 259600,
      payment: 'paid'
    },
  ];
  
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = salesOrders.filter(order =>
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAction = (action: string, invoiceId: string) => {
    console.log(`${action} invoice ${invoiceId}`);
    // TODO: Implement actual actions like print, view details, etc.
  };

  const handleCreateInvoice = () => {
    console.log('Create new invoice');
    // TODO: Implement create invoice functionality
  };

  const handleExportReport = () => {
    console.log('Export sales report');
    // TODO: Implement export functionality
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Sales & Invoicing</h2>
          <p className="text-sm text-slate-500">Manage customer orders and generate GST-compliant invoices.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-all font-bold text-slate-600"
            onClick={handleExportReport}
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold shadow-lg shadow-blue-500/20"
            onClick={handleCreateInvoice}
          >
            <Plus className="w-4 h-4" />
            <span>Create Invoice</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="text-sm font-bold text-blue-600 border-b-2 border-blue-600 pb-1">All Orders</button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-700 pb-1">Pending Payment</button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-700 pb-1">Shipped</button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search invoices..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm outline-none w-64"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-6 py-4">Invoice NO</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4 text-center">Date</th>
                <th className="px-6 py-4 text-right">Base Amount</th>
                <th className="px-6 py-4 text-right">GST (18%)</th>
                <th className="px-6 py-4 text-right">Total Amount</th>
                <th className="px-6 py-4 text-center">Payment</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/50 transition-all group">
                  <td className="px-6 py-5 font-mono text-xs font-bold text-slate-900">
                    {order.id}
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{order.customer}</p>
                  </td>
                  <td className="px-6 py-5 text-center text-sm text-slate-600">
                    {formatDate(order.date)}
                  </td>
                  <td className="px-6 py-5 text-right text-sm font-medium text-slate-500">
                    {formatCurrency(order.amount)}
                  </td>
                  <td className="px-6 py-5 text-right text-sm font-medium text-slate-400">
                    {formatCurrency(order.gst)}
                  </td>
                  <td className="px-6 py-5 text-right text-sm font-bold text-slate-900">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase",
                      order.payment === 'paid' ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    )}>
                      {order.payment}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    {order.status === 'delivered' ? (
                      <div className="flex items-center justify-center text-emerald-600 font-bold text-[10px] uppercase">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Delivered
                      </div>
                    ) : (
                      <div className="flex items-center justify-center text-amber-600 font-bold text-[10px] uppercase animate-pulse">
                        <Clock className="w-3 h-3 mr-1" />
                        Processing
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="flex items-center justify-center space-x-2">
                       <button className="p-2 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-all" title="Print Invoice"
                         onClick={() => handleAction('print', order.id)}
                       >
                          <Printer className="w-4 h-4" />
                       </button>
                       <button className="p-2 hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded-lg transition-all" title="View Details"
                         onClick={() => handleAction('view', order.id)}
                       >
                          <ExternalLink className="w-4 h-4" />
                       </button>
                    </div>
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
