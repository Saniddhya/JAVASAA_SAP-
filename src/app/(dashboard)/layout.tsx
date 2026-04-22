'use client';

import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-600 font-medium">Loading ERP System...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 transition-all duration-300">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-1">Telecom Operations</h2>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Management Console</h1>
          </div>
          <div className="flex items-center space-x-4">
             {/* Add search or other top bar items here */}
             <div className="h-10 px-4 flex items-center bg-white border border-slate-200 rounded-lg text-sm text-slate-500 shadow-sm">
                System Status: <span className="ml-2 w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse-soft"></span> Online
             </div>
          </div>
        </header>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
