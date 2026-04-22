'use client';

import React from 'react';
import { 
  Plus, 
  MapPin, 
  ArrowRightLeft, 
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Warehouse {
  id: string;
  name: string;
  location: string;
  stockCount: number;
  utilization: number;
  type: 'storage' | 'transit';
}

export default function WarehousesPage() {
  const warehouses: Warehouse[] = [
    { 
      id: 'WH-01', 
      name: 'Bhopal Main Warehouse', 
      location: 'Industrial Area, Govindpura', 
      stockCount: 2450, 
      utilization: 65,
      type: 'storage'
    },
    { 
      id: 'WH-02', 
      name: 'Mumbai Transit Hub', 
      location: 'JNPT Port Area', 
      stockCount: 850, 
      utilization: 40,
      type: 'transit'
    },
    { 
      id: 'WH-03', 
      name: 'Delhi Distribution', 
      location: 'Okhla Phase III', 
      stockCount: 1200, 
      utilization: 85,
      type: 'storage'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Multi-Warehouse Support</h2>
          <p className="text-sm text-slate-500">Track stock locations and manage inter-warehouse transfers.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-all font-bold text-slate-600">
            <ArrowRightLeft className="w-4 h-4" />
            <span>Stock Transfer</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold shadow-lg shadow-blue-500/20">
            <Plus className="w-4 h-4" />
            <span>Add Warehouse</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {warehouses.map((wh) => (
          <div key={wh.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden group">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn(
                  "p-3 rounded-xl",
                  wh.type === 'transit' ? "bg-amber-500" : "bg-blue-600"
                )}>
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{wh.name}</h3>
              <p className="text-sm text-slate-500 flex items-center mt-1">
                <MapPin className="w-3 h-3 mr-1" />
                {wh.location}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Stock Items</span>
                  <span className="text-2xl font-black text-slate-900">{wh.stockCount}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[10px]">Utilization</span>
                  <p className="text-sm font-bold text-slate-900">{wh.utilization}%</p>
                </div>
              </div>

              <div className="mt-4 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-1000",
                    wh.utilization > 80 ? "bg-red-500" : wh.utilization > 50 ? "bg-blue-500" : "bg-emerald-500"
                  )}
                  style={{ width: `${wh.utilization}%` }}
                />
              </div>
            </div>
            <div className="bg-slate-50 px-6 py-4 flex justify-between items-center border-t border-slate-100">
               <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{wh.type} center</span>
               <button className="text-blue-600 text-xs font-bold flex items-center hover:underline">
                  View Inventory <ChevronRight className="w-3 h-3 ml-1" />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
