-- =============================================
-- ADMIN POLICIES FOR PRODUCT MANAGEMENT
-- Run this AFTER migration.sql in Supabase SQL Editor
-- =============================================
-- Allow authenticated users to manage products
-- (In production, you'd restrict this to admin role only)

CREATE POLICY "Authenticated users can insert products"
  ON products FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update products"
  ON products FOR UPDATE
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete products"
  ON products FOR DELETE
  USING (auth.uid() IS NOT NULL);
