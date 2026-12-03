CREATE TABLE IF NOT EXISTS quotes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name        VARCHAR(100) NOT NULL,
  phone       VARCHAR(30)  NOT NULL,
  email       VARCHAR(150) NOT NULL DEFAULT '',
  location    VARCHAR(150) NOT NULL DEFAULT '',
  tests       TEXT[]       NOT NULL DEFAULT '{}',
  details     TEXT         NOT NULL DEFAULT ''
);
