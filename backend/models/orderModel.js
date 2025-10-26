import db from "../config/db.js";

export const createOrder = (order, items, callback) => {
  db.beginTransaction(err => {
    if (err) return callback(err);

    const { customer_name, email, total_amount } = order;
    db.query(
      "INSERT INTO orders (customer_name, email, total_amount) VALUES (?, ?, ?)",
      [customer_name, email, total_amount],
      (err, result) => {
        if (err) return db.rollback(() => callback(err));

        const orderId = result.insertId;
        const values = items.map(i => [orderId, i.product_id, i.quantity]);
        db.query(
          "INSERT INTO order_items (order_id, product_id, quantity) VALUES ?",
          [values],
          (err) => {
            if (err) return db.rollback(() => callback(err));
            db.commit(err => {
              if (err) return db.rollback(() => callback(err));
              callback(null, { orderId });
            });
          }
        );
      }
    );
  });
};
