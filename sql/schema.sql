-- Schema for Audit Finding Tracker

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(200) NOT NULL,
  role VARCHAR(20) NOT NULL
);

CREATE TABLE audit_findings (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  severity VARCHAR(20),
  status VARCHAR(20),
  attachment VARCHAR(255),
  created_date TIMESTAMP DEFAULT now()
);
