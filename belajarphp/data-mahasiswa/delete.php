<?php
include 'config.php';

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if ($id == 0) {
    die('<div class="alert alert-danger mt-5">ID tidak valid!</div>');
}

// Get data untuk konfirmasi
$result = $conn->query("SELECT nama FROM mahasiswa WHERE id = $id");
if ($result->num_rows == 0) {
    die('<div class="alert alert-danger mt-5">Data mahasiswa tidak ditemukan!</div>');
}

$mahasiswa = $result->fetch_assoc();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    if (isset($_POST['confirm']) && $_POST['confirm'] == 'yes') {
        $query = "DELETE FROM mahasiswa WHERE id = $id";
        
        if ($conn->query($query)) {
            echo '<div class="container mt-5">
                    <div class="alert alert-success">
                        <i class="bi bi-check-circle"></i> Data mahasiswa berhasil dihapus!
                        <meta http-equiv="refresh" content="2;url=index.php">
                    </div>
                  </div>';
        } else {
            echo '<div class="alert alert-danger mt-5">Gagal menghapus data: ' . $conn->error . '</div>';
        }
    } else {
        header("Location: index.php");
        exit();
    }
} else {
    // Jika langsung akses dari GET, hapus langsung (untuk link delete di index)
    $query = "DELETE FROM mahasiswa WHERE id = $id";
    
    if ($conn->query($query)) {
        echo '<div class="container mt-5">
                <div class="alert alert-success">
                    <i class="bi bi-check-circle"></i> Data mahasiswa berhasil dihapus!
                    <meta http-equiv="refresh" content="1;url=index.php">
                </div>
              </div>';
    } else {
        echo '<div class="alert alert-danger mt-5">Gagal menghapus data: ' . $conn->error . '</div>';
    }
}
?>