-- Run this in the Supabase SQL Editor

-- 1. Create the profiles table (simulating a user profile for the app)
CREATE TABLE profiles (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  awareness_points INT DEFAULT 0,
  current_mood TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert a dummy user so we can test the frontend (ID: 1)
INSERT INTO profiles (awareness_points, current_mood) VALUES (0, NULL);

-- 2. Create the reports table (Anonymous Community Safety Reports)
CREATE TABLE reports (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  report_type TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create the missions table
CREATE TABLE missions (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  points INT NOT NULL
);

-- Insert the predefined missions
INSERT INTO missions (title, points) VALUES 
('Complete a prevention lesson', 20),
('Finish a wellness activity', 15),
('Join awareness campaign', 30),
('Invite a friend to learn safely', 50);

-- 4. Create a table to track which missions the user has completed
CREATE TABLE user_missions (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  profile_id BIGINT REFERENCES profiles(id) ON DELETE CASCADE,
  mission_id BIGINT REFERENCES missions(id) ON DELETE CASCADE,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(profile_id, mission_id) -- A user can only complete a mission once
);

-- Enable RLS (Row Level Security) and set to true (public read/write for now for testing)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_missions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable all for profiles" ON profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for reports" ON reports FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable read for missions" ON missions FOR SELECT USING (true);
CREATE POLICY "Enable all for user_missions" ON user_missions FOR ALL USING (true) WITH CHECK (true);
