let students = [
  {
    name: "John",
    username: "john",
    pswd: "1111",
    gender: "Male",
    marks: [50, 67, 74, 32, 89],
    role: "admin",
  },
  {
    name: "Steve",
    username: "steve",
    pswd: "2222",
    gender: "Male",
    marks: [28, 39, 32, 22, 79],
    role: "student",
  },
  {
    name: "Merry",
    username: "merry",
    pswd: "3333",
    gender: "Female",
    marks: [78, 68, 43, 88, 32],
    role: "student",
  },
  {
    name: "Mike",
    username: "mike",
    pswd: "4444",
    gender: "Male",
    marks: [44, 65, 34, 64, 54],
    role: "student",
  },
  {
    name: "Sarah",
    username: "sarah",
    pswd: "5555",
    gender: "Female",
    marks: [34, 45, 23, 77, 28],
    role: "student",
  },
];
 
let nameSpan = document.getElementById("name");
let genderSpan = document.getElementById("gender");
let totalMarksSpan = document.getElementById("totalMarks");
let percentageSpan = document.getElementById("percentage");
let messageDiv = document.getElementById("message");
let loginSection = document.getElementById("login-section");
let detailsSection = document.getElementById("details-section");
let adminSection = document.getElementById("admin-section");
let loginBtn = document.getElementById("login-btn");
let sortByNameBtn = document.getElementById("sort-by-name");
let sortByMarksBtn = document.getElementById("sort-by-marks");
 
sortByNameBtn.addEventListener('click', () => {
  sortByName()
})
 
function sortByName(){
  students.sort(function(curr,next) {
    if(curr.name > next.name){
      return 1
    }else{
      return -1
    }
  })
  displayStudents(students)
}
 
sortByMarksBtn.addEventListener('click', function(){
  sortByMarks()
})
 
function sortByMarks(){
  students.sort(function(curr,next) {
    let currMarks = getTotalMarks(curr.marks)
    let nextMarks = getTotalMarks(next.marks)
    if(currMarks > nextMarks){
      return 1
    }else{
      return -1
    }
  })
  displayStudents(students)
}
 
document.getElementById("login-btn").addEventListener("click", () => {
  let username = document.getElementById("username").value;
  let password = document.getElementById("Password").value;
 
  let student = students.find((student) => {
    return student.username === username && student.pswd === password;
  });
  if (student.role === "admin") {
    loginAdmin();
  } else {
    loginStudent(student);
  }
});
 
function loginAdmin() {
  loginSection.classList.add("hidden");
  adminSection.classList.remove("hidden");
}
 
function loginStudent(student) {
  nameSpan.textContent = student.name;
  genderSpan.textContent = student.gender;
  totalMarksSpan.textContent = getTotalMarks(student.marks);
  percentageSpan.textContent = getPercentage(student.marks) + "%";
  messageDiv.innerHTML = getMessage(student);
  loginSection.classList.add("hidden");
  detailsSection.classList.remove("hidden");
}
 
function getMessage(student){
  let isPass = hasPass(student.marks)
  let percentage = getPercentage(student.marks)
  let message = ''
  if(isPass === 'Pass'){
    message = `<p><span class='message-type-pass'>Congratulations! You have clared the exam with ${percentage}%</span></p>`
  }else{
    message = `<p><span class='message-type-fail'>We are sorry! You have failed the exam and scored ${percentage}%</span></p>`
  }
  return message
}
 
//HIDE STUDENT DETAIL SECTION AND ADMIN SECTION
detailsSection.classList.add("hidden");
adminSection.classList.add("hidden");
 
const maxMarks = 500;
function getTotalMarks(marks) {
  // let total = 0;
  // for (let mark of marks) {
  //   total = total + mark;
  // }
  // return total;
  return marks.reduce((acc, elem) => {
    return acc+elem
  })
}
 
function getPercentage(marks) {
  let totalMarks = getTotalMarks(marks);
  return ((totalMarks / maxMarks) * 100).toFixed(0);
}
 
function hasPass(marks) {
  let percentage = getPercentage(marks);
  return percentage >= 45 ? "Pass" : "Fail";
}
 
let tBody = document.querySelector("tbody");
function displayStudents(studentsArray) {
  tBody.innerHTML = "";
  studentsArray.forEach(function (element, index, arr) {
    let totalMarks = getTotalMarks(element.marks);
    let percentage = getPercentage(element.marks);
    let isPass = hasPass(element.marks);
    let html = `<tr>
    <td>${element.name}</td>
    <td>${element.gender}</td>
    <td>${totalMarks}</td>
    <td>${percentage}%</td>
    <td>${isPass}</td>
    <td><button id='delete-${element.name}' value='${element.username}' class="delete-btn">Delete</button></td>
    </tr>`;
    
    tBody.insertAdjacentHTML("beforeend", html);
    let deleteButton = document.getElementById(`delete-${element.name}`)
    deleteButton.addEventListener('click', () => {
      deleteStudent(deleteButton.value)
    })
 
  });
}
 
function deleteStudent(username){
  let index = students.findIndex(std => std.username === username)
  students.splice(index,1)
  displayStudents(students)
}
 
displayStudents(students);
 
let filterBtn = document.getElementById("filter-btn");
let filterDo = document.getElementById("filter-selection");
 
function displayFilteredStudent(filterText) {
  let filteredStudents = [];
  tBody.innerHTML = "";
  switch (filterText) {
    case "Male":
      filteredStudents = students.filter((std) => std.gender === "Male");
      break;
    case "Female":
      filteredStudents = students.filter((std) => std.gender === "Female");
      break;
    case "Pass":
      filteredStudents = students.filter(
        (std) => hasPass(std.marks) === "Pass",
      );
      break;
    case "Fail":
      filteredStudents = students.filter(
        (std) => hasPass(std.marks) === "Fail",
      );
      break;
    case "All":
      filteredStudents = students;
  }
  displayStudents(filteredStudents);
}
 
filterBtn.addEventListener("click", function () {
  let filterText = filterDo.value;
  displayFilteredStudent(filterText);
});