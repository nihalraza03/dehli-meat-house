-- Dehli Meat House: database script
-- Run this ONCE (XAMPP: phpMyAdmin > Import. Online: TiDB Cloud SQL Editor).

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS foodhub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE foodhub;

-- 1) The menu
CREATE TABLE dishes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  urdu_name VARCHAR(100) NOT NULL DEFAULT '',
  category VARCHAR(50) NOT NULL,
  description VARCHAR(255) NOT NULL DEFAULT '',
  price INT NOT NULL,
  image VARCHAR(255) NOT NULL DEFAULT '/dishes/default.svg',
  is_available TINYINT NOT NULL DEFAULT 1
);

-- 2) One row per order. MySQL generates the id, and that id is the "Order #N".
-- (MySQL skips the T! comment. TiDB reads it, so online order numbers go 1, 2, 3...)
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  total INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) /*T![auto_id_cache] AUTO_ID_CACHE 1 */;

-- 3) One row per dish inside an order.
-- Name and price are copied here so old orders stay correct if the menu changes.
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  dish_id INT,
  dish_name VARCHAR(100) NOT NULL,
  price INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (dish_id) REFERENCES dishes(id) ON DELETE SET NULL
);

INSERT INTO dishes (name, urdu_name, category, description, price, image, is_available) VALUES
('Beef Nihari', 'بیف نہاری', 'Nihari', 'Boneless shank in thick, spiced gravy with ginger and lemon.', 550, '/dishes/beef-nihari.svg', 1),
('Nalli Nihari', 'نلی نہاری', 'Nihari', 'Beef nihari with a full marrow bone on top.', 850, '/dishes/nalli-nihari.svg', 1),
('Maghaz Nihari', 'مغز نہاری', 'Nihari', 'Beef nihari finished with fried maghaz.', 780, '/dishes/maghaz-nihari.svg', 0),
('Bakra Paya', 'بکرا پایا', 'Paya', 'Goat trotters in a light, sticky shorba.', 650, '/dishes/bakra-paya.svg', 1),
('Bong Paya', 'بونگ پایا', 'Paya', 'Beef trotters with soft shank meat.', 720, '/dishes/bong-paya.svg', 1),
('Beef Qorma', 'بیف قورمہ', 'Qorma', 'Fried onion and yoghurt masala with whole almonds.', 620, '/dishes/beef-qorma.svg', 1),
('Chicken Qorma', 'چکن قورمہ', 'Qorma', 'Shaadi-style qorma with kewra. Two pieces.', 520, '/dishes/chicken-qorma.svg', 1),
('Khamiri Roti', 'خمیری روٹی', 'Tandoor', 'Two soft rotis, straight from the tandoor.', 80, '/dishes/khamiri-roti.svg', 1),
('Til Naan', 'تل نان', 'Tandoor', 'Naan with sesame and a brush of butter.', 90, '/dishes/til-naan.svg', 1),
('Kheer', 'کھیر', 'Meetha', 'Rice pudding set in a clay bowl, with pistachio.', 200, '/dishes/kheer.svg', 1),
('Meethi Lassi', 'میٹھی لسی', 'Drinks', 'Sweet yoghurt lassi with a layer of malai.', 220, '/dishes/meethi-lassi.svg', 1),
('Doodh Patti', 'دودھ پتی', 'Drinks', 'Tea cooked in milk, with elaichi.', 120, '/dishes/doodh-patti.svg', 1);
