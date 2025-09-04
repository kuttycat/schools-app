import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",     // your MySQL host
  user: "root",          // your MySQL username
  password: "Magil",          // your MySQL password
  database: "schoolDB",  // the database you created
});
