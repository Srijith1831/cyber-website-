document.addEventListener('DOMContentLoaded', () => {
    // Current Page Active Link Highlight
    const currentPage = window.location.pathname.split("/").pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdownItems = document.querySelectorAll('.dropdown-item');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    dropdownItems.forEach(item => {
        if (item.getAttribute('href') === currentPage) {
            item.classList.add('active');
            // Also highlight parent dropdown
            const parentDropdown = item.closest('.dropdown').querySelector('.nav-link');
            if (parentDropdown) parentDropdown.classList.add('active');
        }
    });

    // Console "Easter Egg" for Cyber feeling
    console.log("%c SYSTEM SECURE ", "background: #00ff41; color: #000; font-size: 16px; font-weight: bold; padding: 4px;");
    console.log("%c CYBER SECURITY DEPARTMENT LOADED ", "background: #050a14; color: #00f3ff; border: 1px solid #00f3ff; font-size: 12px; padding: 4px;");
});
