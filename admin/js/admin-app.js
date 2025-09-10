document.addEventListener('DOMContentLoaded', () => {
    // --- Page Switching Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.dataset.target;
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            pages.forEach(page => page.classList.toggle('active', page.id === targetId));
        });
    });

    // --- Data Fetching and Display Logic ---
    const addJobForm = document.getElementById('addJobForm');
    const addCategoryForm = document.getElementById('addCategoryForm');
    const jobCategorySelect = document.getElementById('jobCategorySelect');

    fetchAllData();

    function fetchAllData() {
        fetchDashboardStats();
        fetchAndDisplayJobs();
        fetchAndDisplayApplications();
        fetchAndDisplayQuestionnaires(); // New function call
        fetchAndDisplayVerifications();
        fetchAndDisplayContacts();
        fetchAndDisplayCategories();
    }

    async function fetchAndDisplayCategories() {
        try {
            const response = await fetch('../backend/admin1/get_categories.php');
            const categories = await response.json();
            
            jobCategorySelect.innerHTML = '<option value="">Select Category...</option>';
            
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                jobCategorySelect.appendChild(option);
            });

        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    }

    addCategoryForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(addCategoryForm);
        try {
            const response = await fetch('../backend/admin1/add_category.php', { method: 'POST', body: formData });
            const result = await response.json();
            alert(result.message);
            if (result.success) {
                addCategoryForm.reset();
                fetchAndDisplayCategories();
            }
        } catch (error) {
            console.error("Error adding category:", error);
            alert('An error occurred. Please try again.');
        }
    });

    addJobForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(addJobForm);
        const response = await fetch('../backend/admin1/add_job.php', { method: 'POST', body: formData });
        const result = await response.json();
        alert(result.message);
        if (result.success) {
            addJobForm.reset();
            fetchAndDisplayJobs();
            fetchDashboardStats();
        }
    });

    async function fetchAndDisplayVerifications() {
        try {
            const response = await fetch('../backend/admin1/get_verifications.php');
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const verifications = await response.json();
            const verificationListBody = document.getElementById('verificationListBody');
            verificationListBody.innerHTML = ''; 

            if (verifications.length === 0) {
                verificationListBody.innerHTML = '<tr><td colspan="16">No verification submissions found.</td></tr>';
                return;
            }

            verifications.forEach(v => {
                const docLinks = `
                    ${v.aadhar_upload_path ? `<a href="../${v.aadhar_upload_path}" target="_blank">Aadhar</a><br>` : ''}
                    ${v.pan_upload_path ? `<a href="../${v.pan_upload_path}" target="_blank">PAN</a><br>` : ''}
                    ${v.bank_upload_path ? `<a href="../${v.bank_upload_path}" target="_blank">Bank</a><br>` : ''}
                    ${v.education_upload_path ? `<a href="../${v.education_upload_path}" target="_blank">Education</a>` : ''}
                `;

                const row = `
                    <tr>
                        <td>${v.id || 'N/A'}</td>
                        <td>${v.candidate_first_name || ''} ${v.candidate_last_name || ''}</td>
                        <td>${v.father_first_name || ''} ${v.father_last_name || ''}</td>
                        <td>${v.gender || 'N/A'}</td>
                        <td>${v.dob ? new Date(v.dob).toLocaleDateString() : 'N/A'}</td>
                        <td>${v.phone || 'N/A'}</td>
                        <td>${v.email || 'N/A'}</td>
                        <td>${v.permanent_address || 'N/A'}</td>
                        <td>${v.present_address || 'N/A'}</td>
                        <td>${v.police_station || 'N/A'}</td>
                        <td>${v.birth_place || 'N/A'}</td>
                        <td>${v.uan_number || 'N/A'}</td>
                        <td>${v.esic_number || 'N/A'}</td>
                        <td>${v.aadhar_number || 'N/A'}</td>
                        <td>${v.pan_number || 'N/A'}</td>
                        <td>${docLinks}</td>
                    </tr>`;
                verificationListBody.innerHTML += row;
            });
        } catch (error) {
            console.error("Could not fetch or display verification data:", error);
            const verificationListBody = document.getElementById('verificationListBody');
            verificationListBody.innerHTML = `<tr><td colspan="16">Error loading data. Check the console for details.</td></tr>`;
        }
    }
    
    async function fetchDashboardStats() {
        try {
            const response = await fetch('../backend/admin1/get_stats.php');
            const stats = await response.json();
            document.getElementById('total-users').textContent = stats.users;
            document.getElementById('total-jobs').textContent = stats.jobs;
            document.getElementById('total-applications').textContent = stats.applications;
            document.getElementById('total-questionnaires').textContent = stats.questionnaires; // Updated to new ID
            document.getElementById('total-verifications').textContent = stats.verifications;
            document.getElementById('contact-messages').textContent = stats.messages;
        } catch (error) {
            console.error("Error fetching dashboard stats:", error);
        }
    }
    async function fetchAndDisplayJobs() {
        try {
            const response = await fetch('../backend/admin1/get_jobs.php');
            const jobs = await response.json();
            const jobListingsBody = document.getElementById('jobListingsBody');
            jobListingsBody.innerHTML = '';
            jobs.forEach(job => {
                const row = `<tr><td>${job.title}</td><td>${job.company}</td><td>${job.category}</td><td><button class="delete-btn" data-id="${job.id}"><i class="fas fa-trash-alt"></i></button></td></tr>`;
                jobListingsBody.innerHTML += row;
            });
        } catch (error) {
            console.error("Error fetching jobs:", error);
        }
    }

    // New function to fetch and display questionnaires
    async function fetchAndDisplayQuestionnaires() {
        try {
            const response = await fetch('../backend/admin1/get_job_questionnaires.php');
            const questionnaires = await response.json();
            const qListBody = document.getElementById('questionnaireListBody');
            qListBody.innerHTML = '';
            questionnaires.forEach(app => {
                const resumeLink = `../${app.resume_path}`;
                const row = `
                    <tr>
                        <td>${app.id}</td>
                        <td>${app.first_name} ${app.last_name}</td>
                        <td>${app.email}</td>
                        <td>${app.phone}</td>
                        <td>${app.age}</td>
                        <td>${app.expected_package}</td>
                        <td><a href="${resumeLink}" target="_blank">View Resume</a></td>
                        <td>${new Date(app.submission_date).toLocaleDateString()}</td>
                    </tr>
                `;
                qListBody.innerHTML += row;
            });
        } catch (error) {
            console.error("Error fetching job questionnaires:", error);
        }
    }

    async function fetchAndDisplayApplications() {
        try {
            const response = await fetch('../backend/admin1/get_applications.php');
            const applications = await response.json();
            const appListBody = document.getElementById('applicationListBody');
            appListBody.innerHTML = '';
            applications.forEach(app => {
                const resumeLink = `../${app.resume_path}`;
                const row = `<tr><td>${app.id}</td><td>${app.full_name}</td><td>${app.email}</td><td>${app.phone}</td><td>${app.job_title}</td><td>${new Date(app.application_date).toLocaleDateString()}</td><td><a href="${resumeLink}" target="_blank">View Resume</a></td></tr>`;
                appListBody.innerHTML += row;
            });
        } catch (error) {
            console.error("Error fetching applications:", error);
        }
    }
    async function fetchAndDisplayContacts() {
        try {
            const response = await fetch('../backend/admin1/get_contacts.php');
            const contacts = await response.json();
            const contactListBody = document.getElementById('contactListBody');
            contactListBody.innerHTML = '';
            contacts.forEach(c => {
                const row = `<tr><td>${c.id}</td><td>${c.name}</td><td>${c.email}</td><td>${c.subject}</td><td>${c.message}</td><td>${new Date(c.submission_date).toLocaleDateString()}</td></tr>`;
                contactListBody.innerHTML += row;
            });
        } catch (error) {
            console.error("Error fetching contacts:", error);
        }
    }
    document.getElementById('jobListingsBody').addEventListener('click', async (e) => {
        if (e.target.closest('.delete-btn')) {
            const jobId = e.target.closest('.delete-btn').dataset.id;
            if (confirm('Are you sure you want to delete this job?')) {
                const response = await fetch(`../backend/admin1/delete_job.php?id=${jobId}`);
                const result = await response.json();
                alert(result.message);
                if (result.success) {
                    fetchAndDisplayJobs();
                    fetchDashboardStats();
                }
            }
        }
    });
});