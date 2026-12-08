/**
 * 네비게이션 관련 인터랙션
 * - 햄버거 메뉴 토글
 * - 부드러운 스크롤
 */
{
  const hamburger = document.querySelector('#hamburger');
  const menu = document.querySelector('#nav-menu');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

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

  // ---------- 부드러운 스크롤 ----------
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault(); // 기본 앵커 점프 막기
      target.scrollIntoView({ behavior: 'smooth' });
      history.pushState(null, '', targetId);
      setMenuOpen(false); // 모바일에서 메뉴 클릭 후 닫기
    });
  });
}
