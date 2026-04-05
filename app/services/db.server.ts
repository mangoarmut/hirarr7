import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { products, posts, reviews } from '../data/seed';

const dbPath = path.join(process.cwd(), 'data', 'sqlite.db');
const dir = path.dirname(dbPath);

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// Initialize SQLite database (Simulating Cloudflare D1)
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

// Apply schema if tables don't exist
const schemaPath = path.join(process.cwd(), 'app', 'schema.sql');
if (fs.existsSync(schemaPath)) {
  const schema = fs.readFileSync(schemaPath, 'utf8');
  db.exec(schema);
}

// Seed initial posts if posts table is empty
const postCount = db.prepare("SELECT COUNT(*) as count FROM posts").get() as { count: number };
if (postCount.count === 0) {
  const insertPost = db.prepare(`
    INSERT INTO posts (id, title, slug, excerpt, content, cover_image, images, type, status, published_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertManyPosts = db.transaction((postsToInsert) => {
    for (const post of postsToInsert) {
      insertPost.run(
        post.id, 
        post.title, 
        post.slug, 
        post.excerpt, 
        post.content, 
        post.cover_image, 
        JSON.stringify(post.images), 
        post.type, 
        post.status, 
        post.published_at
      );
    }
  });

  insertManyPosts(posts);
}

// Seed initial products if products table is empty
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (productCount.count === 0) {
  const insertProduct = db.prepare(`
    INSERT INTO products (id, title, slug, description, price, condition, brand, images, specs)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertManyProducts = db.transaction((productsToInsert) => {
    for (const p of productsToInsert) {
      insertProduct.run(
        p.id, 
        p.name, 
        p.slug, 
        p.description, 
        p.price, 
        p.condition, 
        p.brand, 
        JSON.stringify(p.images), 
        JSON.stringify(p.specs)
      );
    }
  });

  insertManyProducts(products);
}

// Seed initial reviews if reviews table is empty
const reviewCount = db.prepare("SELECT COUNT(*) as count FROM reviews").get() as { count: number };
if (reviewCount.count === 0) {
  const insertReview = db.prepare(`
    INSERT INTO reviews (id, reviewer_name, reviewer_photo_url, star_rating, comment, review_reply, created_time)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertManyReviews = db.transaction((reviewsToInsert) => {
    for (const r of reviewsToInsert) {
      insertReview.run(
        r.id, 
        r.reviewer_name, 
        r.reviewer_photo_url, 
        r.star_rating, 
        r.comment, 
        r.review_reply, 
        r.created_time
      );
    }
  });

  insertManyReviews(reviews);
}

export { db };
