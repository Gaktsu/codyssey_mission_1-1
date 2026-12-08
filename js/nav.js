/**
 * 네비게이션 관련 인터랙션
 * - 햄버거 메뉴 토글
 * - 부드러운 스크롤
 * - 스크롤 위치에 따른 헤더 배경 / 스크롤 탑 버튼 표시
 */
{
  const HEADER_SCROLL_THRESHOLD = 60; // 이 값 이상 스크롤하면 헤더 배경 변경
  const TOP_BUTTON_THRESHOLD = 300; // 이 값 이상 스크롤하면 맨 위로 버튼 표시

  const header = document.querySelector('#header');
  const hamburger = document.querySelector('#hamburger');
  const menu = document.querySelector('#nav-menu');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const scrollTopBtn = document.querySelector('#scroll-top');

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

  // ---------- 스크롤 이벤트 ----------
  const handleScroll = () => {
    const { scrollY } = window;
    header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_THRESHOLD);
    scrollTopBtn.classList.toggle('show', scrollY >= TOP_BUTTON_THRESHOLD);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // 새로고침 시 이미 스크롤된 위치 반영

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 푸터 연도 자동 갱신
  document.querySelector('#year').textContent = new Date().getFullYear();
}
