class QualificationForm {
  constructor() {
    this.currentQuestion = 1;
    this.totalQuestions = 10;
    this.score = 0;
    this.answers = {};
    this.init();
  }

  init() {
    this.bindEvents();
    this.updateProgress();
  }

  bindEvents() {
    document.querySelectorAll('.option-card').forEach(card => {
      card.addEventListener('click', () => this.selectOption(card));
    });

    document.getElementById('nextBtn').onclick = () => this.next();
    document.getElementById('prevBtn').onclick = () => this.prev();

    document.getElementById('qualificationForm').onsubmit = e => {
      e.preventDefault();
      this.finish();
    };
  }

  selectOption(card) {
    const container = card.closest('.question-container');
    container.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    const q = container.dataset.question;
    const score = parseInt(card.dataset.score);

    if (this.answers[q]) this.score -= this.answers[q];
    this.answers[q] = score;
    this.score += score;

    document.getElementById('nextBtn').disabled = false;
  }

  next() {
    if (!this.answers[this.currentQuestion] && this.currentQuestion < 10) return;

    this.toggle(false);
    this.currentQuestion++;
    this.toggle(true);
    this.updateProgress();
  }

  prev() {
    this.toggle(false);
    this.currentQuestion--;
    this.toggle(true);
    this.updateProgress();
  }

  toggle(show) {
    document
      .querySelector(`[data-question="${this.currentQuestion}"]`)
      .classList.toggle('active', show);
  }

  updateProgress() {
    document.getElementById('progressBar').style.width =
      (this.currentQuestion / this.totalQuestions) * 100 + '%';
  }

  finish() {
    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();

    document.getElementById('qualificationForm').style.display = 'none';

    const result = document.getElementById('resultArea');
    result.innerHTML = `
      <div class="result-box">
        <h2>Aplicação Aprovada</h2>
        <p>${nome}, seu perfil foi aprovado para o método N.E.R.V.O™.</p>
        <p>Escolha abaixo como deseja prosseguir.</p>
        <button id="openPayment">Prosseguir para Pagamento</button>
      </div>
    `;

    document.getElementById('openPayment').onclick = () => {
      document.getElementById('paymentSection').style.display = 'block';

      // 🔗 LINKS INFINITY PAY (VOCÊ VAI COLOCAR)
      document.getElementById('pixLink').href =
        'LINK_PIX_INFINITY_PAY_AQUI';

      document.getElementById('cardLink').href =
        'LINK_CARTAO_INFINITY_PAY_AQUI';

      document.getElementById('paymentSection')
        .scrollIntoView({ behavior: 'smooth' });
    };
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new QualificationForm();
});