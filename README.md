# University Portal

A complete, secure university portal built with PHP, MySQL, and JavaScript, featuring role-based access control and administrative management.

## Architecture
- **Backend**: PHP (7.4+) with a custom Auth class for session management.
- **Frontend**: Vanilla HTML/CSS/JavaScript.
- **Database**: MySQL with relational integrity.

## Directory Structure
- `/api`: Business logic and database interactions (JSON APIs).
- `/includes`: Core classes (`Auth.php`, `DB.php`, `config.php`).
- `/pages`: Presentation layer, segmented by user role (`/admin`, `/faculty`, `/student`).
- `/sql`: Database schema (`database_schema.sql`) and sample data (`data.sql`).

## Authentication & Authorization
- **Session Management**: Secure sessions created via `Auth::getInstance()`.
- **RBAC**: Pages and APIs are protected by `requireUserType('Type')`, which checks the user's role before granting access.
- **Admin Hierarchy**: 
    - Admins are stored in the `Admin` table.
    - The `isSuperAdmin` (boolean) column in the `Admin` table determines write access.
    - API endpoints use `if (!($currentUser['user_details']['isSuperAdmin'] ?? 0))` to block unauthorized write operations.

## Database Setup & Super Admin
1.  **Import Schema**: Run `sql/database_schema.sql` in your MySQL database first.
2.  **Import Seed Data**: Import the split data files in the following order to respect foreign key constraints:
    - **1. `data_1_users.sql` (Base Layer)**: Contains `Login`, `Student`, `Faculty`, `Admin`. These records must exist before all others.
    - **2. `data_2_academics.sql` (Dependency Layer)**: Contains `Department`, `Program`, `Course`, `CourseSection`, `Enrollment`, `StudentHold`. These rely on users and departments existing.
    - **3. `data_3_attendance.sql` (Transactional Layer)**: Contains `Attendance`, `AdvisorAdvisee`. These depend on student, faculty, and enrollment records.
    - **4. `data_4_misc.sql` (Audit/Support Layer)**: Contains `AuditLog` and `PasswordReset`. These are independent and safe to import last.

3.  **Configure Super Admin**:
    - Identify your target Admin: `SELECT adminID, email FROM Admin;`
    - Grant Super Admin rights: `UPDATE Admin SET isSuperAdmin = 1 WHERE adminID = [YOUR_ADMIN_ID];`
    - **Note**: The user must log out and back in for this change to reflect in their session.

## Security Features
- **Account Locking**: Failed login attempts increment `failed_attempts` in the `Login` table. After a configured threshold, `lockout_until` is set.
- **Password Hashing**: Passwords are saved using `password_hash()` and verified via `password_verify()`.

## Setup & Hosting Guide

### Local Development
1.  **Server**: Use XAMPP, WAMP, or MAMP (PHP 7.4+, MySQL 8.0+).
2.  **Deployment**: Place the project folder in your server's root directory (e.g., `htdocs/`).
3.  **Configuration**: Edit `includes/config.php` with your database credentials.

### GitHub Integration & Production Deployment
This project is a dynamic application (PHP + MySQL) and **cannot be hosted directly on GitHub Pages** (which is for static sites only). 

**Workflow for deployment:**
1.  **GitHub Storage**: Use GitHub as your primary code repository for version control and backup.
2.  **Hosting Platforms (InfinityFree, etc.)**:
    - **Direct Upload**: Upload the code via FTP (using software like FileZilla).
    - **Database Sync**: Use the phpMyAdmin tool in your host's control panel to import `sql/database_schema.sql` and `sql/data.sql`.
    - **Environment Configuration**: Always update `includes/config.php` on the server to match your production database credentials (provided by your hosting provider).
3.  **Deployment Workflow**:
    - Develop locally.
    - Push changes to your private GitHub repository (`git push`).
    - Sync the changes to your production server via FTP/File Manager.
