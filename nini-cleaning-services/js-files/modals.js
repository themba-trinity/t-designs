const modalData = {
    domestic: {
        title: "🏠 Domestic Worker",
        price: "From R3,500 / month",
        img: "https://picsum.photos/500/300?cleaning",
        body: `<p><strong>Does:</strong> Cleaning, mopping, dusting, washing, ironing, dishes, beds.</p>
      <p><strong>Days:</strong> Full-time Mon-Fri, Part-time 2-3 days, Stay-in / Stay-out</p>
      <p><strong>Rules:</strong><br>
      ✅ No phone / TikTok during work<br>
      ✅ No stealing<br>
      ✅ No friends at work<br>
      ✅ No photos of house / kids</p>
      <p><strong>Fee:</strong> 1 month salary, within 24hrs after you choose her.</p>
      <p><strong>Replacement:</strong> Free if she leaves in first 2 weeks.</p>`
    },
    nanny: {
        title: "👶 Nanny + Housekeeper",
        price: "From R4,000 / month",
        img: "https://picsum.photos/500/300?baby",
        body: `<p><strong>Does:</strong> Childcare + light cleaning. Bathing, feeding, homework, school run.</p>
      <p><strong>Safety:</strong> No shouting, no hitting, never leave kids alone.</p>
      <p><strong>Experience:</strong> Min 2 years, reference checked.</p>`
    },
    caregiver: {
        title: "❤️ Caregiver",
        price: "From R4,500 / month",
        img: "https://picsum.photos/500/300?care",
        body: `<p><strong>Does:</strong> Elderly / frail care, medication reminders, bathing, companionship.</p>
      <p><strong>Shifts:</strong> Day, Night, Live-in available.</p>
      <p><strong>Qualities:</strong> Patient, gentle, trustworthy.</p>`
    },
    deepclean: {
        title: "✨ Once-off Deep Cleaning",
        price: "R450 / person / day",
        img: "https://picsum.photos/500/300?house",
        body: `<p><strong>Perfect for:</strong> Move in / out, Spring clean, After party, After building.</p>
      <p><strong>Team:</strong> 2-4 cleaners, we bring chemicals.</p>
      <p><strong>Includes:</strong> Walls, windows, oven, fridge, carpets, bathrooms.</p>
      <p><strong>Booking Fee:</strong> R200 to secure date.</p>`
    }
};

function openModal(key, customTitle, customBody, customImg) {
    const overlay = document.getElementById('modalOverlay');
    const box = document.getElementById('modalBox');
    let data = modalData[key];
    if (customTitle) data = { title: customTitle, body: customBody, img: customImg, price: '' };
    if (!data) return;

    box.innerHTML = `<button class="modal-close" onclick="closeModal()">✕</button>
    <h2>${data.title}</h2>
    ${data.price ? `<span class="price-tag">${data.price}</span>` : ''}
    ${data.img ? `<img src="${data.img}" alt="">` : ''}
    <div>${data.body}</div>
    <a href="book.html" class="cta" style="display:block;text-align:center;margin-top:1rem">Book This Service</a>
    <a href="https://wa.me/27846587782" class="cta cta-green" style="display:block;text-align:center;margin-top:.5rem">WhatsApp Mama Nady</a>`;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target.id === 'modalOverlay') closeModal();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

function openPhotoModal(src, caption) {
    openModal(null, caption || 'Photo', `<p>${caption || ''}</p>`, src);
}