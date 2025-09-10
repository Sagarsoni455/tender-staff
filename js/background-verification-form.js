document.addEventListener('DOMContentLoaded', () => {
    // --- Multi-Step Form Navigation ---
    const steps = document.querySelectorAll('.form-step');
    const progressBar = document.querySelector('.progress-bar');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    const verificationForm = document.getElementById('backgroundVerificationForm');
    let currentStep = 0;

    // Function to display the current step
    function showStep(stepIndex) {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === stepIndex);
        });
        const progress = ((stepIndex + 1) / steps.length) * 100;
        progressBar.style.width = `${progress}%`;
        progressBar.textContent = `Step ${stepIndex + 1} of ${steps.length}`;
    }

    // Event listeners for "Next" buttons
    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                showStep(currentStep);
            }
        });
    });

    // Event listeners for "Previous" buttons
    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                showStep(currentStep);
            }
        });
    });

    // --- Form Submission Logic ---
    if (verificationForm) {
        verificationForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent the default form submission

            // 1. Collect form data
            const formData = new FormData(verificationForm);

            try {
                // 2. Send data to the backend PHP script
                const response = await fetch('backend/verification/submit_verification.php', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                // 3. Show success or error message
                alert(result.message);

                if (result.success) {
                    verificationForm.reset(); // Clear the form
                    currentStep = 0; // Reset to the first step
                    showStep(currentStep);
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('An error occurred while submitting the form. Please try again.');
            }
        });
    }

    // Initialize the form to show the first step
    showStep(currentStep);
});