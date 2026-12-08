/**
 * 네비게이션 관련 인터랙션
 * - 햄버거 메뉴 토글
 */
{
  const hamburger = document.querySelector('#hamburger');
  const menu = document.querySelector('#nav-menu');

  // ---------- 햄버거 메뉴 ----------
  const setMenuOpen = (isOpen) => {
    menu.classList.toggle('active', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  };

  hamburger.addEventListener('click', () => {
    menu.classList.toggle('active');
    setMenuOpen(menu.classList.contains('active'));
  });
}
