const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the SQLite database.');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS houses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    gender TEXT NOT NULL,
    address TEXT NOT NULL,
    landmark TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    house_id INTEGER,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    FOREIGN KEY (house_id) REFERENCES houses (id)
  )`);
});

app.post('/api/register', (req, res) => {
  const { houseData, familyMembers } = req.body;

  const houseSql = `INSERT INTO houses (name, mobile, gender, address, landmark) VALUES (?, ?, ?, ?, ?)`;
  const houseValues = [houseData.name, houseData.mobile, houseData.gender, houseData.address, houseData.landmark];

  db.run(houseSql, houseValues, function(err) {
    if (err) {
      return console.error(err.message);
    }
    const houseId = this.lastID;
    const memberSql = `INSERT INTO members (house_id, name, type) VALUES (?, ?, ?)`;
    familyMembers.forEach(member => {
      const memberValues = [houseId, member.name, member.type];
      db.run(memberSql, memberValues, function(err) {
        if (err) {
          return console.error(err.message);
        }
      });
    });
    res.status(201).json({ message: 'Registration successful' });
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
