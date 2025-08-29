-- Create the drizzle migrations table if it doesn't exist
CREATE TABLE IF NOT EXISTS "__drizzle_migrations" (
    id SERIAL PRIMARY KEY,
    hash text NOT NULL,
    created_at bigint
);

-- Insert the migration record to mark it as applied
INSERT INTO "__drizzle_migrations" (hash, created_at)
VALUES ('0000_workable_jamie_braddock', extract(epoch from now()) * 1000)
ON CONFLICT (hash) DO NOTHING;
