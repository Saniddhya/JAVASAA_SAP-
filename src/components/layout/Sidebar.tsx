'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Truck, 
  Users, 
  BarChart3, 
  Warehouse,
  ArrowLeftRight,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

const Sidebar = () => {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  
  const isAdmin = profile?.role === 'admin';

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'Inventory', icon: Package, href: '/inventory' },
    { name: 'Purchase Orders', icon: ShoppingCart, href: '/purchase' },
    { name: 'Sales Orders', icon: ArrowLeftRight, href: '/sales' },
    { name: 'Warehouses', icon: Warehouse, href: '/warehouses' },
    { name: 'Shipments', icon: Truck, href: '/shipments' },
    ...(isAdmin ? [
      { name: 'Analytics', icon: BarChart3, href: '/admin/analytics' },
      { name: 'Suppliers', icon: Users, href: '/admin/suppliers' },
      { name: 'Customers', icon: Users, href: '/admin/customers' },
    ] : []),
  ];

  return (
    <div className="h-screen w-64 bg-slate-900 text-white flex flex-col fixed left-0 top-0 z-50 transition-all duration-300">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent italic">
          JAVASAA ERP
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Telecom Solutions</p>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-blue-600 shadow-lg shadow-blue-500/30 text-white" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:text-blue-400")} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-4">
        <div className="flex items-center space-x-3 px-4">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">
            {profile?.full_name?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{profile?.full_name || 'User'}</p>
            <p className="text-xs text-slate-500 truncate capitalize">{profile?.role || 'Staff'}</p>
          </div>
        </div>
        
        <button 
          onClick={() => signOut()}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
