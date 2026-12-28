-- Add a private WhatsApp contact number for each submitter.
-- Apply once to the existing hubsourcing-marketplace D1 database.
ALTER TABLE listings ADD COLUMN whatsapp_phone TEXT NOT NULL DEFAULT '';
