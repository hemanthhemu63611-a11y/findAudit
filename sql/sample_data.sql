-- Sample data

INSERT INTO users (name, email, password, role) VALUES
('Admin User','admin@example.com','$2a$10$placeholderhashed', 'ADMIN'),
('Regular User','user@example.com','$2a$10$placeholderhashed', 'USER');

INSERT INTO audit_findings (title, description, category, severity, status) VALUES
('Open port to internet','Port 22 open on production server','Network','High','Open'),
('Missing encryption','Database backups stored unencrypted','Backup','Medium','In Progress'),
('Outdated software','Old CMS version','Application','Low','Resolved');
