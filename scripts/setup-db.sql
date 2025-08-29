-- Cold Call Tracker Database Setup
-- Run this script in your Supabase SQL Editor

-- Create the call_outcome enum
CREATE TYPE call_outcome AS ENUM (
  'NoAnswer',
  'Voicemail',
  'GatekeeperNoPass',
  'GatekeeperPass',
  'SpokeToDM',
  'MeetingBooked',
  'CallbackScheduled',
  'NotInterested',
  'WrongNumber'
);

-- Create the calls table
CREATE TABLE calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  timestamp TIMESTAMP DEFAULT NOW() NOT NULL,
  phone TEXT,
  company TEXT,
  contact_name TEXT,
  hit_gatekeeper BOOLEAN DEFAULT FALSE NOT NULL,
  passed_gatekeeper BOOLEAN DEFAULT FALSE NOT NULL,
  spoke_to_decision_maker BOOLEAN DEFAULT FALSE NOT NULL,
  booked_meeting BOOLEAN DEFAULT FALSE NOT NULL,
  left_voicemail BOOLEAN DEFAULT FALSE NOT NULL,
  callback_scheduled_at TIMESTAMP,
  outcome call_outcome NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Create indexes for better performance
CREATE INDEX idx_calls_user_id ON calls(user_id);
CREATE INDEX idx_calls_timestamp ON calls(timestamp);
CREATE INDEX idx_calls_outcome ON calls(outcome);

-- Enable Row Level Security
ALTER TABLE calls ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own calls" ON calls
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own calls" ON calls
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own calls" ON calls
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own calls" ON calls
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
    BEFORE UPDATE ON calls
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample data for testing (optional)
-- INSERT INTO calls (user_id, phone, company, contact_name, outcome, notes)
-- VALUES
--   ('your-user-id-here', '+1-555-0123', 'Sample Corp', 'John Doe', 'NoAnswer', 'Left message'),
--   ('your-user-id-here', '+1-555-0456', 'Test Inc', 'Jane Smith', 'MeetingBooked', 'Great conversation, meeting scheduled');
