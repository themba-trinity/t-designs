const canvas = document.getElementById('canvas');
let ctx, drawing = false;
if (canvas) {
    ctx = canvas.getContext('2d');
    function resize() { canvas.width = canvas.offsetWidth; canvas.height = 150; ctx.lineWidth = 2; ctx.lineCap = 'round'; }
    resize(); window.addEventListener('resize', resize);
    function pos(e) { const r = canvas.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return { x: t.clientX - r.left, y: t.clientY - r.top }; }
    canvas.addEventListener('mousedown', e => { drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
    canvas.addEventListener('mousemove', e => { if (!drawing) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
    window.addEventListener('mouseup', () => drawing = false);
    canvas.addEventListener('touchstart', e => { drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('touchmove', e => { if (!drawing) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('touchend', () => drawing = false);
    window.clearCanvas = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById('registerForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]'); btn.textContent = 'Sending...'; btn.disabled = true;
        const fd = Object.fromEntries(new FormData(e.target));
        const { error } = await supabaseClient.from('registrations').insert([{ full_names: fd.fullNames, phone: fd.phone, area: fd.area, id_number: fd.id, experience: fd.experience, position: fd.position, signature: canvas.toDataURL() }]);
        if (error) { alert(error.message); btn.textContent = 'Register'; btn.disabled = false; return; }
        const text = `🔔 NEW Nini REGISTRATION\nName: ${fd.fullNames}\nPhone: ${fd.phone}\nArea: ${fd.area}\nPosition: ${fd.position}\nExp: ${fd.experience}`;
        window.open(`https://wa.me/${AGENT_WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
        document.getElementById('msg').textContent = `✅ Thank you ${fd.fullNames}! Nini will call you.`;
        e.target.reset(); clearCanvas(); btn.textContent = 'Register'; btn.disabled = false;
    });
}