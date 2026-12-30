async function checkAdmin() {
    const { data } = await supabaseClient.auth.getSession();
    if (!data.session) {
        location.href = 'admin-login.html';
        return;
    }
    document.getElementById('adminEmailDisplay').textContent = data.session.user.email;
    loadAdmin();
}

async function loadAdmin() {
    const { data: regs } = await supabaseClient.from('registrations').select('*').order('created_at', { ascending: false });
    const { data: books } = await supabaseClient.from('bookings').select('*').order('created_at', { ascending: false });

    document.getElementById('regCount').textContent = regs.length;
    document.getElementById('bookCount').textContent = books.length;
    window._regs = regs;
    window._books = books;

    document.getElementById('regList').innerHTML = regs.length
        ? regs.map(r => `<div class="card">
            <strong>${r.full_names}</strong> - ${r.position}<br>
            📞 ${r.phone} | 📍 ${r.area} | ID: ${r.id_number}<br>
            Exp: ${r.experience}<br>
            <small>${new Date(r.created_at).toLocaleString()}</small><br>
            <button class="btn-view" onclick="openAdminModal('reg', ${r.id})">View Full Record →</button>
            <button class="btn" style="background:#eee;margin-top:.5rem;width:100%" onclick="delReg(${r.id})">Delete</button>
        </div>`).join('')
        : '<p>No registrations yet</p>';

    document.getElementById('bookList').innerHTML = books.length
        ? books.map(b => `<div class="card">
            <strong>${b.name}</strong> - ${b.service}<br>
            📞 ${b.phone} | 📍 ${b.area} | 📅 ${b.date_needed}<br>
            ${b.message}<br>
            <small>${new Date(b.created_at).toLocaleString()}</small><br>
            <button class="btn-view" onclick="openAdminModal('book', ${b.id})">View Full Record →</button>
            <a href="https://wa.me/${b.phone}" target="_blank" class="cta cta-green" style="display:block;text-align:center;margin-top:.5rem;padding:.6rem">WhatsApp Client</a>
            <button class="btn" style="background:#eee;margin-top:.5rem;width:100%" onclick="delBook(${b.id})">Delete</button>
        </div>`).join('')
        : '<p>No bookings yet</p>';
}

function openAdminModal(type, id) {
    const r = type === 'reg'
        ? window._regs.find(x => x.id === id)
        : window._books.find(x => x.id === id);
    if (!r) return;

    if (type === 'reg') {
        openModal(
            null,
            `Registration - ${r.full_names}`,
            `<p><strong>Name:</strong> ${r.full_names}</p>
             <p><strong>Phone:</strong> ${r.phone}</p>
             <p><strong>ID:</strong> ${r.id_number}</p>
             <p><strong>Area:</strong> ${r.area}</p>
             <p><strong>Position:</strong> ${r.position}</p>
             <p><strong>Experience:</strong> ${r.experience}</p>
             <p><strong>Date:</strong> ${new Date(r.created_at).toLocaleString()}</p>
             <p><strong>Signature:</strong></p>
             <img src="${r.signature}" style="border:1px solid #ccc;background:white">`,
            null
        );
    } else {
        openModal(
            null,
            `Booking - ${r.name}`,
            `<p><strong>Name:</strong> ${r.name}</p>
             <p><strong>Phone:</strong> ${r.phone}</p>
             <p><strong>Area:</strong> ${r.area}</p>
             <p><strong>Service:</strong> ${r.service}</p>
             <p><strong>Date:</strong> ${r.date_needed}</p>
             <p><strong>Message:</strong> ${r.message}</p>`,
            null
        );
    }
}

async function delReg(id) {
    if (confirm('Delete this registration?')) {
        await supabaseClient.from('registrations').delete().eq('id', id);
        loadAdmin();
    }
}

async function delBook(id) {
    if (confirm('Delete this booking?')) {
        await supabaseClient.from('bookings').delete().eq('id', id);
        loadAdmin();
    }
}

async function clearAllRegs() {
    if (confirm('Clear ALL registrations?')) {
        await supabaseClient.from('registrations').delete().neq('id', 0);
        loadAdmin();
    }
}

async function clearAllBooks() {
    if (confirm('Clear ALL bookings?')) {
        await supabaseClient.from('bookings').delete().neq('id', 0);
        loadAdmin();
    }
}

document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await supabaseClient.auth.signOut();
    location.href = 'admin-login.html';
});

if (document.getElementById('regList')) checkAdmin();