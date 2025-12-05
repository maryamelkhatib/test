// test-db.js
const db = require('./connectors/db');

async function testConnection() {
  try {
    // Test basic connection
    const result = await db.raw('SELECT NOW()');
    console.log('Database connected successfully!');
    console.log('Current time from DB:', result.rows[0].now);
    
    // Test if FoodTruck schema exists
    const schemas = await db.raw(`
      SELECT schema_name 
      FROM information_schema.schemata 
      WHERE schema_name = 'FoodTruck'
    `);
    
    if (schemas.rows.length > 0) {
      console.log('FoodTruck schema exists!');
    } else {
      console.log('FoodTruck schema not found. Did you run the SQL script?');
    }
    
    // Test if tables exist
    const tables = await db.raw(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'FoodTruck'
    `);
    
    console.log('Found', tables.rows.length, 'tables in FoodTruck schema');
    console.log('Tables:', tables.rows.map(t => t.table_name).join(', '));
    
    process.exit(0);
  } catch (error) {
    console.error('Database connection failed:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
}

testConnection();