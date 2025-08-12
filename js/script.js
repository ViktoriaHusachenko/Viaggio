
document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.getElementById('start-survey');
  const surveyForm = document.getElementById('survey-form');
  const submitBtn = document.getElementById('submit-survey');
  const moreInfo = document.getElementById('more-info');

  const modal = document.getElementById('offer-modal');
  const modalClose = document.getElementById('modal-close');

  startBtn && startBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.survey-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  moreInfo && moreInfo.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.offer-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  surveyForm && surveyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q1 = surveyForm.querySelector('input[name="q1"]:checked');
    const q2 = surveyForm.querySelector('input[name="q2"]:checked');
    const q3 = surveyForm.querySelector('input[name="q3"]:checked');

    if (!q1 || !q2 || !q3) {
      alert('Per favore, rispondi a tutte le domande prima di inviare.');
      return;
    }

    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
  });

  modalClose && modalClose.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      modal.classList.remove('show');
    }
  });
});


