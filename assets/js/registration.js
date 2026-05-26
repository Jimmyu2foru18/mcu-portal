document.addEventListener('DOMContentLoaded', () => {
    loadRegistrationStatus();
    loadAvailableCourses();
    loadCurrentRegistration();
});

let selectedSections = new Set();
let registrationOpen = false;
let hasHolds = false;

async function loadRegistrationStatus() {
    try {
        const response = await fetch('../../api/student/registration-status.php');
        const data = await response.json();
        
        if (data.success) {
            updateRegistrationStatus(data.status, data.hasHolds);
            registrationOpen = data.status.isOpen;
            hasHolds = data.hasHolds;
        }
    } catch (error) {
        console.error('Error loading registration status:', error);
    }
}

function updateRegistrationStatus(status, hasHolds) {
    const statusElement = document.getElementById('registrationStatus');
    const holdsAlert = document.getElementById('holdsAlert');
    
    if (hasHolds) {
        statusElement.innerHTML = '<span class="registration-closed">Registration Blocked - Holds Active</span>';
        holdsAlert.style.display = 'block';
        document.getElementById('holdMessage').textContent = 'You have registration holds that prevent course registration.';
    } else if (status.isOpen) {
        statusElement.innerHTML = '<span class="registration-open">Registration Open</span>';
        holdsAlert.style.display = 'none';
    } else {
        statusElement.innerHTML = '<span class="registration-closed">Registration Closed</span>';
        holdsAlert.style.display = 'none';
    }
}

async function loadAvailableCourses() {
    const semesterFilter = document.getElementById('semesterFilter');
    const departmentFilter = document.getElementById('departmentFilter');
    
    const url = new URL('../../api/student/available-courses.php', window.location.href);
    url.searchParams.append('semester', semesterFilter.value);
    url.searchParams.append('department', departmentFilter.value);
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success) {
            displayAvailableCourses(data.courses);
        }
    } catch (error) {
        console.error('Error loading available courses:', error);
    }
}

function displayAvailableCourses(courses) {
    const container = document.getElementById('availableCourses');
    
    if (courses.length === 0) {
        container.innerHTML = '<p>No courses available for registration.</p>';
        return;
    }
    
    container.innerHTML = courses.map(course => `
        <div class="course-registration-card" data-course-id="${course.courseID}">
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
            <div class="sections-list">
                <h4>Available Sections:</h4>
                ${course.sections.map(section => `
                    <div class="section-item">
                        <div class="section-info">
                            <div class="section-crn">CRN: ${section.CRN}</div>
                            <div class="section-details">
                                ${section.instructorName} • ${section.schedule} • ${section.location}
                            </div>
                        </div>
                        <div class="section-enrollment">
                            <div class="enrollment-status ${getEnrollmentStatus(section.currentEnrollment, section.maxEnrollment)}">
                                ${section.currentEnrollment}/${section.maxEnrollment} enrolled
                            </div>
                            <div class="section-select">
                                <input type="checkbox" class="section-checkbox" data-crn="${section.CRN}" 
                                    ${selectedSections.has(section.CRN) ? 'checked' : ''}
                                    ${!registrationOpen || hasHolds ? 'disabled' : ''}>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    // Add event listeners for checkboxes
    document.querySelectorAll('.section-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', handleSectionSelection);
    });
}

function getEnrollmentStatus(current, max) {
    const percentage = (current / max) * 100;
    if (percentage >= 100) return 'enrollment-closed';
    if (percentage >= 80) return 'enrollment-waitlist';
    return 'enrollment-open';
}

function handleSectionSelection(event) {
    const crn = event.target.dataset.crn;
    const courseCard = event.target.closest('.course-registration-card');
    
    if (event.target.checked) {
        selectedSections.add(crn);
        courseCard.classList.add('selected');
    } else {
        selectedSections.delete(crn);
        courseCard.classList.remove('selected');
    }
    
    updateRegistrationActions();
    updateCurrentRegistration();
}

