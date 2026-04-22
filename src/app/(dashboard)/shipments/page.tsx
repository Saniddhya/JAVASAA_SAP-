'use client';

import React, { useState } from 'react';
import { 
  Truck, 
  Search, 
  MapPin, 
  FileText,
  Clock
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Shipment {
  id: string;
  orderId: string;
  status: string;
  origin: string;
  destination: string;
  arrival: string;
  carrier: string;
  docs: string[];
}

export default function ShipmentsPage() {
  const shipments: Shipment[] = [
    { 
      id: 'SHP-001', 
      orderId: 'PO-1001', 
      status: 'In Transit', 
      origin: 'Shenzhen, China', 
      destination: 'Bhopal Main', 
      arrival: '2026-04-25',
      carrier: 'DHL Express',
      docs: ['Bill of Entry', 'Packing List']
    },
    { 
      id: 'SHP-002', 
      orderId: 'PO-0994', 
      status: 'Customs Clearance', 
      origin: 'Seoul, South Korea', 
      destination: 'Mumbai Transit', 
      arrival: '2026-04-18',
      carrier: 'FedEx',
      docs: ['Duty Receipt', 'Invoice']
    },
    { 
      id: 'SHP-003', 
      orderId: 'PO-1002', 
      status: 'Ordered', 
      origin: 'Bangalore, India', 
      destination: 'Bhopal Main', 
      arrival: '2026-04-15',
      carrier: 'Internal Fleet',
      docs: []
    },
  ];
  
  const [searchTerm, setSearchTerm] = useState('');

  const filteredShipments = shipments.filter(shipment =>
    shipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shipment.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shipment.carrier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Import & Shipment Tracking</h2>
          <p className="text-sm text-slate-500">Track real-time status of international and domestic cargo.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
           <div className="flex space-x-2">
              <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-widest">Active</span>
              <span className="px-3 py-1 bg-slate-200 text-slate-600 text-[10px] font-bold rounded-full uppercase tracking-widest">Archived</span>
           </div>
           <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Tracking# or PO#..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none bg-white w-64"
                />
              </div>
           </div>
        </div>

        <div className="p-6 grid grid-cols-1 gap-6">
          {filteredShipments.map((shipment) => (
            <div key={shipment.id} className="border border-slate-100 rounded-2xl p-6 hover:border-blue-200 hover:bg-blue-50/30 transition-all">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{shipment.id} <span className="text-slate-400 font-normal ml-2">({shipment.orderId})</span></h3>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{shipment.carrier}</p>
                  </div>
                </div>
                
                <div className="flex items-center bg-white border border-slate-200 rounded-full px-4 py-1.5 shadow-sm">
                   <Clock className="w-4 h-4 text-blue-500 mr-2" />
                   <span className="text-sm font-bold text-slate-700">{shipment.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Origin</p>
                  <p className="text-sm font-semibold text-slate-800 flex items-center">
                    <MapPin className="w-3 h-3 mr-1 text-slate-400" /> {shipment.origin}
                  </p>
                </div>
                
                <div className="flex items-center justify-center hidden md:flex">
                   <div className="flex-1 border-t border-dashed border-slate-300"></div>
                   <ArrowRight className="w-4 h-4 text-slate-300 mx-2" />
                   <div className="flex-1 border-t border-dashed border-slate-300"></div>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Destination</p>
                  <p className="text-sm font-semibold text-slate-800 flex items-center">
                    <MapPin className="w-3 h-3 mr-1 text-blue-500" /> {shipment.destination}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">ETA</p>
                  <p className="text-sm font-bold text-slate-900 border-l-2 border-emerald-500 pl-2">
                    {formatDate(shipment.arrival)}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
                <div className="flex space-x-2">
                  {shipment.docs.map((doc, idx) => (
                    <span key={idx} className="flex items-center text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded hover:bg-blue-100 hover:text-blue-600 cursor-pointer transition-colors">
                      <FileText className="w-3 h-3 mr-1" /> {doc}
                    </span>
                  ))}
                  {shipment.docs.length === 0 && <span className="text-[10px] text-slate-400 italic">No documents attached</span>}
                </div>
                <button className="text-sm font-bold text-blue-600 hover:text-blue-700">View Full Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
