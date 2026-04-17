CREATE TABLE IF NOT EXISTS contact_submissions (
    id              SERIAL PRIMARY KEY,
    full_name       VARCHAR(120)  NOT NULL,
    email           VARCHAR(200)  NOT NULL,
    phone           VARCHAR(40),
    subject         VARCHAR(200),
    message         TEXT          NOT NULL,
    source_ip       VARCHAR(64),
    user_agent      VARCHAR(400),
    created_at_utc  TIMESTAMPTZ   NOT NULL DEFAULT (now() AT TIME ZONE 'utc')
);

CREATE INDEX IF NOT EXISTS ix_contact_submissions_created_at
    ON contact_submissions(created_at_utc DESC);
