const toggleButton = document.getElementById('toggleTheme');

// Checa se existe um tema salvo no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.body.classList.add(savedTheme);
  toggleButton.textContent = savedTheme === 'light' ? '🌞' : '🌙';
}

// Alterna tema e salva no localStorage
toggleButton.addEventListener('click', () => {
  document.body.classList.toggle('light');
  
  if (document.body.classList.contains('light')) {
    toggleButton.textContent = '🌞';
    localStorage.setItem('theme', 'light');
  } else {
    toggleButton.textContent = '🌙';
    localStorage.setItem('theme', 'dark');
  }
});
