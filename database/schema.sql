CREATE DATABASE IF NOT EXISTS om_store;
USE om_store;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  total_amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, description, price, image_url) VALUES
('Espresso', 'Strong and rich black coffee made by forcing steam through ground coffee beans.', 120.00, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93'),
('Cappuccino', 'Espresso mixed with steamed milk and topped with frothy milk foam.', 150.00, 'https://images.unsplash.com/photo-1511920170033-f8396924c348'),
('Latte', 'Smooth blend of espresso and steamed milk with a light foam layer.', 140.00, 'https://images.unsplash.com/photo-1541167760496-1628856ab772'),
('Mocha', 'Delicious combination of coffee, milk, and chocolate syrup.', 160.00, 'https://images.unsplash.com/photo-1511920170033-f8396924c348');
