-- Newsletter sign-ups from the footer form. Nobody here has confirmed their address yet
-- (no double opt-in), so this is a list of requests, not a mailing list (POPIA, see TODO.md).
CREATE TABLE newsletter_signups (
  email TEXT NOT NULL PRIMARY KEY COLLATE NOCASE,
  signed_up_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
) STRICT;
