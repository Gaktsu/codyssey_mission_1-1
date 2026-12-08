/**
 * Contact 폼 유효성 검사
 * 흐름: input 이벤트 → 해당 필드의 유효성 상태 계산 → 에러 메시지 / 테두리 표시·숨김
 *       submit 이벤트 → preventDefault → 전체 검사 → 성공 시 메시지 표시 + 초기화
 */
{
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const form = document.querySelector('#contact-form');
  const successEl = document.querySelector('#form-success');

  // 필드별 검사 규칙: 값을 받아 에러 메시지(문제없으면 빈 문자열)를 돌려준다
  const validators = {
    name: (value) => (value ? '' : '이름을 입력해주세요.'),
    email: (value) => {
      if (!value) return '이메일을 입력해주세요.';
      if (!EMAIL_REGEX.test(value)) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
      return '';
    },
    message: (value) => {
      if (!value) return '메시지를 입력해주세요.';
      if (value.length < 10) return '메시지는 10자 이상 입력해주세요.';
      return '';
    },
  };

  const fields = Object.keys(validators).map((name) => ({
    name,
    input: form.querySelector(`#${name}`),
    errorEl: form.querySelector(`#${name}-error`),
  }));

  // 하나의 필드를 검사하고, 그 결과(상태)를 화면에 반영한다
  const validateField = ({ name, input, errorEl }) => {
    const error = validators[name](input.value.trim());
    errorEl.textContent = error;
    input.classList.toggle('invalid', Boolean(error));
    input.classList.toggle('valid', !error);
    input.setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
  };

  const resetField = ({ input, errorEl }) => {
    errorEl.textContent = '';
    input.classList.remove('invalid', 'valid');
    input.removeAttribute('aria-invalid');
  };

  // 입력할 때마다 실시간 검사
  fields.forEach((field) => {
    field.input.addEventListener('input', () => {
      successEl.textContent = '';
      validateField(field);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // 페이지 새로고침(기본 제출) 막기

    const results = fields.map(validateField); // 모든 필드를 검사해 에러를 한 번에 표시
    const isValid = results.every(Boolean);

    if (!isValid) {
      fields.find((_, i) => !results[i]).input.focus();
      return;
    }

    const { value: name } = form.querySelector('#name');
    successEl.textContent = `${name.trim()}님, 메시지가 성공적으로 전송되었습니다! 감사합니다.`;
    form.reset();
    fields.forEach(resetField);
  });
}
