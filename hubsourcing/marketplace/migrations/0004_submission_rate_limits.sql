-- Hashes of client IPs only; raw IP addresses are never stored.
CREATE TABLE IF NOT EXISTS submission_rate_limits (
  ip_hash TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, window_start)
);
CREATE INDEX IF NOT EXISTS idx_submission_rate_limits_window
  ON submission_rate_limits (window_start);
