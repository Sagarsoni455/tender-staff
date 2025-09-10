document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Stop the default form submission

            // 1. Collect the form data
            const formData = new FormData(contactForm);

            try {
                // 2. Send the data to the new backend script
                const response = await fetch('backend/contact/submit_contact.php', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                // 3. Show the result message
                alert(result.message);

                if (result.success) {
                    contactForm.reset(); // Clear the form fields
                }
            } catch (error) {
                console.error('Error submitting contact form:', error);
                alert('An error occurred. Please try again.');
            }
        });
    }
});