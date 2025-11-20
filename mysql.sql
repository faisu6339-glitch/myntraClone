CREATE DATABASE myntra_clone;

USE myntra_clone;

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  phone VARCHAR(15),
  address TEXT,
  pincode VARCHAR(10),
  payment_method VARCHAR(50),
  payment_details TEXT,
  order_summary TEXT,
  total_amount DECIMAL(10,2),
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
