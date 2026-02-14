# SchedulSync - Timetable and Leave Management System

SchedulSync is a role-based timetable and leave management system designed for educational institutions. The system allows administrators to manage teacher schedules, process leave requests, and automatically adjust lectures based on availability, workload, and subject priority.

------------------------------------------------------------

## Overview

SchedulSync ensures smooth academic scheduling by centralizing timetable management under the admin role while allowing teachers to request leave and track approval status. The system intelligently handles lecture adjustments to maintain schedule continuity.

------------------------------------------------------------

## Key Features

Role-Based Access
- Admin and Teacher roles
- Secure authentication using JWT
- Protected routes using middleware

Admin Functionalities
- Create and manage teacher timetables
- Full control over schedule editing
- View and manage leave requests
- Approve or reject leave based on lecture adjustment feasibility
- Automatically assign adjusted lectures

Teacher Functionalities
- View personal timetable
- Apply for leave with specific date and subject
- Track leave request status (Pending / Approved / Rejected)
- View adjusted lectures assigned
- Accept available adjustment requests when possible

------------------------------------------------------------

## Leave Adjustment Logic

When a teacher applies for leave:

1. Request appears in the admin dashboard.
2. Admin checks if lectures can be adjusted.
3. Replacement teacher selection priority:
   - Teacher who is free in that time slot
   - Teacher with lowest lecture load
   - Teacher teaching the same subject
4. Adjustment request is sent individually for each lecture.
5. If approved, lecture is automatically added to the replacement teacher's timetable.
6. Updated schedule is reflected in the teacher dashboard.

If adjustment is not possible, leave request is rejected.

------------------------------------------------------------

## Tech Stack

Backend
- Node.js
- Express.js

Frontend
- EJS (View Engine)
- HTML
- CSS
- JavaScript

Authentication
- JWT (JSON Web Token)

Database
- MongoDB

------------------------------------------------------------

## Project Structure

- MVC-based architecture
- Separate routes for admin and teacher
- Middleware-based authentication and authorization
- Views folder for dynamic rendering using EJS
- Modular controllers for timetable and leave management

------------------------------------------------------------

## Installation

1. Clone the repository

git clone https://github.com/yourusername/schedulsync.git

2. Navigate to project folder

cd schedulsync

3. Install dependencies

npm install

4. Create a .env file

PORT=your_port
MONGODB_URL=your_database_url
JWT_SECRET=your_secret_key

5. Start the server

npm start

------------------------------------------------------------

## Learning Outcomes

This project demonstrates:

- Role-based access control implementation
- Complex business logic handling
- Dynamic timetable adjustment system
- JWT authentication and protected routing
- Automated schedule updates
- Admin dashboard management
- Leave workflow management

------------------------------------------------------------

## Future Improvements

- Email notifications for leave approval/rejection
- Real-time updates using WebSockets
- Timetable export as PDF
- Conflict detection optimization
- UI/UX enhancements
- Deployment with Docker and cloud hosting

------------------------------------------------------------

## Developer

Muskan Verma  
Master of Computer Applications  
Backend Developer