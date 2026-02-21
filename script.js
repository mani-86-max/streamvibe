// GENRE FILTER
function filterByGenre(genre, btn) {
  // Active button update karo
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Cards show/hide karo
  document.querySelectorAll('.movie-card').forEach(card => {
    if (genre === 'all' || card.getAttribute('data-genre') === genre) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}





// CONTACT FORM VALIDATION
function submitForm(e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value.trim();

  // Name check
  if (name === '') {
    document.getElementById('fnameError').textContent = 'Name is required';
    valid = false;
  } else {
    document.getElementById('fnameError').textContent = '';
  }

  // Email check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById('emailError').textContent = 'Enter a valid email';
    valid = false;
  } else {
    document.getElementById('emailError').textContent = '';
  }

  // Phone check
  if (phone.length !== 10 || isNaN(phone)) {
    document.getElementById('phoneError').textContent = 'Enter valid 10 digit number';
    valid = false;
  } else {
    document.getElementById('phoneError').textContent = '';
  }

  // Subject check
  if (subject === '') {
    document.getElementById('subjectError').textContent = 'Please select a subject';
    valid = false;
  } else {
    document.getElementById('subjectError').textContent = '';
  }

  // Message check
  if (message.length < 10) {
    document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
    valid = false;
  } else {
    document.getElementById('messageError').textContent = '';
  }

  // Sab sahi ho toh success dikhao
  if (valid) {
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('successBox').style.display = 'block';
  }
}

function resetForm() {
  document.getElementById('contactForm').reset();
  document.getElementById('contactForm').style.display = 'block';
  document.getElementById('successBox').style.display = 'none';
}