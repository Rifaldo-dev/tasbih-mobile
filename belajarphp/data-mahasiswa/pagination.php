<?php
// Fungsi Pagination

function getPaginationData($conn, $current_page, $search = '') {
    $items_per_page = ITEMS_PER_PAGE;
    
    if ($current_page < 1) {
        $current_page = 1;
    }
    
    $offset = ($current_page - 1) * $items_per_page;
    
    // Query total records
    if (!empty($search)) {
        $total_query = "SELECT COUNT(*) as total FROM mahasiswa 
                       WHERE nama LIKE '%$search%' OR nim LIKE '%$search%' OR email LIKE '%$search%'";
    } else {
        $total_query = "SELECT COUNT(*) as total FROM mahasiswa";
    }
    
    $total_result = $conn->query($total_query);
    $total_row = $total_result->fetch_assoc();
    $total_records = $total_row['total'];
    $total_pages = ceil($total_records / $items_per_page);
    
    // Query data
    if (!empty($search)) {
        $data_query = "SELECT * FROM mahasiswa 
                      WHERE nama LIKE '%$search%' OR nim LIKE '%$search%' OR email LIKE '%$search%'
                      ORDER BY id DESC LIMIT $items_per_page OFFSET $offset";
    } else {
        $data_query = "SELECT * FROM mahasiswa ORDER BY id DESC LIMIT $items_per_page OFFSET $offset";
    }
    
    $data_result = $conn->query($data_query);
    
    return array(
        'data' => $data_result,
        'current_page' => $current_page,
        'total_pages' => $total_pages,
        'total_records' => $total_records,
        'items_per_page' => $items_per_page
    );
}

function displayPaginationLinks($current_page, $total_pages, $base_url = '') {
    $pagination = '<nav aria-label="Page navigation"><ul class="pagination">';
    
    // Previous Button
    if ($current_page > 1) {
        $pagination .= '<li class="page-item"><a class="page-link" href="' . $base_url . '?page=1">First</a></li>';
        $pagination .= '<li class="page-item"><a class="page-link" href="' . $base_url . '?page=' . ($current_page - 1) . '">Previous</a></li>';
    }
    
    // Page Numbers
    $start = max(1, $current_page - 2);
    $end = min($total_pages, $current_page + 2);
    
    for ($i = $start; $i <= $end; $i++) {
        if ($i == $current_page) {
            $pagination .= '<li class="page-item active"><span class="page-link">' . $i . '</span></li>';
        } else {
            $pagination .= '<li class="page-item"><a class="page-link" href="' . $base_url . '?page=' . $i . '">' . $i . '</a></li>';
        }
    }
    
    // Next Button
    if ($current_page < $total_pages) {
        $pagination .= '<li class="page-item"><a class="page-link" href="' . $base_url . '?page=' . ($current_page + 1) . '">Next</a></li>';
        $pagination .= '<li class="page-item"><a class="page-link" href="' . $base_url . '?page=' . $total_pages . '">Last</a></li>';
    }
    
    $pagination .= '</ul></nav>';
    
    return $pagination;
}
?>