const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mainNav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

const answers = document.querySelectorAll('#answers button');
const feedback = document.getElementById('quizFeedback');
answers.forEach(button => {
  button.addEventListener('click', () => {
    answers.forEach(item => item.classList.remove('selected-correct', 'selected-wrong'));
    if (button.dataset.answer === '12') {
      button.classList.add('selected-correct');
      feedback.className = 'quiz-feedback good';
      feedback.textContent = 'Correct! 12 is the HCF. The factors of 24 include 1, 2, 3, 4, 6, 8, 12 and 24. The factors of 36 include 1, 2, 3, 4, 6, 9, 12 and 36. The greatest common factor is 12.';
    } else {
      button.classList.add('selected-wrong');
      feedback.className = 'quiz-feedback bad';
      feedback.textContent = 'Not quite. Try listing the factors of 24 and 36. The greatest factor that appears in both lists is 12.';
    }
  });
});
document.getElementById('resetQuiz').addEventListener('click', () => {
  answers.forEach(item => item.classList.remove('selected-correct', 'selected-wrong'));
  feedback.className = 'quiz-feedback';
  feedback.textContent = 'Choose an answer to see your feedback.';
});
