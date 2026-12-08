/**
 * 다크 모드
 * 흐름: 토글 클릭(이벤트) → theme 상태 변경 → render() → <html data-theme> 갱신 → CSS 변수 교체
 */
{
  const STORAGE_KEY = 'theme';
  const root = document.documentElement;
  const toggleBtn = document.querySelector('#theme-toggle');
  const icon = toggleBtn.querySelector('.theme-toggle__icon');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  // 초기 상태: 저장된 값 → 없으면 시스템 설정(prefers-color-scheme)
  let theme = localStorage.getItem(STORAGE_KEY) ?? (systemDark.matches ? 'dark' : 'light');

  const render = () => {
    root.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    icon.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  };

  const setTheme = (next, { save = true } = {}) => {
    theme = next;
    if (save) localStorage.setItem(STORAGE_KEY, theme);
    render();
  };

  toggleBtn.addEventListener('click', () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  });

  // 사용자가 직접 고른 적이 없을 때만 시스템 설정 변경을 따라간다
  systemDark.addEventListener('change', (event) => {
    if (localStorage.getItem(STORAGE_KEY) === null) {
      setTheme(event.matches ? 'dark' : 'light', { save: false });
    }
  });

  render();
}
