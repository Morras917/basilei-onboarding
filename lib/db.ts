import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "onboarding.db");

let _db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!_db) {
    _db = new Database(DB_PATH);
    _db.pragma("journal_mode = WAL");
    _db.exec(`
      CREATE TABLE IF NOT EXISTS submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        business_name TEXT NOT NULL,
        vat_number TEXT,
        registration_no TEXT,
        contact_name TEXT NOT NULL,
        phone TEXT,
        email TEXT,
        delivery_address TEXT,
        recipient_name TEXT,
        recipient_phone TEXT,
        recipient_email TEXT,
        notes TEXT,
        signature TEXT,
        sign_date TEXT,
        created_at TEXT DEFAULT (datetime('now'))
      )
    `);
  }
  return _db;
}

export interface Submission {
  id?: number;
  business_name: string;
  vat_number: string;
  registration_no: string;
  contact_name: string;
  phone: string;
  email: string;
  delivery_address: string;
  recipient_name: string;
  recipient_phone: string;
  recipient_email: string;
  notes: string;
  signature: string;
  sign_date: string;
  created_at?: string;
}

export function insertSubmission(data: Omit<Submission, "id" | "created_at">): Submission {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO submissions (
      business_name, vat_number, registration_no,
      contact_name, phone, email,
      delivery_address,
      recipient_name, recipient_phone, recipient_email,
      notes, signature, sign_date
    ) VALUES (
      @business_name, @vat_number, @registration_no,
      @contact_name, @phone, @email,
      @delivery_address,
      @recipient_name, @recipient_phone, @recipient_email,
      @notes, @signature, @sign_date
    )
  `);
  const result = stmt.run(data);
  return { ...data, id: result.lastInsertRowid as number };
}

export function getAllSubmissions(): Submission[] {
  const db = getDb();
  return db.prepare("SELECT * FROM submissions ORDER BY id DESC").all() as Submission[];
}
