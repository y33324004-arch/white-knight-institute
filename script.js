/* =================================
   WHITE KNIGHT INSTITUTE
   JavaScript
================================= */

/* ===== 1. Courses Data ===== */
const courses = [
  {
    name: "English",
    type: "lang",
    symbol: "Hello",
    duration: "12 Weeks",
    level: "Beginner to Intermediate",
    description: "Improve your speaking, listening, reading, and writing skills."
  },
  {
    name: "French",
    type: "lang",
    symbol: "Bonjour",
    duration: "8 Weeks",
    level: "Beginner",
    description: "Learn French through everyday expressions and simple conversations."
  },
  {
    name: "Spanish",
    type: "lang",
    symbol: "¡Hola!",
    duration: "8 Weeks",
    level: "Beginner",
    description: "Explore Spanish vocabulary and useful everyday conversations."
  },
  {
    name: "Japanese",
    type: "lang",
    symbol: "こんにちは",
    duration: "12 Weeks",
    level: "Beginner",
    description: "Discover Japanese greetings, writing, and everyday expressions."
  },
  {
    name: "Web Development",
    type: "train",
    symbol: "<>",
    duration: "10 Weeks",
    level: "Beginner",
    description: "Build your first websites using HTML and CSS."
  },
  {
    name: "Graphic Design",
    type: "train",
    symbol: "Design",
    duration: "8 Weeks",
    level: "Beginner",
    description: "Explore colors, typography, and create your first visual designs."
  }
];

/* ===== 2. Page Navigation ===== */
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav");
const menu = document.querySelector(".menu");
const links = document.querySelector(".links");

function showPage(pageName) {
  pages.forEach(function(page) {
    if (page.id === pageName) {
      page.classList.remove("hidden");
    } else {
      page.classList.add("hidden");
    }
  });

  navButtons.forEach(function(button) {
    button.classList.remove("on");
    if (button.dataset.page === pageName) {
      button.classList.add("on");
    }
  });

  // Close mobile menu after navigation
  links.classList.remove("open");
}

// Navigation buttons
document.querySelectorAll("[data-page]").forEach(function(button) {
  button.addEventListener("click", function() {
    showPage(button.dataset.page);
  });
});

/* ===== 3. Mobile Menu ===== */
menu.addEventListener("click", function() {
  links.classList.toggle("open");
});

/* ===== 4. Display Courses ===== */
const courseList = document.getElementById("course-list");

function displayCourses(courseType) {
  courseList.innerHTML = "";

  courses.forEach(function(course) {
    if (courseType === "all" || course.type === courseType) {
      courseList.innerHTML += `
        <article class="card">
          <div class="course-word">${course.symbol}</div>
          <h3>${course.name}</h3>
          <p>${course.description}</p>
          <div class="course-details">
            <span class="course-badge">${course.level}</span>
            <span class="course-badge">${course.duration}</span>
          </div>
          <button class="course-register" data-course="${course.name}">
            Register
          </button>
        </article>
      `;
    }
  });

  // Register button inside each course card
  document.querySelectorAll(".course-register").forEach(function(button) {
    button.addEventListener("click", function() {
      showPage("register");
      courseSelect.value = button.dataset.course;
    });
  });
}

// Display all courses initially
displayCourses("all");

/* ===== 5. Course Filters ===== */
const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    filterButtons.forEach(function(item) {
      item.classList.remove("on");
    });
    button.classList.add("on");
    displayCourses(button.dataset.type);
  });
});

/* ===== 6. Course Finder ===== */
const goalButtons = document.querySelectorAll(".goal");
const suggestion = document.getElementById("suggestion");
const pick = document.querySelector(".pick");
const takeButton = document.getElementById("take");
let selectedCourse = "";

goalButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    selectedCourse = button.dataset.course;
    pick.textContent = "We recommend: " + selectedCourse;
    suggestion.classList.remove("hidden");
  });
});

/* ===== 7. Registration Form ===== */
const form = document.querySelector(".form");
const courseSelect = document.querySelector(".form select");
const message = document.querySelector(".message");
const fields = document.querySelectorAll(".form input, .form select");

// Add courses to registration list
courses.forEach(function(course) {
  const option = document.createElement("option");
  option.value = course.name;
  option.textContent = course.name;
  courseSelect.appendChild(option);
});

// Register for suggested course
takeButton.addEventListener("click", function() {
  showPage("register");
  courseSelect.value = selectedCourse;
});

// Form submission
form.addEventListener("submit", function(event) {
  event.preventDefault();

  message.textContent =
    "Thank you! Your registration form has been completed successfully.";
  message.classList.remove("hidden");

  // Empty all fields
  fields.forEach(function(field) {
    field.value = "";
  });

  selectedCourse = "";
});