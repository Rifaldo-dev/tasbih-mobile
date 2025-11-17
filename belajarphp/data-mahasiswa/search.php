<?php
include 'config.php';
include 'pagination.php';

$search = isset($_GET['search']) ? mysqli_real_escape_string($conn, $_GET['search']) : '';
$current_page = isset($_GET['page']) ? (int)$_GET['page'] : 1;

if (empty($search)) {
    header("Location: index.php");
    exit();
}

$pagination_data = getPaginationData($conn, $current_page, $search);
$mahasiswa_data = $pagination_data['data'];
$total_pages = $pagination_data['total_pages'];
$total_records = $pagination_data['total_records'];
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hasil Pencarian - Data Mahasiswa</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css">
    <style>
        body {
            background-color: #f5f5f5;
            padding: 20px 0;
        }
        .container-main {
            max-width: 1000px;
            margin-top: 20px;
        }
        table tbody tr:hover {
            background-color: #f9f9f9;
        }
    </style>
</head>
<body>
    <div class="container container-main">
        <div class="card">
            <div class="card-header">
                <h1 class="mb-0">Hasil Pencarian: "<?php echo htmlspecialchars($search); ?>"</h1>
            </div>

            <div class="card-body">
                <div class="mb-3">
                    <a href="index.php" class="btn btn-secondary">Kembali</a>
                </div>

                <!-- Info Text -->
                <div style="color: #666; font-size: 14px; margin-bottom: 20px;">
                    Ditemukan <strong><?php echo $total_records; ?></strong> data mahasiswa
                </div>

                <!-- Table -->
                <?php if ($mahasiswa_data->num_rows > 0): ?>
                    <div class="table-responsive">
                        <table class="table table-hover table-striped">
                            <thead class="table-light">
                                <tr>
                                    <th style="width: 5%;">No</th>
                                    <th style="width: 10%;">NIM</th>
                                    <th style="width: 15%;">Nama</th>
                                    <th style="width: 20%;">Email</th>
                                    <th style="width: 12%;">No. Telp</th>
                                    <th style="width: 15%;">Jurusan</th>
                                    <th style="width: 8%;">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php
                                $no = (($current_page - 1) * ITEMS_PER_PAGE) + 1;
                                while ($row = $mahasiswa_data->fetch_assoc()): 
                                ?>
                                    <tr>
                                        <td><?php echo $no++; ?></td>
                                        <td><?php echo $row['nim']; ?></td>
                                        <td><?php echo htmlspecialchars($row['nama']); ?></td>
                                        <td><?php echo htmlspecialchars($row['email']); ?></td>
                                        <td><?php echo htmlspecialchars($row['no_telp']); ?></td>
                                        <td><?php echo htmlspecialchars($row['jurusan']); ?></td>
                                        <td>
                                            <a href="edit.php?id=<?php echo $row['id']; ?>" class="btn btn-sm btn-warning">Edit</a>
                                            <a href="delete.php?id=<?php echo $row['id']; ?>" class="btn btn-sm btn-danger" 
                                               onclick="return confirm('Yakin hapus data ini?');">Hapus</a>
                                        </td>
                                    </tr>
                                <?php endwhile; ?>
                            </tbody>
                        </table>
                    </div>

                    <!-- Pagination -->
                    <?php if ($total_pages > 1): ?>
                        <div class="row mt-4">
                            <div class="col-md-12 d-flex justify-content-center">
                                <?php 
                                $base_url = 'search.php?search=' . urlencode($search) . '&';
                                echo displayPaginationLinks($current_page, $total_pages, $base_url);
                                ?>
                            </div>
                        </div>
                    <?php endif; ?>
                <?php else: ?>
                    <div class="alert alert-info text-center mt-4">
                        <i class="bi bi-info-circle"></i> Tidak ada data mahasiswa yang sesuai dengan pencarian Anda.
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>