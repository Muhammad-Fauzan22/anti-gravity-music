-- Optimized for free tier (500MB limit)
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  title VARCHAR(100),
  -- COMPRESSED JSON (save space)
  tracks_data BYTEA, -- Compressed with pako.js
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Partition by date for performance
  partition_date DATE GENERATED ALWAYS AS (created_at::DATE) STORED
) PARTITION BY RANGE (partition_date);

-- Monthly partitions (auto-clean old data)
CREATE TABLE projects_2026_01 PARTITION OF projects
FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');

CREATE TABLE projects_2026_02 PARTITION OF projects
FOR VALUES FROM ('2026-02-01') TO ('2026-03-01');

-- Comments for compression strategy
-- Use pako.js on frontend before sending 'tracks_data'
