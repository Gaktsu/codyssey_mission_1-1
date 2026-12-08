/**
 * 스크롤 애니메이션 (Intersection Observer)
 * .reveal 요소가 화면에 20% 이상 보이면 .visible 클래스를 붙인다.
 */
{
  const THRESHOLD = 0.2;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('visible');
        observer.unobserve(target); // 한 번 나타나면 관찰 종료
      });
    },
    { threshold: THRESHOLD }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}
