document.addEventListener('DOMContentLoaded', () => {
    const overallGPA = document.getElementById('overallGPA');
    const totalCredits = document.getElementById('totalCredits');
    const transcriptContainer = document.getElementById('transcriptContainer');
    const printTranscriptBtn = document.getElementById('printTranscriptBtn');

    const fetchTranscript = async () => {
        try {
            const response = await fetch('../../api/student/transcript.php');
            const data = await response.json();

            if (data.success) {
                updateTranscriptSummary(data.summary);
                displayTranscript(data.transcript);
            } else {
                console.error('Failed to load transcript:', data.message);
            }
        } catch (error) {
            console.error('Error fetching transcript:', error);
        }
    };

    const updateTranscriptSummary = (summary) => {
        overallGPA.textContent = summary.overallGPA.toFixed(2);
        totalCredits.textContent = summary.totalCredits;
    };

    const displayTranscript = (transcript) => {
        if (Object.keys(transcript).length === 0) {
            transcriptContainer.innerHTML = '<p>No courses found on your transcript.</p>';
            return;
        }

        transcriptContainer.innerHTML = Object.keys(transcript).sort().reverse().map(semester => `
            <div class="semester-block">
                <div class="semester-header">
                    <h3>${semester}</h3>
                    <div class="semester-summary">
                        <span><strong>Semester GPA:</strong> ${transcript[semester].summary.semesterGPA.toFixed(2)}</span>
                        <span><strong>Credits:</strong> ${transcript[semester].summary.semesterCredits}</span>
                    </div>
                </div>
                <table class="transcript-table">
                    <thead>
                        <tr>
                            <th>Course Code</th>
                            <th>Course Name</th>
                            <th>Credits</th>
                            <th>Grade</th>
                            <th>Quality Points</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${transcript[semester].courses.map(course => `
                            <tr>
                                <td>${course.courseID}</td>
                                <td>${course.courseName}</td>
                                <td>${course.credits}</td>
                                <td>${course.grade}</td>
                                <td>${course.qualityPoints.toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `).join('');
    };

    printTranscriptBtn.addEventListener('click', () => {
        window.print();
    });

    // Initial fetch
    fetchTranscript();
});