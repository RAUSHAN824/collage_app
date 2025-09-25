// simple SQLite wrapper using better-sqlite3
const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, 'smart.db'));

// migrations: departments, students, faculty, rooms, classes, attendance, schedules, users (for auth)
const migrations = `
CREATE TABLE IF NOT EXISTS departments (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, role TEXT, username TEXT UNIQUE, passcode TEXT, display_name TEXT, dept_id INTEGER, meta TEXT);
CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY, usn TEXT UNIQUE, name TEXT, dept_id INTEGER, year INTEGER, meta TEXT);
CREATE TABLE IF NOT EXISTS faculty (id INTEGER PRIMARY KEY, fid TEXT UNIQUE, name TEXT, dept_id INTEGER, meta TEXT);
CREATE TABLE IF NOT EXISTS classes (id INTEGER PRIMARY KEY, code TEXT, name TEXT, dept_id INTEGER, duration INTEGER, preferred TEXT);
CREATE TABLE IF NOT EXISTS rooms (id INTEGER PRIMARY KEY, name TEXT, capacity INTEGER, type TEXT);
CREATE TABLE IF NOT EXISTS attendance (id INTEGER PRIMARY KEY, class_id INTEGER, date TEXT, student_usn TEXT, present INTEGER, faculty_id INTEGER, created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS schedules (id INTEGER PRIMARY KEY, data TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
`;

// run migrations
db.exec(migrations);

// seed minimal if empty
const count = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
if (count === 0) {
  // create sample department
  db.prepare('INSERT INTO departments (name) VALUES (?)').run('Computer Science');

  // sample admin (admin dept)
  db.prepare('INSERT INTO users (role,username,passcode,display_name,dept_id) VALUES (?,?,?,?,?)')
    .run('admin','admin','admin123','Admin Dept',1);

  // sample faculty
  db.prepare('INSERT INTO faculty (fid,name,dept_id,meta) VALUES (?,?,?,?)').run('F001','Dr. Rao',1,'{}');
  db.prepare('INSERT INTO users (role,username,passcode,display_name,dept_id) VALUES (?,?,?,?,?)').run('faculty','f001','fac123','Dr. Rao',1);

  // sample students and parent accounts
  db.prepare('INSERT INTO students (usn,name,dept_id,year) VALUES (?,?,?,?)').run('USN001','Raghav Jha',1,2);
  db.prepare('INSERT INTO users (role,username,passcode,display_name,dept_id,meta) VALUES (?,?,?,?,?,?)')
    .run('student','USN001','stud123','Raghav Jha',1,JSON.stringify({usn:'USN001'}));
  db.prepare('INSERT INTO users (role,username,passcode,display_name,dept_id,meta) VALUES (?,?,?,?,?,?)')
    .run('parent','USN001_parent','parent123','Raghav Parent',1,JSON.stringify({child_usn:'USN001'}));

  // sample class
  db.prepare('INSERT INTO classes (code,name,dept_id,duration,preferred) VALUES (?,?,?,?,?)')
    .run('CS101','Intro to CS',1,2,JSON.stringify([]));
}

module.exports = db;
