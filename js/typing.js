/**
 * Hero 타이핑 효과 (보너스)
 * 문장을 한 글자씩 쓰고 지우기를 반복한다.
 */
{
  const phrases = ['Frontend Developer', 'HTML · CSS · JavaScript', 'Learning React next 🚀'];
  const TYPE_SPEED = 90;
  const DELETE_SPEED = 45;
  const HOLD_TIME = 1500;

  const target = document.querySelector('#typing-text');
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];
    charIndex += isDeleting ? -1 : 1;
    target.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = HOLD_TIME;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(tick, delay);
  };

  tick();
}
