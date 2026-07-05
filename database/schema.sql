CREATE DATABASE IF NOT EXISTS gym_management;
USE gym_management;

CREATE TABLE IF NOT EXISTS trainers (
  trainer_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  middle_name VARCHAR(50),
  last_name VARCHAR(50) NOT NULL,
  phone_no VARCHAR(15) NOT NULL,
  specialization VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS members (
  member_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  middle_name VARCHAR(50),
  last_name VARCHAR(50) NOT NULL,
  phone_no VARCHAR(15) NOT NULL,
  street VARCHAR(100) NOT NULL,
  city VARCHAR(50) NOT NULL,
  pin_code VARCHAR(10) NOT NULL,
  trainer_id INT,
  CONSTRAINT fk_members_trainer
    FOREIGN KEY (trainer_id) REFERENCES trainers(trainer_id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS memberships (
  membership_id INT AUTO_INCREMENT PRIMARY KEY,
  plan_date DATE NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  member_id INT NOT NULL,
  CONSTRAINT fk_memberships_member
    FOREIGN KEY (member_id) REFERENCES members(member_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  amount DECIMAL(10, 2) NOT NULL,
  pay_date DATE NOT NULL,
  pay_method VARCHAR(50) NOT NULL,
  member_id INT NOT NULL,
  CONSTRAINT fk_payments_member
    FOREIGN KEY (member_id) REFERENCES members(member_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);
