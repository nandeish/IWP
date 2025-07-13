// Enhanced JavaScript with authentication, role-based access, and interactive features

// User authentication and session management
let currentUser = null;
let userRole = null;

// User roles and permissions
const ROLES = {
  STUDENT: 'student',
  FACULTY: 'faculty',
  ADMIN: 'admin',
  GUEST: 'guest'
};

const PERMISSIONS = {
  [ROLES.GUEST]: ['view_home', 'view_academics', 'view_labs'],
  [ROLES.STUDENT]: ['view_home', 'view_academics', 'view_labs', 'mark_attendance', 'view_projects', 'view_faculty_directory', 'view_grades'],
  [ROLES.FACULTY]: ['view_home', 'view_academics', 'view_labs', 'manage_attendance', 'manage_projects', 'view_faculty_directory', 'view_student_directory', 'manage_grades', 'view_analytics'],
  [ROLES.ADMIN]: ['view_home', 'view_academics', 'view_labs', 'manage_attendance', 'manage_projects', 'view_faculty_directory', 'view_student_directory', 'manage_grades', 'view_analytics', 'manage_users', 'manage_system']
};

// Sample user database (in real app, this would be server-side)
const USERS = {
  'student@college.edu': { password: 'student123', role: ROLES.STUDENT, name: 'Aakash Kumar', id: 'STU001' },
  'faculty@college.edu': { password: 'faculty123', role: ROLES.FACULTY, name: 'Dr. Faculty Member', id: 'FAC001' },
  'admin@college.edu': { password: 'admin123', role: ROLES.ADMIN, name: 'Admin User', id: 'ADM001' }
};

// Authentication functions
function login(email, password) {
  const user = USERS[email];
  if (user && user.password === password) {
    currentUser = { email, ...user };
    userRole = user.role;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('userRole', userRole);
    return true;
  }
  return false;
}

function logout() {
  currentUser = null;
  userRole = null;
  localStorage.removeItem('currentUser');
  localStorage.removeItem('userRole');
  window.location.href = 'index.html';
}

function isLoggedIn() {
  return currentUser !== null;
}

function hasPermission(permission) {
  if (!userRole) return false;
  return PERMISSIONS[userRole]?.includes(permission) || false;
}

