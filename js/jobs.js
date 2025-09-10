document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SELECTORS ---
    const jobListContainer = document.querySelector('.job-list');
    const jobListingsSection = document.querySelector('.job-listings-section');
    const jobListingsTitle = document.getElementById('job-listings-title');
    const modalOverlay = document.getElementById('apply-modal');
    const closeModalButton = document.querySelector('.close-modal-button');
    const modalJobTitle = document.getElementById('modal-job-title');
    const applyForm = document.querySelector('.apply-form');
    const categoryListContainer = document.querySelector('.category-list'); // Changed to container
    const searchInputTitle = document.getElementById('searchInputTitle');
    const searchInputLocation = document.getElementById('searchInputLocation');
    const searchForm = document.getElementById('search-form');
    const currentSearchBox = document.getElementById('current-search-box');
    const dateFilterInput = document.getElementById('dateFilterInput');
    const clearDateFilterBtn = document.getElementById('clearDateFilter');
    const jobDetailOverlay = document.getElementById('job-detail-overlay');
    const backToListBtn = document.getElementById('back-to-list-btn');
    const detailTitle = document.getElementById('detail-title');
    const detailCompany = document.getElementById('detail-company');
    const detailLocation = document.getElementById('detail-location');
    const detailCategory = document.getElementById('detail-category');
    const detailPostDate = document.getElementById('detail-post-date');
    const detailApplyBy = document.getElementById('detail-apply-by');
    const detailDescription = document.getElementById('detail-description');

    // --- STATE MANAGEMENT ---
    let allJobs = [];
    let currentFilters = {
        category: 'All',
        title: '',
        location: '',
        postDate: ''
    };

    // --- DATA FETCHING ---
    async function fetchJobs() {
        try {
            // Updated path to the correct file
            const response = await fetch('./backend/admin1/get_public_jobs.php');
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const jobs = await response.json();
            allJobs = jobs;
            populateSearchSuggestions(allJobs);
            filterAndDisplayJobs();
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
            if (jobListContainer) {
                jobListContainer.innerHTML = '<p>Could not load job listings. Please try again later.</p>';
            }
        }
    }
    
    // New function to dynamically fetch and display categories
    async function fetchAndDisplayCategories() {
        try {
            const response = await fetch('./backend/admin1/get_categories.php');
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const categories = await response.json();

            // Clear the container first
            categoryListContainer.innerHTML = '';
            
            // Add the 'All' category first
            const allLink = document.createElement('a');
            allLink.href = '#';
            allLink.className = 'category-item active';
            allLink.dataset.category = 'All';
            allLink.innerHTML = '<i class="fas fa-list-ul"></i><span>All</span>';
            categoryListContainer.appendChild(allLink);

            // Add categories from the server
            categories.forEach(category => {
                const link = document.createElement('a');
                link.href = '#';
                link.className = 'category-item';
                link.dataset.category = category;
                link.innerHTML = `<i class="fas fa-briefcase"></i><span>${category}</span>`;
                categoryListContainer.appendChild(link);
            });
            
            // Re-attach event listeners to the new links
            attachCategoryEventListeners();
            
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    }

    function attachCategoryEventListeners() {
        const categoryLinks = document.querySelectorAll('.category-item');
        categoryLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                categoryLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                currentFilters.category = link.dataset.category;
                filterAndDisplayJobs();
            });
        });
    }

    // --- DISPLAY & RENDERING ---
    function displayJobs(jobsToDisplay) {
        if (!jobListContainer) {
            console.error('Error: .job-list container not found.');
            return;
        }
        jobListContainer.innerHTML = ''; 

        if (jobsToDisplay.length > 0) {
            jobsToDisplay.forEach(job => {
                const logoPlaceholder = job.company.charAt(0).toUpperCase();
                let dateDisplay = '';
                if (job.post_date && !isNaN(new Date(job.post_date).getTime())) {
                    const postedDate = new Date(job.post_date);
                    const timeDifference = Math.abs(new Date() - postedDate);
                    const daysAgo = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));
                    dateDisplay = `<p class="job-post-date"><i class="fas fa-calendar-alt"></i> ${daysAgo <= 1 ? 'Posted today' : `Posted ${daysAgo} days ago`}</p>`;
                }
                let deadlineDisplay = '';
                if (job.Date && !isNaN(new Date(job.Date).getTime())) {
                    const deadline = new Date(job.Date);
                    deadlineDisplay = `<p class="job-post-date" style="color: #c0392b;"><i class="fas fa-hourglass-end"></i> Apply by: ${deadline.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>`;
                }
                let cardFooterHTML = '';
                if (job.has_applied) {
                    cardFooterHTML = `
                        <div class="job-card-footer">
                            <button class="view-details-btn">View Details</button>
                            <button class="apply-button applied" disabled>✔️ Applied</button>
                        </div>
                    `;
                } else {
                    cardFooterHTML = `
                        <div class="job-card-footer">
                            <button class="view-details-btn">View Details</button>
                            <button class="apply-button">Apply Now</button>
                        </div>
                    `;
                }
                const jobCard = `
                    <div class="job-card"
                        data-id="${job.id}"
                        data-title="${job.title}"
                        data-company="${job.company}"
                        data-location="${job.location}"
                        data-Date="${job.Date}"
                        data-post-date="${job.post_date}"
                        data-description="${job.description}"
                        data-tags="${job.category}"
                        data-logo="[https://placehold.co/70x70/7F56D9/FFFFFF?text=$](https://placehold.co/70x70/7F56D9/FFFFFF?text=$){logoPlaceholder}">
                        <div class="job-card-header">
                            <img src="[https://placehold.co/60x60/7F56D9/FFFFFF?text=$](https://placehold.co/60x60/7F56D9/FFFFFF?text=$){logoPlaceholder}" alt="Company Logo">
                            <div class="job-info">
                                <h3 class="job-title">${job.title}</h3>
                                <p class="company-name">${job.company}</p>
                            </div>
                        </div>
                        <div class="job-meta">
                            <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                            <span><i class="fas fa-briefcase"></i> ${job.category}</span>
                        </div>
                        <div class="job-dates">
                            ${dateDisplay}
                            ${deadlineDisplay}
                        </div>
                        ${cardFooterHTML} 
                    </div>
                `;
                jobListContainer.innerHTML += jobCard;
            });
        } else {
            jobListContainer.innerHTML = '<p>No job openings match your criteria. Please try different filters.</p>';
        }
        updateCurrentSearchDisplay();
    }

    // --- FILTERING LOGIC ---
    function filterAndDisplayJobs() {
        let filteredJobs = [...allJobs];
        if (currentFilters.category && currentFilters.category !== 'All') {
            filteredJobs = filteredJobs.filter(job => job.category === currentFilters.category);
        }
        if (currentFilters.title) {
            const searchTerm = currentFilters.title.toLowerCase();
            filteredJobs = filteredJobs.filter(job =>
                job.title.toLowerCase().includes(searchTerm) ||
                job.company.toLowerCase().includes(searchTerm)
            );
        }
        if (currentFilters.location) {
            const searchLocation = currentFilters.location.toLowerCase();
            filteredJobs = filteredJobs.filter(job => job.location.toLowerCase().includes(searchLocation));
        }
        if (currentFilters.postDate) {
            filteredJobs = filteredJobs.filter(job => {
                if (!job.post_date) return false;
                const jobPostDate = job.post_date.split(' ')[0];
                return jobPostDate === currentFilters.postDate;
            });
        }
        if (jobListingsTitle) {
            jobListingsTitle.textContent = `${filteredJobs.length} Jobs Found`;
        }
        displayJobs(filteredJobs);
    }

    // --- UI UPDATES & EVENT HANDLERS ---
    function updateCurrentSearchDisplay() {
        if (!currentSearchBox) return;
        currentSearchBox.innerHTML = '';
        let hasFilters = false;
        if (currentFilters.category !== 'All') {
            currentSearchBox.innerHTML += `<span class="filter-tag">${currentFilters.category}</span>`;
            hasFilters = true;
        }
        if (currentFilters.title) {
            currentSearchBox.innerHTML += `<span class="filter-tag">"${currentFilters.title}"</span>`;
            hasFilters = true;
        }
        if (currentFilters.location) {
            currentSearchBox.innerHTML += `<span class="filter-tag">in ${currentFilters.location}</span>`;
            hasFilters = true;
        }
        if (currentFilters.postDate) {
            currentSearchBox.innerHTML += `<span class="filter-tag">Date: ${currentFilters.postDate}</span>`;
            hasFilters = true;
        }
        if (!hasFilters) {
            currentSearchBox.innerHTML = '<p>No filters applied.</p>';
        }
    }

    function populateSearchSuggestions(jobs) {
        // You might need to add datalist elements in your HTML for these to work
        const titles = new Set(jobs.map(job => job.title));
        const locations = new Set(jobs.map(job => job.location));
        const titlesDatalist = document.getElementById('job-titles-list');
        const locationsDatalist = document.getElementById('locations-list');
        if (titlesDatalist) {
            titlesDatalist.innerHTML = '';
            titles.forEach(title => {
                titlesDatalist.innerHTML += `<option value="${title}">`;
            });
        }
        if (locationsDatalist) {
            locationsDatalist.innerHTML = '';
            locations.forEach(location => {
                locationsDatalist.innerHTML += `<option value="${location}">`;
            });
        }
    }

    if (searchInputTitle) {
        searchInputTitle.addEventListener('keyup', () => {
            currentFilters.title = searchInputTitle.value.trim();
            filterAndDisplayJobs();
        });
    }

    if (searchInputLocation) {
        searchInputLocation.addEventListener('keyup', () => {
            currentFilters.location = searchInputLocation.value.trim();
            filterAndDisplayJobs();
        });
    }

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => e.preventDefault());
    }

    if (dateFilterInput) {
        dateFilterInput.addEventListener('change', () => {
            currentFilters.postDate = dateFilterInput.value;
            filterAndDisplayJobs();
        });
    }

    if (clearDateFilterBtn) {
        clearDateFilterBtn.addEventListener('click', () => {
            dateFilterInput.value = '';
            currentFilters.postDate = '';
            filterAndDisplayJobs();
        });
    }

    // --- INITIALIZATION ---
    fetchJobs();
    fetchAndDisplayCategories(); // Call the new function

    // --- MODAL AND DETAILS LOGIC ---
    const formatDetailDate = (dateString) => {
        if (!dateString || isNaN(new Date(dateString).getTime())) {
            return 'Not specified';
        }
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const showJobDetails = (card) => {
        const data = card.dataset;
        if (!detailTitle || !detailCompany || !detailLocation || !detailCategory || !detailDescription || !detailPostDate || !detailApplyBy || !jobDetailOverlay) {
            console.error('Error: Job detail elements are missing.');
            return;
        }
        detailTitle.textContent = data.title || 'N/A';
        detailCompany.textContent = data.company || 'N/A';
        detailLocation.textContent = data.location || 'N/A';
        detailCategory.textContent = data.tags || 'N/A';
        detailDescription.innerHTML = data.description || 'No description provided.';
        detailPostDate.textContent = formatDetailDate(data.postDate);
        detailApplyBy.textContent = formatDetailDate(data.date);
        document.body.classList.add('details-open');
        jobDetailOverlay.classList.add('visible');
    };

    const hideJobDetails = () => {
        if (!jobDetailOverlay) return;
        document.body.classList.remove('details-open');
        jobDetailOverlay.classList.remove('visible');
    };
    
    const openModal = (event) => {
        const card = event.target.closest('.job-card, .detailed-job-card');
        let jobTitleText = "Submit your application";
        if (card) {
            const titleFromData = card.dataset.title;
            if (titleFromData) {
                jobTitleText = `Apply for: ${titleFromData}`;
            }
        }
        if (modalOverlay && modalJobTitle) {
            modalJobTitle.textContent = jobTitleText;
            modalOverlay.style.display = 'flex';
        }
    };
    
    const closeModal = () => {
        if (modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    };
    
    if (applyForm) {
        applyForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            let jobTitle = "Unknown Job";
            if (modalJobTitle) {
                jobTitle = modalJobTitle.textContent.replace('Apply for: ', '');
            }
            const formData = new FormData(applyForm);
            formData.append('job_title', jobTitle);
            try {
                const response = await fetch('./backend/jobs/apply.php', {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();
                alert(result.message);
                if (result.success) {
                    applyForm.reset();
                    closeModal();
                    fetchJobs(); 
                }
            } catch (error) {
                console.error('Error submitting application:', error);
                alert('An error occurred. Please try again.');
            }
        });
    }

    document.body.addEventListener('click', function(event) {
        const viewBtn = event.target.closest('.view-details-btn');
        if (viewBtn) {
            const card = viewBtn.closest('.job-card');
            if (card) {
                showJobDetails(card);
            }
        }
        
        if (event.target.matches('.apply-button')) {
             openModal(event);
        }
    });

    if (backToListBtn) {
        backToListBtn.addEventListener('click', hideJobDetails);
    }
    
    if (jobDetailOverlay) {
        jobDetailOverlay.addEventListener('click', (event) => {
            if (event.target === jobDetailOverlay) {
                hideJobDetails();
            }
        });
    }

    if (closeModalButton) closeModalButton.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', (e) => e.target === modalOverlay && closeModal());
    document.addEventListener('keydown', (e) => e.key === 'Escape' && modalOverlay.style.display === 'flex' && closeModal());
});