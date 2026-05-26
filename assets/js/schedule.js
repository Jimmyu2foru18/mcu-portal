document.addEventListener('DOMContentLoaded', () => {
    const semesterFilter = document.getElementById('semesterFilter');
    const calendarViewBtn = document.getElementById('calendarViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const calendarView = document.getElementById('calendarView');
    const listView = document.getElementById('listView');

    let currentSchedule = [];
    let currentDate = new Date();

    const fetchSchedule = async () => {
        const semester = semesterFilter.value;
        const url = new URL('../../api/student/schedule.php', window.location.href);
        url.searchParams.append('semester', semester);

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.success) {
                currentSchedule = data.schedule;
                renderSchedule();
            } else {
                console.error('Failed to load schedule:', data.message);
            }
        } catch (error) {
            console.error('Error fetching schedule:', error);
        }
    };

    const renderSchedule = () => {
        if (calendarView.classList.contains('active')) {
            renderCalendarView();
        } else {
            renderListView();
        }
    };

    const renderCalendarView = () => {
        const calendarGrid = document.getElementById('calendarGrid');
        const weekRange = document.getElementById('weekRange');
        calendarGrid.innerHTML = '';

        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(endOfWeek.getDate() + 6);

        weekRange.textContent = `${startOfWeek.toLocaleDateString()} - ${endOfWeek.toLocaleDateString()}`;

        // Create time slots
        for (let i = 0; i < 15; i++) {
            const time = new Date();
            time.setHours(7 + i, 0, 0);
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.textContent = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            calendarGrid.appendChild(timeSlot);
        }

        // Create day headers
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        days.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'day-header';
            dayHeader.textContent = day;
            calendarGrid.appendChild(dayHeader);
        });

        // Create calendar cells
        for (let i = 0; i < 14 * 7; i++) {
            const cell = document.createElement('div');
            cell.className = 'calendar-cell';
            calendarGrid.appendChild(cell);
        }

        // Place events
        currentSchedule.forEach(course => {
            const days = course.days.split('');
            days.forEach(day => {
                const dayIndex = getDayIndex(day);
                if (dayIndex === -1) return;

                const startTime = new Date(`1970-01-01T${course.startTime}`);
                const endTime = new Date(`1970-01-01T${course.endTime}`);

                const startHour = startTime.getHours();
                const startMinute = startTime.getMinutes();
                const endHour = endTime.getHours();
                const endMinute = endTime.getMinutes();

                const top = (startHour - 7 + startMinute / 60) * 60;
                const height = ((endHour + endMinute / 60) - (startHour + startMinute / 60)) * 60;

                const event = document.createElement('div');
                event.className = 'course-event';
                event.style.top = `${top}px`;
                event.style.height = `${height}px`;
                event.style.left = `${(dayIndex + 1) * (100 / 8)}%`;
                event.style.width = `${100 / 8}%`;

                event.innerHTML = `
                    <div class="event-title">${course.courseID}</div>
                    <div class="event-details">
                        ${course.courseName}<br>
                        ${course.location}
                    </div>
                `;

                calendarGrid.appendChild(event);
            });
        });
    };

    const renderListView = () => {
        const courseList = document.getElementById('courseList');
        courseList.innerHTML = '';

        if (currentSchedule.length === 0) {
            courseList.innerHTML = '<p>No courses scheduled for this semester.</p>';
            return;
        }

        courseList.innerHTML = currentSchedule.map(course => `
            <div class="course-list-item">
                <div class="course-list-header">
                    <span class="course-list-code">${course.courseID}</span>
                    <span class="course-list-credits">${course.credits} Credits</span>
                </div>
                <h3 class="course-list-name">${course.courseName}</h3>
                <div class="course-list-details">
                    <div class="course-list-detail">
                        <strong>Instructor:</strong> ${course.instructorName}
                    </div>
                    <div class="course-list-detail">
                        <strong>Schedule:</strong> ${course.schedule}
                    </div>
                    <div class="course-list-detail">
                        <strong>Location:</strong> ${course.location}
                    </div>
                    <div class="course-list-detail">
                        <strong>CRN:</strong> ${course.CRN}
                    </div>
                </div>
            </div>
        `).join('');
    };

    const getDayIndex = (day) => {
        const dayMap = { 'S': 0, 'M': 1, 'T': 2, 'W': 3, 'R': 4, 'F': 5, 'A': 6 };
        return dayMap[day.toUpperCase()];
    };

    // Event Listeners
    semesterFilter.addEventListener('change', fetchSchedule);
    calendarViewBtn.addEventListener('click', () => {
        calendarView.classList.add('active');
        listView.classList.remove('active');
        calendarViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
        renderSchedule();
    });
    listViewBtn.addEventListener('click', () => {
        listView.classList.add('active');
        calendarView.classList.remove('active');
        listViewBtn.classList.add('active');
        calendarViewBtn.classList.remove('active');
        renderSchedule();
    });

    document.getElementById('prevWeekBtn').addEventListener('click', () => {
        currentDate.setDate(currentDate.getDate() - 7);
        renderCalendarView();
    });

    document.getElementById('nextWeekBtn').addEventListener('click', () => {
        currentDate.setDate(currentDate.getDate() + 7);
        renderCalendarView();
    });

    // Initial fetch
    fetchSchedule();
});