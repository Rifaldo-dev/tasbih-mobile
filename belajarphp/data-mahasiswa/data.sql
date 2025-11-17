-- Database untuk Data Mahasiswa
CREATE DATABASE IF NOT EXISTS data_mahasiswa;
USE data_mahasiswa;

-- Tabel Mahasiswa
CREATE TABLE IF NOT EXISTS mahasiswa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nim VARCHAR(20) UNIQUE NOT NULL,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  no_telp VARCHAR(15) NOT NULL,
  alamat TEXT NOT NULL,
  jurusan VARCHAR(50) NOT NULL,
  angkatan INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Data Sample
INSERT INTO mahasiswa (nim, nama, email, no_telp, alamat, jurusan, angkatan) VALUES
('2021001', 'Ahmad Wijaya', 'ahmad@email.com', '08123456789', 'Jl. Merdeka No. 1', 'Teknik Informatika', 2021),
('2021002', 'Siti Nurhaliza', 'siti@email.com', '08234567890', 'Jl. Sudirman No. 2', 'Sistem Informasi', 2021),
('2021003', 'Budi Santoso', 'budi@email.com', '08345678901', 'Jl. Ahmad Yani No. 3', 'Teknik Informatika', 2021),
('2022001', 'Eka Putri', 'eka@email.com', '08456789012', 'Jl. Gatot Subroto No. 4', 'Sistem Informasi', 2022),
('2022002', 'Rinto Harahap', 'rinto@email.com', '08567890123', 'Jl. Diponegoro No. 5', 'Teknik Informatika', 2022);