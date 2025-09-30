CREATE DATABASE apptodo;
use apptodo;

CREATE TABLE IF NOT EXISTS tasks (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT 0,
  createdAt DATETIME NOT NULL
);

Select * from apptodo.tasks;