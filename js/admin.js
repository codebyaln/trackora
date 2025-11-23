

const baseUrl = 'http://localhost:8081/api/admin';

const wsHeader = document.getElementById("ws-header");
const menuItems = document.querySelectorAll(".action-menu-item");

const wsUser = document.getElementById("ws-user");
const wsCourse = document.getElementById("ws-course");
const wsEnrollment = document.getElementById("ws-enrollment");

var selected = wsUser;

const itemsContainer = document.getElementById("userItems");

const selector = document.getElementById("user-selector");
const switchSelector = document.getElementById("switch-selector");

const buttons = document.querySelectorAll(".userTypeBtn");
const switchBtns = document.querySelectorAll(".switchBtn");
const clSwitchBtns = document.querySelectorAll(".cl-switchBtn");

const newEnrollmentBtn = document.getElementById("newEnrollmentBtn");
const userSearchFieldsBtn = document.getElementById("userSearchFieldsBtn");

const userSearchFieldsCancelBtn = document.getElementById("userSearchFieldsCancelBtn");

const searchButton = document.getElementById('searchUserFormSubmit');

const popupWindow = document.getElementById("popupWindow");
const popupCancelBtn = document.getElementById("popupCancelBtn");
const addUserCancelBtn = document.getElementById("addUserCancelBtn");

var selectedUserType = "admin";

var selectedSwitchBtn = "STUDENT";

const users = [
  {
    id: 1,
    name: "Alan",
    email: "alan@gmail.com",
    enabled: true,
    image: "img/image.png"
  },
  {
    id: 2,
    name: "Biju",
    email: "biju@gmail.com",
    enabled: false,
    image: "img/image.png"
  },
  {
    id: 3,
    name: "Liya",
    email: "liya@gmail.com",
    enabled: true,
    image: "img/image.png"
  }
];

const fieldMap = [
  { id: 'suFirstname', label: 'Firstname', filterId: 'su_filter_firstname' },
  { id: 'suLastname', label: 'Lastname', filterId: 'su_filter_lastname' },
  { id: 'suEmail', label: 'Email', filterId: 'su_filter_email' }
];

const courseContainer = document.getElementById("courseContainer");
const gridBtn = document.getElementById("gridView");
const listBtn = document.getElementById("listView");

