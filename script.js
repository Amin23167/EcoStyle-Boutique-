document.addEventListener('DOMContentLoaded', function() {

    // --- Product Page Interactivity ---
    // Find all elements with the class 'product-name'
    const productNames = document.querySelectorAll('.product-name');

    // Add a mouseover event listener to each product name
    productNames.forEach(function(productName) {
        productName.addEventListener('mouseover', function() {
            // Display an alert with the product's name
            alert('You are hovering over: ' + productName.textContent);
        });
    });


    // --- Contact Page Form Validation ---
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    // Check if the contact form exists on the page
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Prevent the default form submission
            event.preventDefault();

            // Get form fields
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Simple email validation regex
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Reset previous messages
            formMessage.textContent = '';
            formMessage.style.color = 'red';

            // Validate fields
            if (name === '' || email === '' || message === '') {
                formMessage.textContent = 'Error: All fields are required.';
                return; // Stop the function
            }

            if (!emailPattern.test(email)) {
                formMessage.textContent = 'Error: Please enter a valid email address.';
                return; // Stop the function
            }

            // If validation passes
            formMessage.textContent = 'Success! Your message has been sent.';
            formMessage.style.color = 'green';

            // Here you would typically send the form data to a server
            // For this assignment, we just show a success message and reset the form
            contactForm.reset();
        });
    }
});
