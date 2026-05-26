document.addEventListener('DOMContentLoaded', () => {
    const totalUsers = document.getElementById('totalUsers');
    const totalCourses = document.getElementById('totalCourses');
    const activeEnrollments = document.getElementById('activeEnrollments');
    const recentActivityContainer = document.getElementById('recentActivityContainer');

    const fetchDashboardData = async () => {
        try {
            const response = await fetch('../../api/admin/dashboard-data.php');
            const data = await response.json();

            if (data.success) {
                updateDashboardStats(data.stats);
                displayRecentActivity(data.activity);
            } else {
                console.error('Failed to load dashboard data:', data.message);
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        }
    };

    const updateDashboardStats = (stats) => {
        totalUsers.textContent = stats.totalUsers;
        totalCourses.textContent = stats.totalCourses;
        activeEnrollments.textContent = stats.activeEnrollments;
    };

    const displayRecentActivity = (activity) => {
        if (activity.length === 0) {
            recentActivityContainer.innerHTML = '<p>No recent activity found.</p>';
            return;
        }

        recentActivityContainer.innerHTML = activity.map(item => `
            <div class="activity-item">
                <div class="activity-icon">${getActivityIcon(item.action)}</div>
                <div class="activity-details">
                    <div class="activity-description">${item.description}</div>
                    <div class="activity-meta">${new Date(item.timestamp).toLocaleString()}</div>
                </div>
            </div>
        `).join('');
    };

    const getActivityIcon = (action) => {
        switch (action) {
            case 'login': return '🔑';
            case 'logout': return '🚪';
            case 'register': return '📝';
            case 'grade_update': return '🎓';
            default: return '⚙️';
        }
    };

    // Initial fetch
    fetchDashboardData();
});