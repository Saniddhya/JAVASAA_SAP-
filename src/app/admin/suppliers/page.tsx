'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Package,
  X,
  Save
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { toast } from 'react-hot-toast';

interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalValue: number;
  status: 'active' | 'inactive';
  lastOrder: string;
  gst_number: string;
}

interface SupplierFormData {
  name: string;
  contact_person: string;
  email: string;
  phone: string;
  address: string;
  gst_number: string;
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [formData, setFormData] = useState<SupplierFormData>({
    name: '',
    contact_person: '',
    email: '',
    phone: '',
    address: '',
    gst_number: ''
  });

  const fetchSuppliers = async () => {
    try {
      const { data, error } = await supabase
        .from('suppliers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        toast.error('Failed to fetch suppliers');
        console.error('Error fetching suppliers:', error);
      } else {
        // Transform data to match our interface
        const transformedData: Supplier[] = (data || []).map(supplier => ({
          id: supplier.id,
          name: supplier.name,
          contact: supplier.contact_person || '',
          email: supplier.email || '',
          phone: supplier.phone || '',
          address: supplier.address || '',
          totalOrders: 0, // TODO: Calculate from orders
          totalValue: 0, // TODO: Calculate from orders
          status: 'active', // TODO: Add status field to schema
          lastOrder: 'N/A', // TODO: Calculate from orders
          gst_number: supplier.gst_number || ''
        }));
        setSuppliers(transformedData);
      }
    } catch (error) {
      toast.error('Failed to fetch suppliers');
      console.error('Error:', error);
    } finally {
      // Done fetching
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleAddSupplier = () => {
    setEditingSupplier(null);
    setFormData({
      name: '',
      contact_person: '',
      email: '',
      phone: '',
      address: '',
      gst_number: ''
    });
    setShowModal(true);
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      name: supplier.name,
      contact_person: supplier.contact,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address,
      gst_number: supplier.gst_number
    });
    setShowModal(true);
  };

  const handleDeleteSupplier = async (supplierId: string) => {
    if (!confirm('Are you sure you want to delete this supplier?')) return;

    try {
      const { error } = await supabase
        .from('suppliers')
        .delete()
        .eq('id', supplierId);

      if (error) {
        toast.error('Failed to delete supplier');
        console.error('Error deleting supplier:', error);
      } else {
        toast.success('Supplier deleted successfully');
        fetchSuppliers();
      }
    } catch (error) {
      toast.error('Failed to delete supplier');
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingSupplier) {
        // Update existing supplier
        const { error } = await supabase
          .from('suppliers')
          .update({
            name: formData.name,
            contact_person: formData.contact_person,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            gst_number: formData.gst_number
          })
          .eq('id', editingSupplier.id);

        if (error) {
          toast.error('Failed to update supplier');
          console.error('Error updating supplier:', error);
        } else {
          toast.success('Supplier updated successfully');
          setShowModal(false);
          fetchSuppliers();
        }
      } else {
        // Create new supplier
        const { error } = await supabase
          .from('suppliers')
          .insert([{
            name: formData.name,
            contact_person: formData.contact_person,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            gst_number: formData.gst_number
          }]);

        if (error) {
          toast.error('Failed to create supplier');
          console.error('Error creating supplier:', error);
        } else {
          toast.success('Supplier created successfully');
          setShowModal(false);
          fetchSuppliers();
        }
      }
    } catch (error) {
      toast.error('Failed to save supplier');
      console.error('Error:', error);
    }
  };
  
  const handleAction = (action: string, supplierId: string) => {
    console.log(`${action} supplier ${supplierId}`);
    // TODO: Implement actual actions
  };

  const displaySuppliers: Supplier[] = suppliers.length > 0 ? suppliers : [
    { 
      id: '1', 
      name: 'Nokia India Pvt Ltd', 
      contact: 'Sanjay Kumar', 
      email: 'sanjay.k@nokia.com', 
      phone: '+91 11 4000 5000', 
      address: 'Cyber City, Gurgaon, Haryana', 
      totalOrders: 15, 
      totalValue: 4500000, 
      status: 'active', 
      lastOrder: '2026-04-05', 
      gst_number: '06AAAAA0000A1Z5' 
    },
    { 
      id: '2', 
      name: 'ZTE Corporation', 
      contact: 'Li Wei', 
      email: 'li.wei@zte.com.cn', 
      phone: '+86 755 2677 0000', 
      address: 'ZTE Plaza, Shenzhen, China', 
      totalOrders: 8, 
      totalValue: 12000000, 
      status: 'active', 
      lastOrder: '2026-03-25', 
      gst_number: 'N/A (Import)' 
    },
    { 
      id: '3', 
      name: 'Sterlite Technologies', 
      contact: 'Rajesh Sharma', 
      email: 'r.sharma@stl.tech', 
      phone: '+91 20 6750 0000', 
      address: 'Godrej Millennium, Pune, Maharashtra', 
      totalOrders: 25, 
      totalValue: 850000, 
      status: 'active', 
      lastOrder: '2026-04-01', 
      gst_number: '27AAAAA0000A1Z5' 
    },
  ];

  const filteredSuppliers = displaySuppliers.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Suppliers</h1>
          <p className="text-slate-600 mt-1">Manage your supplier relationships and procurement</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search suppliers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
            />
          </div>

          <button className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg shadow-blue-500/20"
            onClick={handleAddSupplier}
          >
            <Plus className="w-4 h-4" />
            <span>Add Supplier</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSuppliers.map((supplier) => (
          <div key={supplier.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{supplier.name}</h3>
                  <p className="text-sm text-slate-500">{supplier.contact}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={cn(
                  "px-2 py-1 rounded-full text-xs font-bold",
                  supplier.status === 'active' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                )}>
                  {supplier.status}
                </span>
                <div className="relative">
                  <button
                    onClick={() => handleAction('menu', supplier.id)}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Mail className="w-4 h-4" />
                <span>{supplier.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Phone className="w-4 h-4" />
                <span>{supplier.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{supplier.address}</span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Total Orders</span>
                <span className="font-semibold text-slate-900">{supplier.totalOrders}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Total Value</span>
                <span className="font-semibold text-slate-900">{formatCurrency(supplier.totalValue)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Last Order</span>
                <span className="font-semibold text-slate-900">{supplier.lastOrder}</span>
              </div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button
                onClick={() => handleEditSupplier(supplier)}
                className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium"
              >
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => handleDeleteSupplier(supplier.id)}
                className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredSuppliers.length === 0 && (
        <div className="p-20 text-center">
          <div className="inline-flex p-4 bg-slate-100 rounded-full mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No suppliers found</h3>
          <p className="text-slate-500 max-w-sm mx-auto">Try adjusting your search or add a new supplier to get started.</p>
        </div>
      )}

      <div className="text-sm text-slate-500 px-2 mt-6">
        Showing <span className="font-bold text-slate-900">{filteredSuppliers.length}</span> of <span className="font-bold text-slate-900">{displaySuppliers.length}</span> suppliers
      </div>

      {/* Supplier Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  {editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Contact Person
                </label>
                <input
                  type="text"
                  value={formData.contact_person}
                  onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Mr. John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="supplier@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+86-755-12345678"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter supplier address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  GST Number
                </label>
                <input
                  type="text"
                  value={formData.gst_number}
                  onChange={(e) => setFormData({ ...formData, gst_number: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="22AAAAA0000A1Z5"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingSupplier ? 'Update' : 'Create'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}