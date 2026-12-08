/**
 * Projects: GitHub API 연동
 * 흐름: 데이터 요청 → state.status 변경(loading/success/error) → render() → 화면 갱신
 */
{
  const GITHUB_USER = 'Gaktsu';
  const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;

  const statusEl = document.querySelector('#projects-status');
  const gridEl = document.querySelector('#projects-grid');

  // ---------- 상태 ----------
  const state = {
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
    repos: [],
    errorMessage: '',
  };

  const setState = (next) => {
    Object.assign(state, next);
    render();
  };

  // ---------- 유틸 ----------
  // API에서 받은 문자열을 innerHTML에 넣기 전에 이스케이프 (XSS 방지)
  const escapeHTML = (str = '') =>
    str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

  const formatDate = (iso) => new Date(iso).toLocaleDateString('ko-KR');

  // ---------- 템플릿 ----------
  const cardTemplate = ({ name, html_url, description, language, stargazers_count, forks_count, updated_at }) => `
    <article class="card">
      <h3 class="card__title">
        <a href="${html_url}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
      </h3>
      <p class="card__desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
      <div class="card__meta">
        <span class="card__lang">${escapeHTML(language ?? 'etc')}</span>
        <span>⭐ ${stargazers_count}</span>
        <span>🍴 ${forks_count}</span>
        <span>🕒 ${formatDate(updated_at)}</span>
      </div>
    </article>
  `;

  const loadingTemplate = () => `
    <div class="status">
      <div class="spinner" role="status" aria-label="로딩 중"></div>
      <p>로딩 중...</p>
    </div>
  `;

  const errorTemplate = (message) => `
    <div class="status status--error">
      <p>프로젝트를 불러올 수 없습니다.</p>
      <p>${escapeHTML(message)}</p>
      <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
    </div>
  `;

  const emptyTemplate = () => `
    <div class="status">
      <p>표시할 프로젝트가 없습니다.</p>
    </div>
  `;

  // ---------- 렌더링 ----------
  const render = () => {
    const { status, repos, errorMessage } = state;

    if (status === 'loading') {
      statusEl.innerHTML = loadingTemplate();
      gridEl.innerHTML = '';
      return;
    }

    if (status === 'error') {
      statusEl.innerHTML = errorTemplate(errorMessage);
      gridEl.innerHTML = '';
      return;
    }

    if (status === 'success') {
      if (repos.length === 0) {
        statusEl.innerHTML = emptyTemplate();
        gridEl.innerHTML = '';
        return;
      }
      statusEl.innerHTML = '';
      gridEl.innerHTML = repos.map(cardTemplate).join('');
    }
  };

  // ---------- 데이터 요청 ----------
  const fetchRepos = async () => {
    setState({ status: 'loading', errorMessage: '' });

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        const reason =
          response.status === 403
            ? 'GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요. (403)'
            : `서버 응답 오류가 발생했습니다. (${response.status})`;
        throw new Error(reason);
      }

      const data = await response.json();
      const repos = data.filter(({ fork }) => !fork); // 포크한 저장소는 제외
      setState({ status: 'success', repos });
    } catch (error) {
      const message = error instanceof TypeError ? '네트워크 연결을 확인해주세요.' : error.message;
      setState({ status: 'error', errorMessage: message });
    }
  };

  // ---------- 이벤트 ----------
  // 재시도 버튼은 render()로 새로 만들어지므로 부모 요소에 리스너를 건다 (이벤트 위임)
  statusEl.addEventListener('click', (event) => {
    if (event.target.closest('#retry-btn')) fetchRepos();
  });

  fetchRepos();
}
