document.addEventListener('DOMContentLoaded', () => {
    const currentCourses = document.getElementById('currentCourses');
    const totalAdvisees = document.getElementById('totalAdvisees');
    const gradeSubmissions = document.getElementById('gradeSubmissions');
    const currentCoursesContainer = document.getElementById('currentCoursesContainer');

    const fetchDashboardData = async () => {
        try {
            const response = await fetch('../../api/faculty/dashboard-data.php');
            const data = await response.json();

            if (data.success) {
                updateDashboardStats(data.stats);
                displayCurrentCourses(data.courses);
            } else {
                console.error('Failed to load dashboard data:', data.message);
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        }
    };

    const updateDashboardStats = (stats) => {
        currentCourses.textContent = stats.currentCourses;
        totalAdvisees.textContent = stats.totalAdvisees;
        gradeSubmissions.textContent = `${stats.gradedCourses} / ${stats.totalCourses} Graded`;
    };

    const displayCurrentCourses = (courses) => {
        if (courses.length === 0) {
            currentCoursesContainer.innerHTML = '<p>You are not teaching any courses this semester.</p>';
            return;
        }

        currentCoursesContainer.innerHTML = courses.map(course => `
            <div class="course-faculty-card">
                <div class="course-faculty-header">
                    <span class="course-faculty-code">${course.courseID} - ${course.CRN}</span>
                    <span class="course-faculty-enrollment">${course.currentEnrollment} / ${course.maxEnrollment} Enrolled</span>
                </div>
                <h3 class="course-faculty-name">${course.courseName}</h3>
                <div class="course-faculty-details">
                    <div class="course-faculty-detail">
                        <strong>Schedule:</strong> ${course.schedule}
                    </div>
                    <div class="course-faculty-detail">
                        <strong>Location:</strong> ${course.location}
                    </div>
                </div>
                <div class="course-faculty-actions">
                    <a href="roster.php?crn=${course.CRN}" class="btn-faculty-action btn-view-roster">View Roster</a>
                    <a href="grades.php?crn=${course.CRN}" class="btn-faculty-action btn-enter-grades">Enter Grades</a>
                </div>
            </div>
        `).join('');
    };

    // Initial fetch
    fetchDashboardData();
});