function generateEnrollmentTable(enrollments) {
  const tbody = document.getElementById("enrollmentBody");
  tbody.innerHTML = ""; // clear previous rows

  enrollments.forEach((enroll, i) => {
    const tr = document.createElement("tr");
    tr.style.animationDelay = `${i * 0.1}s`; // small delay per row
    tr.innerHTML = `
      <td>${enroll.student}</td>
      <td>${enroll.course}</td>
      <td>${enroll.date}</td>
      <td><span class="status ${enroll.status.toLowerCase()}">${enroll.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// Example data
const data = [
  { student: "Alan", course: "Java Fullstack", date: "2025-10-31", status: "Active" },
  { student: "Rose", course: "Spring Boot", date: "2025-09-21", status: "Inactive" },
  { student: "Kiran", course: "Angular", date: "2025-07-14", status: "Active" }
];


const filterContentsContainer = document.querySelector('.filterContents');

searchButton.addEventListener('click', function (event) {
  event.preventDefault();

  let atLeastOneFieldFilled = false;

  // 2. Process all fields
  fieldMap.forEach(field => {
    const inputElement = document.getElementById(field.id);
    const value = inputElement.value.trim();
    const existingFilter = document.getElementById(field.filterId);

    if (value !== '') {
      atLeastOneFieldFilled = true;

      // Specific validation for Email
      if (field.id === 'suEmail' && !validateEmail(value)) {
        alert('Please enter a valid email address.');
        return; // Skip this field
      }

      // Value exists: Create or replace the filter item
      if (existingFilter) {
        // REPLACE: Update existing filter value
        existingFilter.querySelector('.filterItemValue').value = value;
        console.log(`Replaced filter: ${field.filterId} with value "${value}"`);
      } else {
        // CREATE: Append new filter item
        appendFilterItem(filterContentsContainer, field.label, value, field.filterId);
        console.log(`Created new filter: ${field.filterId}`);
      }

      // Clear the input field after successful search/filter generation
      inputElement.value = '';

    } else {
      // Value does NOT exist: Remove the filter if it's present
      if (existingFilter) {
        existingFilter.remove();
        console.log(`Removed filter: ${field.filterId} (input cleared)`);
      }
    }
  });

  // Final check after processing all fields
  if (!atLeastOneFieldFilled && filterContentsContainer.children.length === 0) {
    alert('Please fill out at least one search field.');
  }

  // ***************************************************************
  // * PLACE YOUR FETCH/AJAX CALL HERE TO EXECUTE THE ACTUAL SEARCH *
  // ***************************************************************
});

// searchButton.addEventListener('click', function(event) {
//         event.preventDefault();

//         // 1. Get the input field values
//         const firstName = document.getElementById('suFirstname').value.trim();
//         const lastName = document.getElementById('suLastname').value.trim();
//         const email = document.getElementById('suEmail').value.trim();

//         // 2. Clear all existing filter items
//         filterContentsContainer.innerHTML = '';

//         // 3. Validation
//         if (firstName === '' && lastName === '' && email === '') {
//             alert('Please fill out at least one search field.');
//             return;
//         }

//         // 4. Create and append filter items for existing values

//         if (firstName !== '') {
//             appendFilterItem(filterContentsContainer, 'Firstname', firstName, 'firstNameFilter');
//         }

//         if (lastName !== '') {
//             appendFilterItem(filterContentsContainer, 'Lastname', lastName, 'lastNameFilter');
//         }

//         if (email !== '') {
//             // if (validateEmail(email)) {
//                 appendFilterItem(filterContentsContainer, 'Email', email, 'emailFilter');
//             // } else {
//             //     alert('Please enter a valid email address.');
//             //     return; 
//             // }
//         }

//         // Clear the input fields after search/filter generation (optional)
//         // document.getElementById('suFirstname').value = '';
//         // document.getElementById('suLastname').value = '';
//         // document.getElementById('suEmail').value = '';
//     });

//     // 5. Setup listener for dynamic filter removal
//     filterContentsContainer.addEventListener('click', function(e) {
//         if (e.target.classList.contains('removeFilter')) {
//             // Find the parent .filterItem and remove it
//             const filterItemToRemove = e.target.closest('.filterItem');
//             if (filterItemToRemove) {
//                 filterItemToRemove.remove();
//                 console.log('Filter removed:', filterItemToRemove.id);
//                 // *****************************************************************
//                 // * IMPORTANT: Trigger a new search/data refresh here if necessary *
//                 // *****************************************************************
//             }
//         }
//     });


// gridBtn.addEventListener("click", () => {
//   courseContainer.classList.remove("list-view");
// });

listBtn.addEventListener("click", () => {
  courseContainer.classList.add("list-view");
});

newEnrollmentBtn.addEventListener("click", () => {
  document.getElementById("popupWindow").classList.toggle("hide");
});

userSearchFieldsBtn.addEventListener("click", () => {
  document.getElementById("popupWindow").classList.toggle("hide");
});

popupCancelBtn.addEventListener("click", () => {
  popupWindow.classList.toggle("hide");
});

userSearchFieldsCancelBtn.addEventListener("click", () => {
  popupWindow.classList.toggle("hide");
});

addUserCancelBtn.addEventListener("click", () => {
  popupWindow.classList.toggle("hide");
});

function closePopupWindow() {
  popupWindow.classList.add("hide");
}

buttons.forEach((btn, index) => {
  btn.addEventListener("click", () => {

    if (btn.getAttribute("data-select") != selectedUserType) {
      const moveX = index * 90; // 90px per button
      selector.style.transform = `translateX(${moveX}px)`;

      // console.log(btn.getAttribute("data-select"))

      selectedUserType = btn.getAttribute("data-select")

      if (selectedUserType == 'admin') {

      } else if (selectedUserType == 'mentor') {

      } else if (selectedUserType == 'student') {

      }
    }


    // setTimeout(() => {
    //   selector.style.transform = `translateX(${moveX}px)`;
    // }, 200);

  });
});

switchBtns.forEach((btn, index) => {

  
  btn.addEventListener("click", () => {
    showLoading();
    if (btn.getAttribute("data-select") != selectedSwitchBtn) {
      const moveX = index * 90;
      switchSelector.style.transform = `translateX(${moveX}px)`;
      selectedSwitchBtn = btn.getAttribute("data-select").toUpperCase();

      fetchStudentUsers(selectedSwitchBtn, 0, 5, "firstName");
    }
  });
});
clSwitchBtns.forEach((btn, index) => {

  
  btn.addEventListener("click", () => {
    showLoading();
    if (btn.getAttribute("data-select") != selectedSwitchBtn) {
      const moveX = index * 90;
      switchSelector.style.transform = `translateX(${moveX}px)`;
      selectedSwitchBtn = btn.getAttribute("data-select").toUpperCase();

      fetchStudentUsers(selectedSwitchBtn, 0, 5, "firstName");
    }
  });
});

function generateUser(user) {

  const item = document.createElement("div");
  item.classList.add("item");
  item.setAttribute("data-value", user.id);

  item.innerHTML = `
    <img src="${user.image}" alt="${user.name}">
    <div>
      <div class="name">${user.name}</div>
      <div class="desc">
        <div class="email">${user.email}</div>
        <div class="isActive ${user.enabled ? "isEnabled" : "isDisabled"}">${user.enabled ? "Enabled" : "Disabled"}</div>
      </div>
    </div>
    <div class="options">
    
        <div class="option course" title="Course">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12 10.4V20M12 10.4C12 8.15979 12 7.03969 11.564 6.18404C11.1805 5.43139 10.5686 4.81947 9.81596 4.43597C8.96031 4 7.84021 4 5.6 4H4.6C4.03995 4 3.75992 4 3.54601 4.10899C3.35785 4.20487 3.20487 4.35785 3.10899 4.54601C3 4.75992 3 5.03995 3 5.6V16.4C3 16.9601 3 17.2401 3.10899 17.454C3.20487 17.6422 3.35785 17.7951 3.54601 17.891C3.75992 18 4.03995 18 4.6 18H7.54668C8.08687 18 8.35696 18 8.61814 18.0466C8.84995 18.0879 9.0761 18.1563 9.29191 18.2506C9.53504 18.3567 9.75977 18.5065 10.2092 18.8062L12 20M12 10.4C12 8.15979 12 7.03969 12.436 6.18404C12.8195 5.43139 13.4314 4.81947 14.184 4.43597C15.0397 4 16.1598 4 18.4 4H19.4C19.9601 4 20.2401 4 20.454 4.10899C20.6422 4.20487 20.7951 4.35785 20.891 4.54601C21 4.75992 21 5.03995 21 5.6V16.4C21 16.9601 21 17.2401 20.891 17.454C20.7951 17.6422 20.6422 17.7951 20.454 17.891C20.2401 18 19.9601 18 19.4 18H16.4533C15.9131 18 15.643 18 15.3819 18.0466C15.15 18.0879 14.9239 18.1563 14.7081 18.2506C14.465 18.3567 14.2402 18.5065 13.7908 18.8062L12 20" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
        </div>

        <div class="option enrollment" title="">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M13.5 3H12H8C6.34315 3 5 4.34315 5 6V18C5 19.6569 6.34315 21 8 21H11M13.5 3L19 8.625M13.5 3V7.625C13.5 8.17728 13.9477 8.625 14.5 8.625H19M19 8.625V11.8125" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M17 15V18M17 21V18M17 18H14M17 18H20" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
        </div>
      <div class="option dm" title="Direct Message">
        <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="#000000">
          <path fill="var(--color-text)" d="M160 826.88 273.536 736H800a64 64 0 0 0 64-64V256a64 64 0 0 0-64-64H224a64 64 0 0 0-64 64v570.88zM296 800 147.968 918.4A32 32 0 0 1 96 893.44V256a128 128 0 0 1 128-128h576a128 128 0 0 1 128 128v416a128 128 0 0 1-128 128H296z"></path>
          <path fill="var(--color-text)" d="M352 512h320q32 0 32 32t-32 32H352q-32 0-32-32t32-32zm0-192h320q32 0 32 32t-32 32H352q-32 0-32-32t32-32z"></path>
        </svg>
      </div>
      <div class="option edit" title="Edit User">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.15" d="M4 20H8L18 10L14 6L4 16V20Z" fill="var(--color-text)"></path>
          <path d="M18 10L21 7L17 3L14 6M18 10L8 20H4V16L14 6M18 10L14 6" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </div>
    </div>
  `;

  itemsContainer.appendChild(item);

  // trigger the fade-in after adding to DOM
  requestAnimationFrame(() => {
    item.classList.add("show");
  });

}

// Loop through each element
menuItems.forEach(item => {
  // Add event listener or perform action
  item.addEventListener("click", () => {
    console.log(`Clicked: ${item.id}`);

    if (item.id === "mn-user") {
      wsHeader.innerText = "User";
      selected.classList.remove("show");
      selected = wsUser;
      selected.classList.add("show");
    } else if (item.id === "mn-course") {
      wsHeader.innerText = "Course";
      selected.classList.remove("show");

      selected = wsCourse;
      selected.classList.add("show");
    } else if (item.id === "mn-enrollment") {
      wsHeader.innerText = "Enrollment";
      selected.classList.remove("show");
      selected = wsEnrollment;
      selected.classList.add("show");
    }

    //   wsHeader.classList.remove("fade-out");
    //   wsHeader.classList.add("fade-in");

    //   // Remove fade-in after animation completes (to reset)
    //   setTimeout(() => wsHeader.classList.remove("fade-in"), 300);

    // }, 200);


    // Example: highlight the selected item
    menuItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

function appendFilterItem(container, labelText, valueText, filterId) {
  const svgIcon = `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
                <g clip-path="url(#clip0_429_11083)">
                    <path d="M7 7.00006L17 17.0001M7 17.0001L17 7.00006" stroke="var(--text-color)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
                </g>
                <defs>
                    <clipPath id="clip0_429_11083">
                        <rect width="24" height="24" fill="white"></rect>
                    </clipPath>
                </defs>
            </g>
        </svg>`;

  const filterHTML = `
        <div class="filterItem" id="${filterId}">
            <label for="filterItemId">${labelText}: </label>
            <input type="text" class="filterItemValue" value="${valueText}" readonly>
            <button class="filterRemoveBtn" title="Remove filter">
                ${svgIcon}
            </button>
        </div>
    `;

  // Append the new filter element using insertAdjacentHTML
  container.insertAdjacentHTML('beforeend', filterHTML);
}

document.addEventListener("DOMContentLoaded", () => {

  wsHeader.innerText = "User";
  document.getElementById("mn-user").classList.add("active")
  selected.classList.add("show");


  fetchStudentUsers()


  // let userDelay = 0;
  // users.forEach(user => {
  //     setTimeout(() => {
  //         generateUser(user);
  //     }, userDelay);
  //     userDelay += 200;
  // });

  // Add click event to options
  // itemsContainer.addEventListener("click", e => {
  //     const target = e.target.closest(".option");
  //     if (!target) return; // if clicked outside options

  //     const parentItem = target.closest(".item");
  //     const userId = parentItem.getAttribute("data-value");

  //     if (target.classList.contains("dm")) {
  //         console.log(`💬 DM clicked for User ID: ${userId}`);
  //     } else if (target.classList.contains("edit")) {
  //         console.log(`✏️ Edit clicked for User ID: ${userId}`);
  //     } else if (target.classList.contains("course")) {
  //         console.log(`✏️ Course clicked for User ID: ${userId}`);
  //     } else if (target.classList.contains("enrollment")) {
  //         console.log(`✏️ Enrollment clicked for User ID: ${userId}`);
  //     }
  // });

  // generateEnrollmentTable(data);

  //   $('#example').DataTable({
  //     ajax: {
  //       url: '/api/admin/courses', // your Spring Boot endpoint
  //       dataSrc: '' // adjust if API wraps in { data: [...] }
  //     },
  //     columns: [
  //       { data: 'id' },
  //       { data: 'name' },
  //       { data: 'mentors.length', defaultContent: '—' },
  //       { data: 'students.length', defaultContent: '—' },
  //       {
  //         data: null,
  //         render: function (data, type, row) {
  //           return `
  //             <button class="btn-edit" data-id="${row.id}">Edit</button>
  //             <button class="btn-delete" data-id="${row.id}">Delete</button>
  //           `;
  //         }
  //       }
  //     ],
  //     pageLength: 10,
  //     responsive: true,
  //     language: {
  //       searchPlaceholder: "Search records...",
  //       search: "",
  //     }
  //   });

  //   // Handle actions
  //   $('#example').on('click', '.btn-edit', function() {
  //     const id = $(this).data('id');
  //     alert('Edit course: ' + id);
  //   });

  //   $('#example').on('click', '.btn-delete', function() {
  //     const id = $(this).data('id');
  //     if (confirm('Delete this record?')) {
  //       alert('Deleted ID: ' + id);
  //       // TODO: call DELETE API
  //     }
  //   });

  const roles = apiRequest("/admin/roles")

  console.log(roles);

});




// const searchBox = document.getElementById("searchBox");
// const resultsList = document.getElementById("resultsList");
// let timeout = null;

// searchBox.addEventListener("input", () => {
//   clearTimeout(timeout);
//   const query = searchBox.value.trim();

//   if (query.length < 2) {
//     resultsList.style.display = "none";
//     return;
//   }

//   // delay request (debounce)
//   timeout = setTimeout(() => {
//     fetch(`/api/users/search?q=${encodeURIComponent(query)}`)
//       .then(res => res.json())
//       .then(data => showResults(data))
//       .catch(err => console.error("Search error:", err));
//   }, 400);
// });

// function showResults(users) {
//   resultsList.innerHTML = "";

//   if (users.length === 0) {
//     resultsList.style.display = "none";
//     return;
//   }

//   users.forEach(user => {
//     const li = document.createElement("li");
//     li.textContent = user.name || user.email;
//     li.addEventListener("click", () => {
//       searchBox.value = user.name;
//       resultsList.style.display = "none";
//       console.log("Selected:", user);
//     });
//     resultsList.appendChild(li);
//   });

//   resultsList.style.display = "block";
// }

// const aefMentors = document.getElementById("aefMentors");
// const aefMentorsList = document.getElementById("List");
// const selectedMentorsContainer = document.getElementById("selectedMentors");

// // let timeout = null;
// let selectedMentors = []; // store selected mentor IDs

// searchBox.addEventListener("input", () => {
//   clearTimeout(timeout);
//   const query = searchBox.value.trim();

//   if (query.length < 2) {
//     resultsList.style.display = "none";
//     return;
//   }

//   // debounce search
//   timeout = setTimeout(() => {
//     fetch(`/api/mentors/search?q=${encodeURIComponent(query)}`)
//       .then(res => res.json())
//       .then(data => showMentors(data))
//       .catch(err => console.error("Search error:", err));
//   }, 400);
// });

// function showMentors(mentors) {
//   resultsList.innerHTML = "";
//   if (!mentors.length) {
//     resultsList.style.display = "none";
//     return;
//   }

//   mentors.forEach(mentor => {
//     // Skip already selected mentors
//     if (selectedMentors.includes(mentor.id)) return;

//     const li = document.createElement("li");
//     li.textContent = mentor.name;
//     li.addEventListener("click", () => addMentor(mentor));
//     resultsList.appendChild(li);
//   });

//   resultsList.style.display = "block";
// }

// function addMentor(mentor) {
//   selectedMentors.push(mentor.id);

//   const div = document.createElement("div");
//   div.classList.add("selectedMentor");
//   div.setAttribute("data-id", mentor.id);
//   div.innerHTML = `
//     <div class="selectedMentorText">${mentor.name}</div>
//     <span class="selectedMentorRemove">✖</span>
//   `;

//   div.querySelector(".selectedMentorRemove").addEventListener("click", () => {
//     div.remove();
//     selectedMentors = selectedMentors.filter(id => id !== mentor.id);
//   });

//   selectedMentorsContainer.appendChild(div);
//   resultsList.style.display = "none";
//   searchBox.value = "";
// }

function createNewUserRequest() {
  var userFirstname = document.getElementById("auFirstname").value.trim();
  var userLastname = document.getElementById("auLastname").value.trim();
  var userEmail = document.getElementById("auEmail").value.trim();

  var userPassword = document.getElementById("auPassword").value;

  var userRole = document.getElementById("auType").value.toUpperCase();

  const requestPayload = {
    "firstName": userFirstname,
    "lastName": userLastname,
    "email": userEmail,
    "passwordHash": userPassword,
    "role": userRole
  };

  return requestPayload;
}

function submitNewUser() {
  if (validateNewUser()) {
    const userData = createNewUserRequest();

    fetch('http://localhost:8081/api/admin/user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('User created successfully:', data);
        clearFormAndSetRoleToStudent();
        closePopupWindow();
      })
      .catch(error => {
        console.error('There was an error creating the user:', error);
        alert('Failed to create user. Check console for details.');
      });
  }
}