function checkAuth(requiredRole) {
  if (!isLoggedIn()) {
    alert('Please login to access this page.');
    window.location.href = 'login.html';
    return false;
  }
  if (userRole !== requiredRole && userRole !== ROLES.ADMIN) {
    alert('Access denied. You do not have permission to view this page.');
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

// Initialize user session
function initializeSession() {
  const savedUser = localStorage.getItem('currentUser');
  const savedRole = localStorage.getItem('userRole');
  
  if (savedUser && savedRole) {
    currentUser = JSON.parse(savedUser);
    userRole = savedRole;
    updateNavigation();
    loadRoleBasedContent();
  } else {
    // Clear any existing session data
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
    currentUser = null;
    userRole = null;
    updateNavigation();
  }
}

// Update navigation based on user role
function updateNavigation() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  // Clear existing navigation
  navLinks.innerHTML = '';

  // Add home link
  navLinks.innerHTML += `
    <li><a href="index.html" aria-label="Home"><i class="fas fa-home"></i> Home</a></li>
  `;

  // Add academics dropdown
  navLinks.innerHTML += `
    <li class="dropdown">
      <a href="#" aria-label="Academics dropdown" aria-expanded="false">
        <i class="fas fa-graduation-cap"></i> Academics <i class="fas fa-caret-down"></i>
      </a>
      <div class="dropdown-content">
        <a href="academics.html"><i class="fas fa-book"></i> Courses</a>
        <a href="labs.html"><i class="fas fa-flask"></i> Lab Info</a>
        ${hasPermission('view_projects') ? '<a href="projects.html"><i class="fas fa-project-diagram"></i> Project Tracking</a>' : ''}
      </div>
    </li>
  `;

  // Add role-specific links
  if (hasPermission('mark_attendance') || hasPermission('manage_attendance')) {
    navLinks.innerHTML += `
      <li><a href="attendance.html" aria-label="Attendance"><i class="fas fa-clipboard-check"></i> Attendance</a></li>
    `;
  }

  if (hasPermission('view_faculty_directory') || hasPermission('view_student_directory')) {
    navLinks.innerHTML += `
      <li><a href="directory.html" aria-label="Directory"><i class="fas fa-address-book"></i> Directory</a></li>
    `;
  }

  if (hasPermission('view_analytics')) {
    navLinks.innerHTML += `
      <li><a href="analytics.html" aria-label="Analytics"><i class="fas fa-chart-bar"></i> Analytics</a></li>
    `;
  }

  if (hasPermission('manage_users')) {
    navLinks.innerHTML += `
      <li><a href="admin.html" aria-label="Admin"><i class="fas fa-cog"></i> Admin</a></li>
    `;
  }

  // Add user menu
  if (isLoggedIn()) {
    navLinks.innerHTML += `
      <li class="dropdown">
        <a href="#" aria-label="User menu" aria-expanded="false">
          <i class="fas fa-user-circle"></i> ${currentUser.name} <i class="fas fa-caret-down"></i>
        </a>
        <div class="dropdown-content">
          <a href="dashboard.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
          <a href="profile.html"><i class="fas fa-user-edit"></i> Profile</a>
          <a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>
      </li>
    `;
  } else {
    navLinks.innerHTML += `
      <li><a href="login.html" aria-label="Login"><i class="fas fa-user"></i> Login</a></li>
    `;
  }

  // Reinitialize dropdowns
  initializeDropdowns();
}

// Load role-based content
function loadRoleBasedContent() {
  const currentPage = window.location.pathname.split('/').pop();
  
  switch (currentPage) {
    case 'attendance.html':
      loadAttendanceContent();
      break;
    case 'projects.html':
      loadProjectsContent();
      break;
    case 'directory.html':
      loadDirectoryContent();
      break;
    case 'dashboard.html':
      loadDashboardContent();
      break;
    case 'analytics.html':
      loadAnalyticsContent();
      break;
    case 'admin.html':
      loadAdminContent();
      break;
  }
}

// Role-based content loaders
function loadAttendanceContent() {
  if (!checkAuth()) return;
  
  const main = document.querySelector('main');
  if (!main) return;

  if (userRole === ROLES.STUDENT) {
    main.innerHTML = `
      <section class="about-dept">
        <h2><i class="fas fa-clipboard-check"></i> My Attendance</h2>
        <div class="stats-container">
          <div class="stat-item">
            <span class="stat-number">85%</span>
            <span class="stat-label">Attendance Rate</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">12</span>
            <span class="stat-label">Classes Attended</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">2</span>
            <span class="stat-label">Classes Missed</span>
          </div>
        </div>
        <div class="attendance-form">
          <h3>Mark Today's Attendance</h3>
          <button onclick="markMyAttendance()" class="attendance-btn">
            <i class="fas fa-check"></i> Mark Present
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th><i class="fas fa-calendar"></i> Date</th>
              <th><i class="fas fa-clock"></i> Time</th>
              <th><i class="fas fa-book"></i> Subject</th>
              <th><i class="fas fa-status"></i> Status</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>2025-01-15</td><td>10:00 AM</td><td>AI Fundamentals</td><td><span class="status present">Present</span></td></tr>
            <tr><td>2025-01-14</td><td>10:00 AM</td><td>AI Fundamentals</td><td><span class="status present">Present</span></td></tr>
            <tr><td>2025-01-13</td><td>10:00 AM</td><td>AI Fundamentals</td><td><span class="status absent">Absent</span></td></tr>
          </tbody>
        </table>
      </section>
    `;
  } else if (userRole === ROLES.FACULTY || userRole === ROLES.ADMIN) {
    main.innerHTML = `
      <section class="about-dept">
        <h2><i class="fas fa-clipboard-check"></i> Attendance Management</h2>
        <div class="stats-container">
          <div class="stat-item">
            <span class="stat-number">45</span>
            <span class="stat-label">Total Students</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">42</span>
            <span class="stat-label">Present Today</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">93%</span>
            <span class="stat-label">Attendance Rate</span>
          </div>
        </div>
        <div class="attendance-controls">
          <button onclick="markAllPresent()" class="btn-primary">
            <i class="fas fa-check-double"></i> Mark All Present
          </button>
          <button onclick="generateReport()" class="btn-secondary">
            <i class="fas fa-file-export"></i> Generate Report
          </button>
        </div>
        <table id="attendanceTable">
          <thead>
            <tr>
              <th><i class="fas fa-user"></i> Student Name</th>
              <th><i class="fas fa-id-card"></i> ID</th>
              <th><i class="fas fa-clock"></i> Time</th>
              <th><i class="fas fa-status"></i> Status</th>
              <th><i class="fas fa-actions"></i> Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Aakash Kumar</td>
              <td>STU001</td>
              <td>10:05 AM</td>
              <td><span class="status present">Present</span></td>
              <td><button onclick="toggleAttendance(this)" class="btn-small">Mark Absent</button></td>
            </tr>
            <tr>
              <td>Divya Raj</td>
              <td>STU002</td>
              <td>10:02 AM</td>
              <td><span class="status present">Present</span></td>
              <td><button onclick="toggleAttendance(this)" class="btn-small">Mark Absent</button></td>
            </tr>
            <tr>
              <td>Rahul Sharma</td>
              <td>STU003</td>
              <td>-</td>
              <td><span class="status absent">Absent</span></td>
              <td><button onclick="toggleAttendance(this)" class="btn-small">Mark Present</button></td>
            </tr>
          </tbody>
        </table>
      </section>
    `;
  }
}

function loadProjectsContent() {
  if (!checkAuth()) return;
  
  const main = document.querySelector('main');
  if (!main) return;

  if (userRole === ROLES.STUDENT) {
    main.innerHTML = `
      <section class="about-dept">
        <h2><i class="fas fa-project-diagram"></i> My Projects</h2>
        <div class="stats-container">
          <div class="stat-item">
            <span class="stat-number">3</span>
            <span class="stat-label">Active Projects</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">85%</span>
            <span class="stat-label">Average Grade</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">2</span>
            <span class="stat-label">Completed</span>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th><i class="fas fa-project-diagram"></i> Project Title</th>
              <th><i class="fas fa-user"></i> Supervisor</th>
              <th><i class="fas fa-calendar"></i> Due Date</th>
              <th><i class="fas fa-status"></i> Status</th>
              <th><i class="fas fa-actions"></i> Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chatbot Development</td>
              <td>Dr. Meera Nair</td>
              <td>2025-02-15</td>
              <td><span class="status in-progress">In Progress</span></td>
              <td><button onclick="viewProject('CHAT001')" class="btn-small">View</button></td>
            </tr>
            <tr>
              <td>Data Analysis Project</td>
              <td>Prof. Rahul S</td>
              <td>2025-01-30</td>
              <td><span class="status completed">Completed</span></td>
              <td><button onclick="viewProject('DATA001')" class="btn-small">View</button></td>
            </tr>
          </tbody>
        </table>
      </section>
    `;
  } else if (userRole === ROLES.FACULTY || userRole === ROLES.ADMIN) {
    main.innerHTML = `
      <section class="about-dept">
        <h2><i class="fas fa-project-diagram"></i> Project Management</h2>
        <div class="stats-container">
          <div class="stat-item">
            <span class="stat-number">15</span>
            <span class="stat-label">Total Projects</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">8</span>
            <span class="stat-label">In Progress</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">7</span>
            <span class="stat-label">Completed</span>
          </div>
        </div>
        <div class="project-controls">
          <button onclick="createNewProject()" class="btn-primary">
            <i class="fas fa-plus"></i> Create New Project
          </button>
          <button onclick="exportProjects()" class="btn-secondary">
            <i class="fas fa-file-export"></i> Export Data
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th><i class="fas fa-project-diagram"></i> Project Title</th>
              <th><i class="fas fa-user"></i> Student</th>
              <th><i class="fas fa-calendar"></i> Due Date</th>
              <th><i class="fas fa-status"></i> Status</th>
              <th><i class="fas fa-grade"></i> Grade</th>
              <th><i class="fas fa-actions"></i> Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chatbot for Campus</td>
              <td>Deepak R</td>
              <td>2025-02-15</td>
              <td><span class="status in-progress">In Progress</span></td>
              <td>-</td>
              <td>
                <button onclick="editProject('CHAT001')" class="btn-small">Edit</button>
                <button onclick="gradeProject('CHAT001')" class="btn-small">Grade</button>
              </td>
            </tr>
            <tr>
              <td>Face Recognition Attendance</td>
              <td>Sneha M</td>
              <td>2025-01-20</td>
              <td><span class="status completed">Completed</span></td>
              <td>A+</td>
              <td>
                <button onclick="viewProject('FACE001')" class="btn-small">View</button>
                <button onclick="editGrade('FACE001')" class="btn-small">Edit Grade</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    `;
  }
}

function loadDirectoryContent() {
  if (!checkAuth()) return;
  
  const main = document.querySelector('main');
  if (!main) return;

  const isFaculty = userRole === ROLES.FACULTY || userRole === ROLES.ADMIN;
  
  main.innerHTML = `
    <section class="about-dept">
      <h2><i class="fas fa-address-book"></i> Faculty & Student Directory</h2>
      <div class="directory-controls">
        <input type="text" id="searchInput" onkeyup="searchDirectory()" placeholder="Search for names, roles, or departments..." class="search-input"/>
        ${isFaculty ? '<button onclick="exportDirectory()" class="btn-secondary"><i class="fas fa-file-export"></i> Export</button>' : ''}
      </div>
      <table id="directoryTable">
        <thead>
          <tr>
            <th><i class="fas fa-user"></i> Name</th>
            <th><i class="fas fa-id-card"></i> ID</th>
            <th><i class="fas fa-user-tag"></i> Role</th>
            <th><i class="fas fa-envelope"></i> Email</th>
            <th><i class="fas fa-phone"></i> Phone</th>
            ${isFaculty ? '<th><i class="fas fa-actions"></i> Actions</th>' : ''}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Dr. Meera Nair</td>
            <td>FAC001</td>
            <td><span class="role faculty">Professor</span></td>
            <td>meera@college.edu</td>
            <td>+91-98765-43210</td>
            ${isFaculty ? '<td><button onclick="contactUser(\'FAC001\')" class="btn-small">Contact</button></td>' : ''}
          </tr>
          <tr>
            <td>Rahul S</td>
            <td>FAC002</td>
            <td><span class="role faculty">Assistant Professor</span></td>
            <td>rahul.s@college.edu</td>
            <td>+91-98765-43211</td>
            ${isFaculty ? '<td><button onclick="contactUser(\'FAC002\')" class="btn-small">Contact</button></td>' : ''}
          </tr>
          <tr>
            <td>Aakash Kumar</td>
            <td>STU001</td>
            <td><span class="role student">Student</span></td>
            <td>aakash.k@college.edu</td>
            <td>+91-98765-43212</td>
            ${isFaculty ? '<td><button onclick="viewStudent(\'STU001\')" class="btn-small">View Details</button></td>' : ''}
          </tr>
          <tr>
            <td>Divya Raj</td>
            <td>STU002</td>
            <td><span class="role student">Student</span></td>
            <td>divya.r@college.edu</td>
            <td>+91-98765-43213</td>
            ${isFaculty ? '<td><button onclick="viewStudent(\'STU002\')" class="btn-small">View Details</button></td>' : ''}
          </tr>
        </tbody>
      </table>
    </section>
  `;
}

// Enhanced attendance toggle with role-based functionality
function toggleAttendance(button) {
  const isPresent = button.classList.contains('present');
  
  if (isPresent) {
    button.classList.remove('present');
    button.textContent = 'Mark Present';
    button.style.background = 'linear-gradient(45deg, #0074D9, #0056b3)';
    button.style.animation = 'bounce 0.6s ease';
  } else {
    button.classList.add('present');
    button.textContent = 'Present';
    button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
    button.style.animation = 'bounce 0.6s ease';
  }
  
  // Remove animation after it completes
  setTimeout(() => {
    button.style.animation = '';
  }, 600);
}

// Enhanced directory search with smooth animations
function searchDirectory() {
  const input = document.getElementById("searchInput")?.value.toUpperCase();
  const table = document.getElementById("directoryTable");
  if (!input || !table) return;
  
  const tr = table.getElementsByTagName("tr");
  let visibleCount = 0;

  for (let i = 1; i < tr.length; i++) {
    const td = tr[i].getElementsByTagName("td")[0]; 
    if (td) {
      const txtValue = td.textContent || td.innerText;
      const shouldShow = txtValue.toUpperCase().indexOf(input) > -1;
      
      if (shouldShow) {
        tr[i].style.display = "";
        tr[i].style.animation = "slideIn 0.3s ease";
        visibleCount++;
      } else {
        tr[i].style.display = "none";
      }
    }
  }
  
  // Show/hide no results message
  const noResults = document.getElementById("noResults");
  if (noResults) {
    if (visibleCount === 0) {
      noResults.style.display = "block";
      noResults.style.animation = "fadeIn 0.3s ease";
    } else {
      noResults.style.display = "none";
    }
  }
}

// Carousel with enhanced animations
let slideIndex = 0;
const showSlides = () => {
  const slides = document.getElementsByClassName("slides");
  const dots = document.getElementsByClassName("dot");
  if (slides.length === 0 || dots.length === 0) return;
  
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    slides[i].style.opacity = "0";
    slides[i].style.transform = "scale(0.95)";
    if (dots[i]) dots[i].classList.remove("active");
  }
  
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  
  const currentSlide = slides[slideIndex-1];
  const currentDot = dots[slideIndex-1];
  
  if (currentSlide) {
    currentSlide.style.display = "block";
    // Smooth fade in animation
    setTimeout(() => {
      currentSlide.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      currentSlide.style.opacity = "1";
      currentSlide.style.transform = "scale(1)";
    }, 50);
  }
  
  if (currentDot) {
    currentDot.classList.add("active");
    // Add pulse animation to active dot
    currentDot.style.animation = "pulse 0.6s ease-in-out";
    setTimeout(() => {
      currentDot.style.animation = "";
    }, 600);
  }
  
  setTimeout(showSlides, 5000); 
};

