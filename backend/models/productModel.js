import db from "../config/db.js";

export const getAllProducts = (callback) => {
  db.query("SELECT * FROM products", (err, results) => {
    callback(err, results);
  });
};
