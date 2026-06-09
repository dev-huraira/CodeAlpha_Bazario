import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use the local MONGO_URI from .env, or default to bazario
const localUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bazario';
const backupDir = path.join(__dirname, 'backup');

async function exportData() {
  try {
    console.log(`Connecting to local MongoDB: ${localUri}`);
    await mongoose.connect(localUri);
    console.log('💚 Connected to local MongoDB successfully!');

    // Create backup directory if it doesn't exist
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
      console.log(`Created backup directory: ${backupDir}`);
    }

    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();

    if (collections.length === 0) {
      console.log('⚠️ No collections found in the database.');
      await mongoose.disconnect();
      return;
    }

    console.log(`📂 Found ${collections.length} collections. Starting export...`);

    let EJSON = mongoose.mongo?.EJSON;
    if (!EJSON) {
      EJSON = mongoose.mongo?.BSON?.EJSON;
    }
    if (!EJSON) {
      try {
        const mongodb = await import('mongodb');
        EJSON = mongodb.EJSON;
      } catch (e) {}
    }
    if (!EJSON) {
      try {
        const bson = await import('bson');
        EJSON = bson.EJSON;
      } catch (e) {}
    }

    if (!EJSON) {
      throw new Error('MongoDB EJSON serializer not found. Please ensure mongoose, mongodb, or bson is installed.');
    }

    for (const col of collections) {
      const name = col.name;
      // Skip system collections
      if (name.startsWith('system.')) {
        continue;
      }

      console.log(`📤 Exporting collection: "${name}"...`);
      const docs = await db.collection(name).find({}).toArray();
      console.log(`   Found ${docs.length} documents in "${name}".`);

      // Use Extended JSON to preserve ObjectIds, Dates, etc.
      const serialized = EJSON.stringify(docs, null, 2);
      const filePath = path.join(backupDir, `${name}.json`);
      fs.writeFileSync(filePath, serialized, 'utf8');
      console.log(`   Saved "${name}" data to: ${filePath}`);
    }

    console.log('\n✅ All local database collections exported successfully!');
  } catch (error) {
    console.error('❌ Export failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB.');
  }
}

exportData();
