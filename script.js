// Smooth scroll to booking section
function scrollToBooking() {
  document.getElementById('booking').scrollIntoView({behavior: 'smooth'});
}

// Handle booking form submission
function handleBookingSubmit(event) {
  event.preventDefault();
  alert('Thank you! Your consultation request has been received. We will contact you shortly to confirm your appointment.');
}

// Handle contact form submission
function handleContactSubmit(event) {
  event.preventDefault();
  alert('Thank you! We will contact you soon.');
}

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Add click handler to hero button
  const heroButton = document.querySelector('.hero button');
  if (heroButton) {
    heroButton.addEventListener('click', scrollToBooking);
  }
  
  // Add submit handler to booking form
  const bookingForm = document.querySelector('.booking form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', handleBookingSubmit);
  }
  
  // Add submit handler to contact form
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }
});

