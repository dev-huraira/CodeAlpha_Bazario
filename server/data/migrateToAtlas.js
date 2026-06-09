import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dns from 'dns';

// Override DNS servers to public DNS to resolve MongoDB Atlas SRV issues
dns.setServers(['8.8.8.8', '1.1.1.1']);

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Atlas URI from updated MONGO_URI in .env
const atlasUri = process.env.MONGO_URI;
const backupDir = path.join(__dirname, 'backup');

async function migrateData() {
  // Check if MONGO_URI has been updated from the local default
  if (!atlasUri || atlasUri.includes('127.0.0.1') || atlasUri.includes('localhost')) {
    console.error('\n❌ ERROR: MONGO_URI in server/.env is still set to a local database URL.');
    console.error('Please update it with your MongoDB Atlas connection string before running this script.\n');
    process.exit(1);
  }

  try {
    console.log(`Connecting to MongoDB Atlas...`);
    await mongoose.connect(atlasUri);
    console.log('💚 Connected to MongoDB Atlas successfully!');

    // Check if backup directory exists
    if (!fs.existsSync(backupDir)) {
      console.error(`\n❌ ERROR: Backup directory not found at ${backupDir}`);
      console.error('Please run the export script first: node data/exportLocalData.js\n');
      await mongoose.disconnect();
      process.exit(1);
    }

    const files = fs.readdirSync(backupDir).filter(file => file.endsWith('.json'));

    if (files.length === 0) {
      console.log('⚠️ No JSON backup files found to migrate.');
      await mongoose.disconnect();
      return;
    }

    console.log(`📂 Found ${files.length} collection backup(s). Starting migration...\n`);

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

    const db = mongoose.connection.db;

    for (const file of files) {
      const colName = path.basename(file, '.json');
      const filePath = path.join(backupDir, file);

      console.log(`📥 Reading backup for collection: "${colName}"...`);
      const rawData = fs.readFileSync(filePath, 'utf8');
      
      // Parse with EJSON to restore ObjectIds and Dates
      const docs = EJSON.parse(rawData);
      console.log(`   Found ${docs.length} documents for "${colName}".`);

      if (docs.length > 0) {
        console.log(`   Clearing target collection "${colName}" on MongoDB Atlas...`);
        const col = db.collection(colName);
        await col.deleteMany({});

        console.log(`   Inserting ${docs.length} documents into Atlas collection "${colName}"...`);
        const result = await col.insertMany(docs);
        console.log(`   Successfully migrated ${result.insertedCount} documents for "${colName}".\n`);
      } else {
        console.log(`   Collection "${colName}" is empty, skipping insertion.\n`);
      }
    }

    console.log('✅ Data migration to MongoDB Atlas completed successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas.');
  }
}

migrateData();
