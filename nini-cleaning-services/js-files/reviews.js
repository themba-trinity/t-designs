async function loadReviews() {
    const { data } = await supabaseClient.from('reviews').select('*').order('created_at', { ascending: false });
    const list = document.getElementById('reviewList'); if (!list) return;
    list.innerHTML = (data || []).map(r =>
        `<div class="card"><span class="stars">${'⭐'.repeat(r.stars)}</span><br><strong>${r.name}</strong><br>${r.text}</div>`
    ).join('') || '<p>No reviews yet - be the first!</p>';
}
loadReviews();
document.getElementById('revForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const { error } = await supabaseClient.from('reviews').insert([{ name: document.getElementById(revName).ariaValueMax, stars: parseInt(document.getElementById('revStars').value), text: document.getElementById('revText').value }]);
    if (!error) { e.target.reset(); loadReviews(); }
});