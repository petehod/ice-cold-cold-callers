-- Enable Row Level Security on the calls table
ALTER TABLE "calls" ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for the calls table
CREATE POLICY "Users can view their own calls" ON "calls"
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own calls" ON "calls"
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own calls" ON "calls"
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own calls" ON "calls"
  FOR DELETE USING (auth.uid() = user_id);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update the updated_at column
CREATE TRIGGER update_calls_updated_at
    BEFORE UPDATE ON "calls"
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
