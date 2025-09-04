// Basic smooth scroll (so clicks feel nicer)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Things-to-Do filter buttons (kept very simple)
const chips = document.querySelectorAll('.chip');
const activities = document.querySelectorAll('.activity');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    // set chip styles
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    // show/hide cards by data-category
    const filter = chip.getAttribute('data-filter'); // "all", "adventure", "culture", "relaxation"
    activities.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Simple booking "modal" (open/close)
const modal = document.getElementById('modal');
const openBtn = document.getElementById('openModal');
const closeBtn = document.getElementById('closeModal');

if (openBtn && closeBtn && modal) {
  openBtn.addEventListener('click', () => {
    modal.hidden = false;
  });

  closeBtn.addEventListener('click', () => {
    modal.hidden = true;
  });

  // click outside box closes modal
  modal.addEventListener('click', (e) => {
    const clickedBackdrop = e.target.classList.contains('backdrop') || e.target === modal;
    if (clickedBackdrop) modal.hidden = true;
  });
}
