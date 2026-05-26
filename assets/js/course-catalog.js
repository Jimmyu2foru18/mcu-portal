document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const departmentFilter = document.getElementById('departmentFilter');
    const levelFilter = document.getElementById('levelFilter');
    const creditsFilter = document.getElementById('creditsFilter');
    const coursesContainer = document.getElementById('coursesContainer');
    const courseCount = document.getElementById('courseCount');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const noResults = document.getElementById('noResults');

    let debounceTimer;

    const fetchCourses = async () => {
        loadingIndicator.style.display = 'block';
        noResults.style.display = 'none';
        coursesContainer.innerHTML = '';

        const search = searchInput.value;
        const department = departmentFilter.value;
        const level = levelFilter.value;
        const credits = creditsFilter.value;

        const url = new URL('../../api/student/course-catalog.php', window.location.href);
        url.searchParams.append('search', search);
        url.searchParams.append('department', department);
        url.searchParams.append('level', level);
        url.searchParams.append('credits', credits);

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.success) {
                displayCourses(data.courses);
                courseCount.textContent = `${data.count} courses found`;
            } else {
                console.error('Failed to load courses:', data.message);
                noResults.style.display = 'block';
            }
        } catch (error) {
            console.error('Error fetching courses:', error);
            noResults.style.display = 'block';
        }

        loadingIndicator.style.display = 'none';
    };

    const displayCourses = (courses) => {
        if (courses.length === 0) {
            noResults.style.display = 'block';
            return;
        }

        coursesContainer.innerHTML = courses.map(course => `
            <div class="course-card">
                <div class="course-header">
                    <span class="course-code">${course.courseID}</span>
                    <span class="course-credits">${course.credits} Credits</span>
                </div>
                <h3 class="course-name">${course.courseName}</h3>
                <p class="course-description">${course.courseDescription}</p>
                <div class="course-details">
                    <div class="course-detail">
                        <strong>Department:</strong> ${course.departmentName}
                    </div>
                    <div class="course-detail">
                        <strong>Level:</strong> ${course.courseType}
                    </div>
                    <div class="course-detail">
                        <strong>Passing Grade:</strong> ${course.passingGrade}
                    </div>
                </div>
                <div class="course-actions">
                    <a href="#" class="btn-view-details" data-course-id="${course.courseID}">View Sections</a>
                    <button class="btn-register" data-course-id="${course.courseID}" ${course.sectionCount > 0 ? '' : 'disabled'}>
                        ${course.sectionCount > 0 ? 'Register' : 'No Sections'}
                    </button>
                </div>
            </div>
        `).join('');
    };

    const handleFilterChange = () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(fetchCourses, 300);
    };

    // Event Listeners
    searchBtn.addEventListener('click', fetchCourses);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            fetchCourses();
        }
    });
    departmentFilter.addEventListener('change', handleFilterChange);
    levelFilter.addEventListener('change', handleFilterChange);
    creditsFilter.addEventListener('change', handleFilterChange);

    // Initial fetch
    fetchCourses();
});