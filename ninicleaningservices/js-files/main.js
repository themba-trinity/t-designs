document.getElementById('menu')?.addEventListener('click', () => {
    document.getElementById('nav')?.classList.toggle('open')
});
const cur = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === cur) {
        document.querySelectorAll('.nav a').forEach(X => X.classList.remove('active'));
        a.classList.add('active');
    }
});