// Add pulse animation for dots
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0%, 100% { transform: scale(1.3); }
    50% { transform: scale(1.5); }
  }
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-10px);
    }
    60% {
      transform: translateY(-5px);
    }
  }
  
  .status {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.9em;
    font-weight: 500;
  }
  
  .status.present {
    background: rgba(40, 167, 69, 0.2);
    color: #28a745;
  }
  
  .status.absent {
    background: rgba(220, 53, 69, 0.2);
    color: #dc3545;
  }
  
  .status.in-progress {
    background: rgba(255, 193, 7, 0.2);
    color: #ffc107;
  }
  
  .status.completed {
    background: rgba(40, 167, 69, 0.2);
    color: #28a745;
  }
  
  .role {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.9em;
    font-weight: 500;
  }
  
  .role.faculty {
    background: rgba(13, 110, 253, 0.2);
    color: #0d6efd;
  }
  
  .role.student {
    background: rgba(25, 135, 84, 0.2);
    color: #198754;
  }
  
  .btn-primary, .btn-secondary, .btn-small {
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
  }
  
  .btn-primary {
    background: linear-gradient(45deg, #ffd700, #ffed4e);
    color: #1a1a1a;
  }
  
  .btn-secondary {
    background: linear-gradient(45deg, #6c757d, #495057);
    color: white;
  }
  
  .btn-small {
    padding: 4px 8px;
    font-size: 0.8em;
  }
  
  .attendance-btn {
    padding: 12px 24px;
    background: linear-gradient(45deg, #28a745, #20c997);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .attendance-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
  }
  
  .search-input {
    padding: 10px 15px;
    border: 2px solid rgba(255, 215, 0, 0.2);
    border-radius: 8px;
    background: rgba(34, 34, 34, 0.8);
    color: #f5f5dc;
    font-size: 1em;
    width: 300px;
    margin-right: 10px;
  }
  
  .directory-controls, .project-controls, .attendance-controls {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    align-items: center;
  }
`;
document.head.appendChild(style);

// Initialize carousel if it exists
if (document.getElementsByClassName("carousel").length > 0) {
  showSlides();
}

// Enhanced dropdown functionality
function initializeDropdowns() {
  const dropdowns = document.querySelectorAll('.dropdown');
  
  dropdowns.forEach(dropdown => {
    const dropdownContent = dropdown.querySelector('.dropdown-content');
    const dropdownToggle = dropdown.querySelector('a');
    
    // Handle click events for mobile
    dropdownToggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = dropdownContent.style.display === 'block';
      
      // Close all other dropdowns
      document.querySelectorAll('.dropdown-content').forEach(content => {
        content.style.display = 'none';
        content.style.opacity = '0';
        content.style.transform = 'translateY(-10px)';
      });
      
      // Toggle current dropdown
      if (!isOpen) {
        dropdownContent.style.display = 'block';
        setTimeout(() => {
          dropdownContent.style.opacity = '1';
          dropdownContent.style.transform = 'translateY(0)';
        }, 10);
      }
    });
    
    // Handle keyboard navigation
    dropdownToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dropdownToggle.click();
      }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdownContent.style.display = 'none';
        dropdownContent.style.opacity = '0';
        dropdownContent.style.transform = 'translateY(-10px)';
      }
    });
    
    // Handle dropdown item clicks
    const dropdownItems = dropdownContent.querySelectorAll('a');
    dropdownItems.forEach(item => {
      item.addEventListener('click', () => {
        // Allow the link to work normally
        // The dropdown will close naturally when navigating
      });
    });
  });
}

// Smooth scroll to sections
function smoothScrollTo(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Add loading animations for images
function addImageLoadingAnimations() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.classList.add('loaded');
    });
    
    if (img.complete) {
      img.classList.add('loaded');
    }
  });
}

// Add hover effects to cards
function addCardHoverEffects() {
  const cards = document.querySelectorAll('.card, .faculty-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
}

// Add typing effect to headings
function addTypingEffect() {
  const headings = document.querySelectorAll('h2');
  headings.forEach(heading => {
    const text = heading.textContent;
    heading.textContent = '';
    heading.style.borderRight = '2px solid #ffd700';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heading.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      } else {
        heading.style.borderRight = 'none';
      }
    };
    
    // Start typing effect when element comes into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          typeWriter();
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(heading);
  });
}

// Add parallax effect to background
function addParallaxEffect() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body::before');
    if (parallax) {
      const speed = scrolled * 0.5;
      parallax.style.transform = `translateY(${speed}px)`;
    }
  });
}

// Add form validation with animations
function enhanceFormValidation() {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.value.trim() === '') {
          this.style.borderColor = '#dc3545';
          this.style.animation = 'shake 0.5s ease';
        } else {
          this.style.borderColor = '#28a745';
        }
      });
      
      input.addEventListener('input', function() {
        this.style.animation = '';
        if (this.value.trim() !== '') {
          this.style.borderColor = '#ffd700';
        }
      });
    });
  });
}

// Add shake animation for validation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);

// Add smooth reveal animations for sections
function addRevealAnimations() {
  const sections = document.querySelectorAll('section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  sections.forEach(section => {
    observer.observe(section);
  });
}

// Add floating action button for quick navigation
function addFloatingActionButton() {
  const fab = document.createElement('div');
  fab.innerHTML = `
    <button id="fab-button" onclick="scrollToTop()" style="
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(45deg, #ffd700, #ffed4e);
      border: none;
      color: #1a1a1a;
      font-size: 24px;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(255, 215, 0, 0.3);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 1000;
      display: none;
    ">
      ↑
    </button>
  `;
  document.body.appendChild(fab);
  
  // Show/hide FAB based on scroll position
  window.addEventListener('scroll', () => {
    const fabButton = document.getElementById('fab-button');
    if (window.pageYOffset > 300) {
      fabButton.style.display = 'block';
      fabButton.style.animation = 'fadeIn 0.3s ease';
    } else {
      fabButton.style.display = 'none';
    }
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Add keyboard navigation
function addKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Close any open dropdowns
      const dropdowns = document.querySelectorAll('.dropdown-content');
      dropdowns.forEach(dropdown => {
        dropdown.style.display = 'none';
        dropdown.style.opacity = '0';
        dropdown.style.transform = 'translateY(-10px)';
      });
    }
  });
}

// Add loading screen
function addLoadingScreen() {
  const loader = document.createElement('div');
  loader.innerHTML = `
    <div id="loader" style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      transition: opacity 0.5s ease;
    ">
      <div style="
        width: 50px;
        height: 50px;
        border: 3px solid rgba(255, 215, 0, 0.3);
        border-top: 3px solid #ffd700;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      "></div>
    </div>
  `;
  
  const spinStyle = document.createElement('style');
  spinStyle.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(spinStyle);
  
  document.body.appendChild(loader);
  
  // Hide loader after page loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('loader');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.remove();
        }, 500);
      }
    }, 1000);
  });
}

// Initialize all enhancements when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeSession(); // Initialize user session first
  initializeDropdowns();
  addImageLoadingAnimations();
  addCardHoverEffects();
  addTypingEffect();
  addParallaxEffect();
  enhanceFormValidation();
  addRevealAnimations();
  addFloatingActionButton();
  addKeyboardNavigation();
  addLoadingScreen();
});

// Add smooth transitions for all interactive elements
document.addEventListener('DOMContentLoaded', function() {
  const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
  interactiveElements.forEach(element => {
    element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});
