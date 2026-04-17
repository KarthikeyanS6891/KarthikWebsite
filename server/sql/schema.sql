IF OBJECT_ID('dbo.ContactSubmissions', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.ContactSubmissions (
        Id              INT IDENTITY(1,1) PRIMARY KEY,
        FullName        NVARCHAR(120)  NOT NULL,
        Email           NVARCHAR(200)  NOT NULL,
        Phone           NVARCHAR(40)   NULL,
        Subject         NVARCHAR(200)  NULL,
        Message         NVARCHAR(MAX)  NOT NULL,
        SourceIp        NVARCHAR(64)   NULL,
        UserAgent       NVARCHAR(400)  NULL,
        CreatedAtUtc    DATETIME2(0)   NOT NULL CONSTRAINT DF_ContactSubmissions_CreatedAtUtc DEFAULT SYSUTCDATETIME()
    );

    CREATE INDEX IX_ContactSubmissions_CreatedAtUtc
        ON dbo.ContactSubmissions(CreatedAtUtc DESC);
END
GO
