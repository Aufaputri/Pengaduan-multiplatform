import mysql from "mysql2"

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "db_pengaduan"
})

db.connect((err) => {
  if (err) {
    console.log(err)
  } else {
    console.log("Database connected")
  }
})

export default db