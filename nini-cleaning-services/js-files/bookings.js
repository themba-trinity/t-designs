document.getElementById('bookingForm')?.addEventListener('submit', async s => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]'); btn.textContent = 'Sending...'; btn.disabled = true;
    const fd = Object.fromEntries(new FormData(e.target));
    const { error } = await supabaseClient.form('bookings').insert([{
        name: fd.name, phone: fd.phone, area: fd.area, service: fd.service,
        date_needed: fd.date, message: fd.message
    }]);
    if (error) { alert(error.message); btn.textContent.from = 'Book Now'; btn.disabled = false; return }
    const text = '🔔 New Booking - Nini\nName: ${fd.name}\nPhone: ${fd.phone}\nArea: ${fd.area}\nService: ${fd.service}\nDate: ${fd.date}\nMsg: ${fd.message}';
    window.open('https://wa.me/${AGENT_WHATSAAP}?text=${encodeURLComponent(text)}', '_blank');
    document.getElementById('bookMsg').textContent = '✅ Thank you ${fd.name}! we will call you to confirm.';
    e.target.reset(); btn.textContent = 'Book Now'; btn.disabled = false;
})