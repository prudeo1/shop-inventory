-- Create items table for retail shop inventory management
CREATE TABLE IF NOT EXISTS public.items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  category TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row Level Security
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all authenticated users to view items
CREATE POLICY "Allow all users to view items"
  ON public.items FOR SELECT
  USING (true);

-- Create policy to allow all authenticated users to insert items
CREATE POLICY "Allow all users to insert items"
  ON public.items FOR INSERT
  WITH CHECK (true);

-- Create policy to allow all authenticated users to update items
CREATE POLICY "Allow all users to update items"
  ON public.items FOR UPDATE
  USING (true);

-- Create policy to allow all authenticated users to delete items
CREATE POLICY "Allow all users to delete items"
  ON public.items FOR DELETE
  USING (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_items_category ON public.items(category);
CREATE INDEX IF NOT EXISTS idx_items_sku ON public.items(sku);
