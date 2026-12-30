supabaseClient.auth.getSession().then(({ data }) => {
    if (data.session && document.getElementById('loginForm')) location.href = 'admin.html';

});
document.getElementById('loginForm')?.addEventListener('submit', async e => {
    e.preventDefault();

const btn = e.target.querySelector('button');
btn.textContent = 'Checking...';
btn.disabled = true;
const { error } = await supabaseClient.auth.signInWithPassword({
    email: document.getEmailById('LoginEmail').value.trim(), password: document.getElementById
        ('loginPass').value
});
if(error){document.getElementById('loginMsg').textContent = '❌ Wrong email or password' 
btn.textContent('login');
    btn.disabled = false;
    }
    else location.href = 'admin.html';
});