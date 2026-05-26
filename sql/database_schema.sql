-- University Portal Database Schema
-- This file contains the complete schema without any sample data.

-- Create database (run this separately if needed)
-- CREATE DATABASE IF NOT EXISTS university_portal;
-- USE university_portal;

-- Login table (base authentication for all users)
CREATE TABLE `Login` (
  `userID` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL UNIQUE,
  `password` varchar(255) NOT NULL,
  `userType` enum('Student','Faculty','Admin','StatStaff') NOT NULL,
  `failed_attempts` int(11) NOT NULL DEFAULT 0,
  `lockout_until` datetime DEFAULT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`userID`),
  KEY `idx_email` (`email`),
  KEY `idx_user_type` (`userType`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Student table
CREATE TABLE `Student` (
  `studentID` int(11) NOT NULL,
  `studentType` enum('Undergraduate','Graduate') NOT NULL,
  `year` int(11) DEFAULT NULL,
  `firstName` varchar(100) NOT NULL,
  `lastName` varchar(100) NOT NULL,
  `dateOfBirth` date DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `major` varchar(100) DEFAULT NULL,
  `gpa` decimal(3,2) DEFAULT 0.00,
  `totalCredits` int(11) DEFAULT 0,
  `advisorID` int(11) DEFAULT NULL,
  `holdStatus` tinyint(1) DEFAULT 0,
  `enrollmentStatus` enum('Active','Inactive','Graduated','Dismissed') DEFAULT 'Active',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`studentID`),
  FOREIGN KEY (`studentID`) REFERENCES `Login`(`userID`) ON DELETE CASCADE,
  FOREIGN KEY (`advisorID`) REFERENCES `Faculty`(`facultyID`) ON DELETE SET NULL,
  KEY `idx_student_type` (`studentType`),
  KEY `idx_enrollment_status` (`enrollmentStatus`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Faculty table
CREATE TABLE `Faculty` (
  `facultyID` int(11) NOT NULL,
  `office` varchar(16) NOT NULL,
  `specialty` varchar(255) DEFAULT NULL,
  `rank_` varchar(255) DEFAULT NULL,
  `facultyType` enum('FullTime','PartTime') NOT NULL,
  `firstName` varchar(100) NOT NULL,
  `lastName` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL UNIQUE,
  `phone` varchar(20) DEFAULT NULL,
  `departmentID` varchar(8) NOT NULL,
  `hireDate` date DEFAULT NULL,
  `salary` decimal(10,2) DEFAULT NULL,
  `status` enum('Active','Inactive','Retired') DEFAULT 'Active',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`facultyID`),
  FOREIGN KEY (`facultyID`) REFERENCES `Login`(`userID`) ON DELETE CASCADE,
  FOREIGN KEY (`departmentID`) REFERENCES `Department`(`departmentID`) ON DELETE CASCADE,
  KEY `idx_faculty_type` (`facultyType`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Department table
CREATE TABLE `Department` (
  `departmentID` varchar(8) NOT NULL,
  `departmentName` varchar(255) NOT NULL,
  `departmentHeadID` int(11) DEFAULT NULL,
  `building` varchar(100) DEFAULT NULL,
  `office` varchar(50) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `budget` decimal(12,2) DEFAULT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`departmentID`),
  FOREIGN KEY (`departmentHeadID`) REFERENCES `Faculty`(`facultyID`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Program table (Academic programs/majors)
CREATE TABLE `Program` (
  `programID` int(11) NOT NULL AUTO_INCREMENT,
  `programName` varchar(255) NOT NULL,
  `departmentID` varchar(8) NOT NULL,
  `programType` enum('Undergraduate','Graduate','Certificate') NOT NULL,
  `totalCredits` int(11) NOT NULL,
  `description` text DEFAULT NULL,
  `requirements` text DEFAULT NULL,
  `isActive` tinyint(1) DEFAULT 1,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`programID`),
  FOREIGN KEY (`departmentID`) REFERENCES `Department`(`departmentID`) ON DELETE CASCADE,
  KEY `idx_program_type` (`programType`),
  KEY `idx_active` (`isActive`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Course table
CREATE TABLE `Course` (
  `courseID` varchar(15) NOT NULL,
  `courseName` varchar(255) NOT NULL,
  `departmentID` varchar(8) NOT NULL,
  `courseDescription` varchar(255) DEFAULT NULL,
  `credits` int(11) NOT NULL,
  `courseType` enum('Undergraduate','Graduate') NOT NULL,
  `passingGrade` varchar(2) NOT NULL DEFAULT 'D',
  `prerequisites` text DEFAULT NULL,
  `isActive` tinyint(1) DEFAULT 1,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`courseID`),
  FOREIGN KEY (`departmentID`) REFERENCES `Department`(`departmentID`) ON DELETE CASCADE,
  KEY `idx_course_type` (`courseType`),
  KEY `idx_active` (`isActive`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- CourseSection table (specific sections of courses)
CREATE TABLE `CourseSection` (
  `CRN` varchar(25) NOT NULL,
  `courseID` varchar(15) NOT NULL,
  `semester` varchar(20) NOT NULL,
  `year` int(11) NOT NULL,
  `instructorID` int(11) DEFAULT NULL,
  `maxEnrollment` int(11) NOT NULL DEFAULT 30,
  `currentEnrollment` int(11) NOT NULL DEFAULT 0,
  `schedule` varchar(100) DEFAULT NULL,
  `location` varchar(100) DEFAULT NULL,
  `startTime` time DEFAULT NULL,
  `endTime` time DEFAULT NULL,
  `days` varchar(10) DEFAULT NULL,
  `sectionType` enum('Lecture','Lab','Seminar','IndependentStudy') DEFAULT 'Lecture',
  `isActive` tinyint(1) DEFAULT 1,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`CRN`),
  FOREIGN KEY (`courseID`) REFERENCES `Course`(`courseID`) ON DELETE CASCADE,
  FOREIGN KEY (`instructorID`) REFERENCES `Faculty`(`facultyID`) ON DELETE SET NULL,
  KEY `idx_semester_year` (`semester`, `year`),
  KEY `idx_instructor` (`instructorID`),
  KEY `idx_active` (`isActive`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Enrollment table
CREATE TABLE `Enrollment` (
  `enrollmentID` int(11) NOT NULL AUTO_INCREMENT,
  `studentID` int(11) NOT NULL,
  `CRN` varchar(25) NOT NULL,
  `enrollmentDate` date DEFAULT CURRENT_DATE,
  `grade` varchar(2) DEFAULT NULL,
  `status` enum('Enrolled','Completed','Dropped','Withdrawn') DEFAULT 'Enrolled',
  `attendance` decimal(5,2) DEFAULT 100.00,
  `midtermGrade` varchar(2) DEFAULT NULL,
  `finalGrade` varchar(2) DEFAULT NULL,
  `qualityPoints` int(11) DEFAULT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`enrollmentID`),
  UNIQUE KEY `unique_enrollment` (`studentID`, `CRN`),
  FOREIGN KEY (`studentID`) REFERENCES `Student`(`studentID`) ON DELETE CASCADE,
  FOREIGN KEY (`CRN`) REFERENCES `CourseSection`(`CRN`) ON DELETE CASCADE,
  KEY `idx_student` (`studentID`),
  KEY `idx_crn` (`CRN`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Admin table
CREATE TABLE `Admin` (
  `adminID` int(11) NOT NULL,
  `adminType` int(11) NOT NULL,
  `firstName` varchar(100) NOT NULL,
  `lastName` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL UNIQUE,
  `phone` varchar(20) DEFAULT NULL,
  `departmentID` varchar(8) DEFAULT NULL,
  `permissions` text DEFAULT NULL,
  `isSuperAdmin` tinyint(1) DEFAULT 0,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`adminID`),
  FOREIGN KEY (`adminID`) REFERENCES `Login`(`userID`) ON DELETE CASCADE,
  FOREIGN KEY (`departmentID`) REFERENCES `Department`(`departmentID`) ON DELETE SET NULL,
  KEY `idx_admin_type` (`adminType`),
  KEY `idx_super_admin` (`isSuperAdmin`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- PasswordReset table (for password reset functionality)
CREATE TABLE `PasswordReset` (
  `resetID` int(11) NOT NULL AUTO_INCREMENT,
  `userID` int(11) NOT NULL,
  `resetToken` varchar(255) NOT NULL UNIQUE,
  `expiryTime` datetime NOT NULL,
  `isUsed` tinyint(1) DEFAULT 0,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`resetID`),
  FOREIGN KEY (`userID`) REFERENCES `Login`(`userID`) ON DELETE CASCADE,
  KEY `idx_token` (`resetToken`),
  KEY `idx_expiry` (`expiryTime`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- StudentHold table (for registration holds)
CREATE TABLE `StudentHold` (
  `holdID` int(11) NOT NULL AUTO_INCREMENT,
  `studentID` int(11) NOT NULL,
  `holdType` enum('Financial','Academic','Disciplinary','Administrative') NOT NULL,
  `holdReason` text NOT NULL,
  `holdDate` date DEFAULT CURRENT_DATE,
  `releaseDate` date DEFAULT NULL,
  `isActive` tinyint(1) DEFAULT 1,
  `createdBy` int(11) NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`holdID`),
  FOREIGN KEY (`studentID`) REFERENCES `Student`(`studentID`) ON DELETE CASCADE,
  FOREIGN KEY (`createdBy`) REFERENCES `Admin`(`adminID`) ON DELETE CASCADE,
  KEY `idx_student_hold` (`studentID`, `isActive`),
  KEY `idx_hold_type` (`holdType`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Attendance table (for faculty to track attendance)
CREATE TABLE `Attendance` (
  `attendanceID` int(11) NOT NULL AUTO_INCREMENT,
  `enrollmentID` int(11) NOT NULL,
  `classDate` date NOT NULL,
  `status` enum('Present','Absent','Late','Excused') DEFAULT 'Present',
  `notes` varchar(255) DEFAULT NULL,
  `recordedBy` int(11) NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`attendanceID`),
  UNIQUE KEY `unique_attendance` (`enrollmentID`, `classDate`),
  FOREIGN KEY (`enrollmentID`) REFERENCES `Enrollment`(`enrollmentID`) ON DELETE CASCADE,
  FOREIGN KEY (`recordedBy`) REFERENCES `Faculty`(`facultyID`) ON DELETE CASCADE,
  KEY `idx_enrollment` (`enrollmentID`),
  KEY `idx_class_date` (`classDate`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- AuditLog table (for tracking system activities)
CREATE TABLE `AuditLog` (
  `logID` int(11) NOT NULL AUTO_INCREMENT,
  `userID` int(11) NOT NULL,
  `userType` enum('Student','Faculty','Admin','StatStaff') NOT NULL,
  `action` varchar(255) NOT NULL,
  `tableName` varchar(100) DEFAULT NULL,
  `recordID` int(11) DEFAULT NULL,
  `oldValues` text DEFAULT NULL,
  `newValues` text DEFAULT NULL,
  `ipAddress` varchar(45) DEFAULT NULL,
  `userAgent` text DEFAULT NULL,
  `timestamp` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`logID`),
  KEY `idx_user` (`userID`, `userType`),
  KEY `idx_action` (`action`),
  KEY `idx_timestamp` (`timestamp`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;