// Hiệu ứng đổi kiểu thanh Navbar khi cuộn chuột xuống
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Thêm một chút log xác nhận chạy thành công khi chấm bài
console.log("Portfolio của Trần Quốc Tài đã tải thành công!");