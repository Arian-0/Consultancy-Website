// === Navbar Functionality ===

document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu Toggle
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  toggleBtn?.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !expanded);
    mobileMenu.classList.toggle('show');
  });

  // Dropdown Toggle
  document.querySelectorAll('.dropdown-toggle').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const menu = button.nextElementSibling;
      const isVisible = menu.style.display === 'block';

      // Close all other dropdowns
      document.querySelectorAll('.dropdown-menu').forEach(m => m.style.display = 'none');

      // Toggle this one
      menu.style.display = isVisible ? 'none' : 'block';
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.dropdown').forEach(drop => {
      if (!drop.contains(e.target)) {
        const menu = drop.querySelector('.dropdown-menu');
        if (menu) menu.style.display = 'none';
      }
    });
  });
});
