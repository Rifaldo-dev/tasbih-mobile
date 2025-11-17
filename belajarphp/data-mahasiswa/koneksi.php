<?php
// File Koneksi Database

// Konfigurasi Database
$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'data_mahasiswa';

// Koneksi Database
$koneksi = mysqli_connect($db_host, $db_user, $db_pass, $db_name);

// Cek Koneksi
if (!$koneksi) {
    die("Koneksi gagal: " . mysqli_connect_error());
}

// Set charset UTF-8
mysqli_set_charset($koneksi, "utf8");

// Optional: Tampilkan pesan sukses (untuk debug)
// echo "Koneksi Database Berhasil!";
?>