function updateRegistrationActions() {
    const submitBtn = document.getElementById('submitRegistration');
    const clearBtn = document.getElementById('clearSelection');
    
    if (selectedSections.size > 0 && registrationOpen && !hasHolds) {
        submitBtn.disabled = false;
        clearBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
        clearBtn.disabled = selectedSections.size === 0;
    }
}

function updateCurrentRegistration() {
    const container = document.getElementById('currentRegistration');
    
    if (selectedSections.size === 0) {
        container.innerHTML = '<p>No courses selected for registration.</p>';
        return;
    }
    
    const tableHTML = `
        <table class="registration-table">
            <thead>
                <tr>
                    <th>CRN</th>
                    <th>Course</th>
                    <th>Credits</th>
                    <th>Schedule</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody id="registrationTableBody">
                <!-- Selected courses will be populated here -->
            </tbody>
        </table>
    `;
    
    container.innerHTML = tableHTML;
    
    // For now, show placeholder data
    const tbody = document.getElementById('registrationTableBody');
    tbody.innerHTML = Array.from(selectedSections).map(crn => `
        <tr>
            <td>${crn}</td>
            <td>Course Name</td>
            <td>3</td>
            <td>MWF 9:00-9:50 AM</td>
            <td><button class="btn-remove" data-crn="${crn}">Remove</button></td>
        </tr>
    `).join('');
    
    // Add event listeners for remove buttons
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', handleRemoveCourse);
    });
}

function handleRemoveCourse(event) {
    const crn = event.target.dataset.crn;
    const checkbox = document.querySelector(`input[data-crn="${crn}"]`);
    
    if (checkbox) {
        checkbox.checked = false;
        selectedSections.delete(crn);
        
        const courseCard = checkbox.closest('.course-registration-card');\n        if (courseCard) {\n            courseCard.classList.remove('selected');\n        }\n        \n        updateRegistrationActions();\n        updateCurrentRegistration();\n    }\n}\n\n// Event listeners for filters\ndocument.getElementById('semesterFilter').addEventListener('change', loadAvailableCourses);\ndocument.getElementById('departmentFilter').addEventListener('change', loadAvailableCourses);\n\n// Event listeners for registration actions\ndocument.getElementById('submitRegistration').addEventListener('click', handleSubmitRegistration);\ndocument.getElementById('clearSelection').addEventListener('click', handleClearSelection);\n\nasync function handleSubmitRegistration() {\n    if (selectedSections.size === 0) return;\n    \n    if (!confirm(`Register for ${selectedSections.size} course(s)?`)) {\n        return;\n    }\n    \n    try {\n        const response = await fetch('../../api/student/register-courses.php', {\n            method: 'POST',\n            headers: {\n                'Content-Type': 'application/json',\n            },\n            body: JSON.stringify({\n                crns: Array.from(selectedSections)\n            })\n        });\n        \n        const data = await response.json();\n        \n        if (data.success) {\n            alert('Registration successful!');\n            selectedSections.clear();\n            loadRegistrationStatus();\n            loadAvailableCourses();\n            updateRegistrationActions();\n            updateCurrentRegistration();\n        } else {\n            alert('Registration failed: ' + data.message);\n        }\n    } catch (error) {\n        console.error('Registration error:', error);\n        alert('An error occurred during registration.');\n    }\n}\n\nfunction handleClearSelection() {\n    if (selectedSections.size === 0) return;\n    \n    if (confirm('Clear all selected courses?')) {\n        selectedSections.clear();\n        \n        // Uncheck all checkboxes\n        document.querySelectorAll('.section-checkbox').forEach(checkbox => {\n            checkbox.checked = false;\n        });\n        \n        // Remove selected class from all cards\n        document.querySelectorAll('.course-registration-card').forEach(card => {\n            card.classList.remove('selected');\n        });\n        \n        updateRegistrationActions();\n        updateCurrentRegistration();\n    }\n}