function validateNewUser() {
  var userFirstname = document.getElementById("auFirstname").value.trim();
  var userLastname = document.getElementById("auLastname").value.trim();
  var userEmail = document.getElementById("auEmail").value.trim();
  var userPassword = document.getElementById("auPassword").value;
  var userType = document.getElementById("auType").value;

  var isValid = true;

  if (userFirstname === "") {
    alert("Please enter your Firstname.");
    isValid = false;
  }

  if (userLastname === "") {
    alert("Please enter your Lastname.");
    isValid = false;
  }

  if (userEmail === "") {
    alert("Please enter your Email address.");
    isValid = false;
  } else if (!validateEmailFormat(userEmail)) {
    alert("The email address format is invalid.");
    isValid = false;
  }

  if (userPassword === "") {
    alert("Please enter a Password.");
    isValid = false;
  } else if (userPassword.length < 3) {
    alert("Password must be at least 8 characters long.");
    isValid = false;
  }

  if (userType === "" || userType === "0") {
    alert("Please select a User Role (e.g., Mentor, Student).");
    isValid = false;
  }

  if (isValid) {
    console.log("User data is valid. Proceeding with form submission or AJAX call.");
  } else {
    console.log("Validation failed. Please correct the errors.");
  }

  return isValid;
}

function clearFormAndSetRoleToStudent() {
  document.getElementById("auFirstname").value = "";
  document.getElementById("auLastname").value = "";
  document.getElementById("auEmail").value = "";
  document.getElementById("auPassword").value = "";
  document.getElementById("auType").value = "student";
}

