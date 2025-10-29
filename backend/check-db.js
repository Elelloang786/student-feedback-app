const db = require('./config/database');

console.log("📊 Checking database tables...");

// List all tables
db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
  if (err) {
    console.error("Error:", err);
    return;
  }
  console.log("✅ Tables in database:");
  tables.forEach(table => console.log("  -", table.name));
  
  // Show data in feedback table
  console.log("\n📝 Data in feedback table:");
  db.all("SELECT * FROM feedback", (err, rows) => {
    if (err) {
      console.error("Error:", err);
      return;
    }
    
    if (rows.length === 0) {
      console.log("  No data yet");
    } else {
      rows.forEach(row => {
        console.log(`  ID: ${row.id}, Student: ${row.studentName}, Course: ${row.courseCode}, Rating: ${row.rating}`);
        console.log(`  Comments: ${row.comments}`);
        console.log(`  Created: ${row.createdAt}\n`);
      });
    }
    
    process.exit(0);
  });
});
