-- ============================================================================
-- Elegant Invites — PostgreSQL 15+ Production Schema
-- ============================================================================

CREATE TABLE IF NOT EXISTS ei_users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  canonical_email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  sitzungs_version INTEGER NOT NULL DEFAULT 1,
  gesperrt_am TIMESTAMPTZ,
  ban_reason TEXT,
  permissions TEXT[] NOT NULL DEFAULT ARRAY['invites:create']::TEXT[],
  email_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_users_canonical ON ei_users (canonical_email);

CREATE TABLE IF NOT EXISTS ei_sessions (
  session_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  user_agent_hash TEXT NOT NULL,
  device_hash TEXT,
  current_token_id TEXT NOT NULL,
  previous_token_id TEXT,
  rotated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '4 hours'),
  revoked BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_sessions_user ON ei_sessions (user_id);

CREATE TABLE IF NOT EXISTS ei_login_backoff (
  scope_key TEXT PRIMARY KEY,
  failures INTEGER NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ei_pow_used (
  replay_key TEXT PRIMARY KEY,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS ei_invitations (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  owner_user_id TEXT NOT NULL REFERENCES ei_users(id) ON DELETE CASCADE,
  template_slug TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('essential', 'signature', 'royal')),
  title TEXT NOT NULL,
  hosts_line TEXT NOT NULL,
  headline TEXT NOT NULL DEFAULT '',
  event_date TEXT NOT NULL,
  event_date_iso TEXT NOT NULL DEFAULT '',
  time_label TEXT NOT NULL DEFAULT '',
  venue_name TEXT NOT NULL,
  venue_city TEXT NOT NULL,
  venue_address TEXT NOT NULL DEFAULT '',
  maps_url TEXT NOT NULL DEFAULT '',
  dress_code TEXT NOT NULL DEFAULT '',
  host_note TEXT NOT NULL DEFAULT '',
  monogram TEXT NOT NULL DEFAULT 'E&I',
  envelope_style TEXT NOT NULL DEFAULT 'wax-seal',
  schedule_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  locale TEXT NOT NULL DEFAULT 'EN',
  secondary_locale TEXT,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  white_label BOOLEAN NOT NULL DEFAULT FALSE,
  concierge_requested BOOLEAN NOT NULL DEFAULT FALSE,
  extras_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_invitations_owner ON ei_invitations (owner_user_id);

CREATE TABLE IF NOT EXISTS ei_rsvps (
  id TEXT PRIMARY KEY,
  invite_slug TEXT NOT NULL,
  guest_name TEXT NOT NULL,
  guest_email TEXT,
  attending BOOLEAN NOT NULL,
  party_size INTEGER NOT NULL DEFAULT 1 CHECK (party_size BETWEEN 1 AND 12),
  dietary_note TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_rsvps_slug ON ei_rsvps (invite_slug);

CREATE TABLE IF NOT EXISTS ei_orders (
  order_id TEXT PRIMARY KEY,
  user_id TEXT,
  canonical_email TEXT,
  customer_email TEXT,
  tier TEXT NOT NULL CHECK (tier IN ('essential', 'signature', 'royal')),
  order_kind TEXT NOT NULL DEFAULT 'pass',
  addons_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  template_slug TEXT,
  invitation_id TEXT,
  stripe_payment_intent_id TEXT,
  invoice_url TEXT,
  upgraded_from_order_id TEXT,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'eur',
  status TEXT NOT NULL DEFAULT 'paid' CHECK (status IN ('paid', 'refunded', 'upgraded')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_orders_email ON ei_orders (canonical_email);
CREATE INDEX IF NOT EXISTS idx_ei_orders_user ON ei_orders (user_id);
CREATE INDEX IF NOT EXISTS idx_ei_orders_invitation ON ei_orders (invitation_id);
CREATE INDEX IF NOT EXISTS idx_ei_orders_pi ON ei_orders (stripe_payment_intent_id);

CREATE TABLE IF NOT EXISTS ei_auth_tokens (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES ei_users(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL CHECK (purpose IN ('verify_email', 'reset_password')),
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_auth_tokens_user ON ei_auth_tokens (user_id, purpose);

CREATE TABLE IF NOT EXISTS ei_photos (
  id TEXT PRIMARY KEY,
  invite_slug TEXT NOT NULL,
  guest_name TEXT NOT NULL,
  caption TEXT,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  width INTEGER,
  height INTEGER,
  image_bytes BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_photos_slug_created ON ei_photos (invite_slug, created_at DESC);

CREATE TABLE IF NOT EXISTS ei_custom_requests (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  invitation_id TEXT,
  package_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  event_type TEXT NOT NULL DEFAULT '',
  event_date TEXT NOT NULL DEFAULT '',
  guest_count INTEGER,
  budget_eur INTEGER,
  desired_domain TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  locale TEXT NOT NULL DEFAULT 'EN',
  status TEXT NOT NULL DEFAULT 'new',
  stripe_order_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ei_custom_requests_status ON ei_custom_requests (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ei_custom_requests_user ON ei_custom_requests (user_id);
