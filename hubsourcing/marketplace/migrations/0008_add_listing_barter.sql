ALTER TABLE listings ADD COLUMN barter_enabled INTEGER NOT NULL DEFAULT 0 CHECK (barter_enabled IN (0, 1));
ALTER TABLE listings ADD COLUMN barter_product TEXT;
ALTER TABLE listings ADD COLUMN barter_terms TEXT;
