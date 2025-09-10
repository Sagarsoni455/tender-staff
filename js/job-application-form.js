document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('jobApplicationForm');
    const payButton = document.getElementById('payButton');
    const submitButton = document.getElementById('submitButton');
    
    payButton.addEventListener('click', () => {
        // Simulate a payment process
        alert('Payment of ₹100 successful! You can now submit your form.');
        
        // Enable the submit button and disable the pay button
        submitButton.disabled = false;
        payButton.disabled = true;
        payButton.textContent = 'Paid';
        payButton.style.backgroundColor = '#28a745'; // Change color to green
        payButton.style.cursor = 'not-allowed';
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (submitButton.disabled) {
            alert('Please complete the payment before submitting the form.');
            return;
        }

        const formData = new FormData(form);

        try {
            // You will need to create this backend file.
            const response = await fetch('backend/jobs/submit_job_application.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                alert(result.message);
                form.reset();
                // Reset buttons
                submitButton.disabled = true;
                payButton.disabled = false;
                payButton.textContent = 'Pay Now';
                payButton.style.backgroundColor = '#4a90e2';
                payButton.style.cursor = 'pointer';
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.error('Submission failed:', error);
            alert('An unexpected error occurred. Please try again.');
        }
    });
});