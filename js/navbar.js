document.addEventListener('DOMContentLoaded', () => {
  const menuContainer = document.querySelector('.casha_navbar_hamburger_menu');
  const openBtn = document.querySelector('.casha_navbar_hamburger');
  const closeBtn = document.querySelector('.casha_menu_close_overlay');

  if (!menuContainer || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', () => {
    menuContainer.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
  });

  closeBtn.addEventListener('click', () => {
    menuContainer.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
  });

  menuContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuContainer.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
    });
  });
});