function hideLoading() {
  document.getElementById("listLoading").classList.remove("show");
  document.getElementById("userItems").classList.remove("hideAny");
}

function showLoading() {
  document.getElementById("listLoading").classList.add("show");
  document.getElementById("userItems").classList.add("hideAny");
}

function validateEmailFormat(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function fetchStudentUsers(role = 'STUDENT', page = 0, size = 3, sortField = 'lastName') {
  const url = `${baseUrl}/user/${role}?page=${page}&size=${size}&sort=${sortField}`;

  const requestOptions = {
    method: 'GET',
    headers: {
      'accept': '*/*'
      // 'Authorization': 'Bearer YOUR_AUTH_TOKEN'
    }
  };

  fetch(url, requestOptions)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log('✅ Successfully fetched student users:', data);
      renderUserList(data)
      hideLoading()
      
    })
    .catch(error => {
      console.error('❌ Fetch error:', error.message);
    });
}


/**
 * Renders the list of users by appending each item one by one with a staggered animation.
 * @param {object} apiResponse - The full API response object (containing the 'content' array).
 */
function renderUserList(apiResponse) {
    const userItemsContainer = document.getElementById('userItems');
    if (!userItemsContainer) {
        console.error("Target element with ID 'userItems' not found.");
        return;
    }

    userItemsContainer.innerHTML = '';
    const users = apiResponse.content;

    if (!users || users.length === 0) {
        userItemsContainer.innerHTML = '<div class="no-results">No users found matching the criteria.</div>';
        return;
    }

    // Set a base delay for the staggered effect (e.g., 50ms per item)
    const staggerDelay = 50; 

    users.forEach((user, index) => {
        const statusText = user.enabled ? 'Enabled' : 'Disabled';
        const fullName = `${user.firstName} ${user.lastName}`;
        
        let actionOptionHtml = '';
        
        // Conditional rendering for action icons
        if (user.role === 'STUDENT') {
            actionOptionHtml = `
                <div class="option enrollment" title="Enrollment">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M13.5 3H12H8C6.34315 3 5 4.34315 5 6V18C5 19.6569 6.34315 21 8 21H11M13.5 3L19 8.625M13.5 3V7.625C13.5 8.17728 13.9477 8.625 14.5 8.625H19M19 8.625V11.8125" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M17 15V18M17 21V18M17 18H14M17 18H20" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                </div>
            `;
        } else if (user.role === 'MENTOR' || user.role === 'ADMIN') {
            actionOptionHtml = `
                <div class="option course" title="Course">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12 10.4V20M12 10.4C12 8.15979 12 7.03969 11.564 6.18404C11.1805 5.43139 10.5686 4.81947 9.81596 4.43597C8.96031 4 7.84021 4 5.6 4H4.6C4.03995 4 3.75992 4 3.54601 4.10899C3.35785 4.20487 3.20487 4.35785 3.10899 4.54601C3 4.75992 3 5.03995 3 5.6V16.4C3 16.9601 3 17.2401 3.10899 17.454C3.20487 17.6422 3.35785 17.7951 3.54601 17.891C3.75992 18 4.03995 18 4.6 18H7.54668C8.08687 18 8.35696 18 8.61814 18.0466C8.84995 18.0879 9.0761 18.1563 9.29191 18.2506C9.53504 18.3567 9.75977 18.5065 10.2092 18.8062L12 20M12 10.4C12 8.15979 12 7.03969 12.436 6.18404C12.8195 5.43139 13.4314 4.81947 14.184 4.43597C15.0397 4 16.1598 4 18.4 4H19.4C19.9601 4 20.2401 4 20.454 4.10899C20.6422 4.20487 20.7951 4.35785 20.891 4.54601C21 4.75992 21 5.03995 21 5.6V16.4C21 16.9601 21 17.2401 20.891 17.454C20.7951 17.6422 20.6422 17.7951 20.454 17.891C20.2401 18 19.9601 18 19.4 18H16.4533C15.9131 18 15.643 18 15.3819 18.0466C15.15 18.0879 14.9239 18.1563 14.7081 18.2506C14.465 18.3567 14.2402 18.5065 13.7908 18.8062L12 20" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                </div>
            `;
        }

        // Add 'new-item-loading' class to initially hide the item
        const userItemHtml = `
            <div class="item new-item-loading" data-user-id="${user.userId}" data-user-role="${user.role}">
                <img src="img/image.png" alt="User image">
                <div>
                    <div class="name">${fullName}</div>
                    <div class="desc">
                        <div class="email">${user.email}</div>
                        <div class="isEnable">${statusText}</div>
                    </div>
                </div>
                <div class="options">
                    ${actionOptionHtml} 
                    
                    <div class="option dm">
                        <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill="var(--color-text)" d="M160 826.88 273.536 736H800a64 64 0 0 0 64-64V256a64 64 0 0 0-64-64H224a64 64 0 0 0-64 64v570.88zM296 800 147.968 918.4A32 32 0 0 1 96 893.44V256a128 128 0 0 1 128-128h576a128 128 0 0 1 128 128v416a128 128 0 0 1-128 128H296z"></path><path fill="var(--color-text)" d="M352 512h320q32 0 32 32t-32 32H352q-32 0-32-32t32-32zm0-192h320q32 0 32 32t-32 32H352q-32 0-32-32t32-32z"></path></g></svg>
                    </div>
                    
                    <div class="option edit">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path opacity="0.15" d="M4 20H8L18 10L14 6L4 16V20Z" fill="var(--color-text)"></path> <path d="M18 10L21 7L17 3L14 6M18 10L8 20H4V16L14 6M18 10L14 6" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                    </div>
                </div>
            </div>
        `;

        // Append the HTML string to the container
        userItemsContainer.insertAdjacentHTML('beforeend', userItemHtml);

        // Get the newly created element for animation
        const newItem = userItemsContainer.lastElementChild;

        // Apply the animation delay using setTimeout
        setTimeout(() => {
            newItem.classList.remove('new-item-loading');
        }, index * staggerDelay); // index * delay creates the staggered effect
    });
}