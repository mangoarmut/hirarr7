-- D1 Database Schema for Hira İletişim

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    price REAL,
    currency TEXT DEFAULT 'TRY',
    condition TEXT,
    brand TEXT,
    availability TEXT DEFAULT 'in_stock',
    images TEXT,
    specs TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Posts Table
CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    excerpt TEXT,
    content TEXT,
    cover_image TEXT,
    images TEXT,
    type TEXT,
    status TEXT,
    published_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    reviewer_name TEXT,
    reviewer_photo_url TEXT,
    star_rating INTEGER,
    comment TEXT,
    review_reply TEXT,
    created_time DATETIME
);

-- Settings Table (Genel ayarlar)
CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
