-- Add seller classification and structured country/city location fields.
ALTER TABLE listings ADD COLUMN supplier_type TEXT CHECK (supplier_type IN ('supplier', 'manufacturer'));
ALTER TABLE listings ADD COLUMN country TEXT;
ALTER TABLE listings ADD COLUMN city TEXT;
