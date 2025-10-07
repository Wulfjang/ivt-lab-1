const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Проверяем, сохранён ли режим в localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️'; // если тёмная тема включена — показываем солнце
} else {
    themeToggle.textContent = '🌙'; // иначе — луна
}

// Обработчик переключения темы
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        }
    });
}