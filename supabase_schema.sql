-- Telecom ERP & Inventory System Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ROLES: admin, staff
CREATE TYPE user_role AS ENUM ('admin', 'staff');

-- 1. PROFILES (Linked to Supabase Auth)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    role user_role DEFAULT 'staff',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 2. WAREHOUSES
CREATE TABLE warehouses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT,
    is_transit BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 3. CATEGORIES
CREATE TABLE categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

-- 4. PRODUCTS
CREATE TABLE products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    sku TEXT UNIQUE NOT NULL,
    category_id UUID REFERENCES categories(id),
    description TEXT,
    unit_price DECIMAL(12,2) DEFAULT 0.00,
    min_stock_level INTEGER DEFAULT 10,
    track_serial BOOLEAN DEFAULT TRUE, -- For routers/STBs
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 5. SUPPLIERS & CUSTOMERS
CREATE TABLE suppliers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    contact_person TEXT,
    email TEXT,
    phone TEXT,
    address TEXT,
    gst_number TEXT
);

CREATE TABLE customers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    address TEXT,
    gst_number TEXT
);

-- 6. STOCK LEVELS (Current quantity per warehouse)
CREATE TABLE stock_levels (
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    warehouse_id UUID REFERENCES warehouses(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 0,
    PRIMARY KEY (product_id, warehouse_id)
);

-- 7. INDIVIDUAL UNITS (IMEI/Serial Tracking)
CREATE TABLE product_units (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES products(id),
    serial_number TEXT UNIQUE NOT NULL,
    warehouse_id UUID REFERENCES warehouses(id),
    status TEXT DEFAULT 'available', -- available, sold, in_transit, defective
    received_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 8. PURCHASE ORDERS (Imports)
CREATE TABLE purchase_orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_number TEXT UNIQUE NOT NULL,
    supplier_id UUID REFERENCES suppliers(id),
    status TEXT DEFAULT 'pending', -- pending, shipping, received, cancelled
    total_amount DECIMAL(12,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 9. SALES ORDERS
CREATE TABLE sales_orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    invoice_number TEXT UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id),
    status TEXT DEFAULT 'pending', -- pending, shipped, delivered, cancelled
    total_amount DECIMAL(12,2),
    tax_amount DECIMAL(12,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 10. STOCK MOVEMENTS (History)
CREATE TABLE stock_movements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES products(id),
    from_warehouse_id UUID REFERENCES warehouses(id),
    to_warehouse_id UUID REFERENCES warehouses(id),
    quantity INTEGER NOT NULL,
    movement_type TEXT NOT NULL, -- IN, OUT, TRANSFER
    reference_id TEXT, -- PO ID, SO ID, or Transfer ID
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 11. SHIPMENTS (Import Tracking)
CREATE TABLE shipments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    purchase_order_id UUID REFERENCES purchase_orders(id),
    tracking_number TEXT,
    carrier TEXT,
    bill_of_entry TEXT,
    duty_amount DECIMAL(12,2),
    status TEXT DEFAULT 'ordered', -- ordered, shipped, in_transit, received
    expected_arrival DATE,
    documents_url TEXT[] -- URLs to Supabase Storage
);

-- RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON profiles FOR UPDATE USING (auth.uid() = id);

-- Seed Data (Optional)
INSERT INTO warehouses (name, location, is_transit) VALUES 
('Bhopal Main Warehouse', 'Bhopal, MP', false),
('In-Transit (Sea/Air)', 'Global', true);

INSERT INTO categories (name) VALUES ('WiFi Router'), ('TV Set-Top Box'), ('Fiber Cable');
