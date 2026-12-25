const defaultUsers = [
    { id: 1, name: "Mr.Hazar", username:"teacher",  password:"1234", role: "Teacher" },
    { id: 2, name: "Mhmd Houry", username:"student", password:"1234", role: "Student" }
];
const defaultGrades = [
    { id: 101, student: "Mhmd Houry", subject: "Maths", score: 18.5 },
    { id: 102, student: "Mhmd Houry", subject: "Physics", score: 19.0 }
];
const defaultAgendas = [
    { id: 201, title: "Maths Exam in Complex Numbers + Differential Equations", due: "7-1-2027" },
    { id: 202, title: "Physics Exam in Mechanical Oscillations + Angular Momentum", due: "12-1-2027" }
];
let users = JSON.parse(localStorage.getItem("users")) || defaultUsers;
let grades = JSON.parse(localStorage.getItem("grades")) || defaultGrades;
let agendas = JSON.parse(localStorage.getItem("agendas")) || defaultAgendas;
function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
};
function saveGrades() {
    localStorage.setItem("grades", JSON.stringify(grades));
};
function saveAgendas() {
    localStorage.setItem("agendas", JSON.stringify(agendas));
};
function generateID() {
    return Math.floor(Math.random() * 10000);
};
function showError(text) {
    const msg = document.getElementById("errortext");
    if (!msg) {
        msg.innerHTML = "<span>" + text + "</span>";
        setTimeout(() => {
            msg.innerHTML = "";
        }, 4000);
    }
};
function showsignup(isSignup) {
    document.getElementById("titletext").innerHTML = isSignup ? "Create Account" : "Log In";
    document.getElementById("namebox").style.display = isSignup ? "block" : "none";
    document.getElementById("loginbox").style.display = isSignup ? "none" : "block";
    document.getElementById("signupbox").style.display = isSignup ? "block" : "none";
    document.getElementById("username").readOnly = false;
};
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if (username === "" || password === "") {
        showError("Please enter a username and password.");
        return;
    };
    const account = users.find((u) => u.username === username && u.password === password);
    if (!account) {
        showError("Invalid username or password.");
        return;
    };
    localStorage.setItem("loggedin", JSON.stringify(account));
    window.location.href = account.role === "Teacher" ? "teachers.html" : "students.html";
};
function signup() {
    const fullname = document.getElementById("fullname").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    if (fullname === "" || username === "" || password === "") {
        showError("Please fill in all fields.");
        return;
    }
    if (users.some((u) => u.username === username)) {
        showError("Username already exists.");
        return;
    }
    users.push ({
        id: generateID(),
        name: fullname,
        username: username,
        password: password,
        role: role
    });
    saveUsers();
    document.getElementById("fullname").value = "";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    showError("Account created successfully! You can now log in.");
    showsignup(false);
}
function getrandomuser() {
    fetch("https://randomuser.me/api/")
        .then((response) => {
            if (!response.ok) {
                alert("Could not load user.");
                return;
            }
            return response.json();
        })
        .then((data) => {
            if (!data || !data.results || !data.results[0]) return;
            const person = data.results[0];
            const userinput = document.getElementById("username");
            userinput.value = person.login.username;
            userinput.readOnly = true;
        });
}
function logout() {
    localStorage.removeItem("loggedin");
    window.location.href = "sinup.html";
};
function renderGrades() {
    const list = document.getElementById("teachergrades");
    if (!list) return;
        list.innerHTML = "";
    grades.forEach((g) => {
        const li = document.createElement("li");
        li.innerHTML = g.student + " - " + g.subject + ": " + g.score + "/20" + '<button onclick="deleteGrade(' + g.id + ')">X</button>';
        list.appendChild(li);
    });
};
function renderAgendas() {
    const list = document.getElementById("teacheragenda");
    if (!list) return;
        list.innerHTML = "";
    agendas.forEach((a) => {
        const li = document.createElement("li");
        li.innerHTML = a.title + " - Due: " + a.due + '<button onclick="deleteAgenda(' + a.id + ')">X</button>';
        list.appendChild(li);
    });
};
function deleteGrade(id) {
    grades = grades.filter((g) => g.id !== id);
    saveGrades();
    renderGrades();
};
function deleteAgenda(id) {
    agendas = agendas.filter((a) => a.id !== id);
    saveAgendas();
    renderAgendas();
};
function StudentDashboard(current) {
    const gradelist = document.getElementById("studentgrades");
    const agendalist = document.getElementById("studentagendas");
    if (!gradelist && !agendalist) return;
        if (gradelist) {
            gradelist.innerHTML = "";
            const myGrades = grades.filter((g) => g.student === current.name);
            if (myGrades.length === 0) {
                gradelist.innerHTML = "<li>No grades available.</li>";
            } else {
                myGrades.forEach((g) => {
                    const li = document.createElement("li");
                    li.innerHTML = g.subject + ": " + g.score + "/20";
                    gradelist.appendChild(li);
                });
            }
        }
        if (agendalist) {
            agendalist.innerHTML = "";
            agendas.forEach((a) => {
                const li = document.createElement("li");
                li.innerHTML = a.title + " - Due: " + a.due;
                agendalist.appendChild(li);
            });
        }
};
if (!localStorage.getItem("users")) {
    saveUsers();
};
if (!localStorage.getItem("grades")) {
    saveGrades();
};
if (!localStorage.getItem("agendas")) {
    saveAgendas();
};
const gradeForm = document.getElementById("gradeform");
const agendaForm = document.getElementById("agendaform");
const studentGrades = document.getElementById("studentgrades");
const studentAgendas = document.getElementById("studentagendas");
if (gradeForm || agendaForm) {
    const current = JSON.parse(localStorage.getItem("loggedin"));
    if (!current || current.role !== "Teacher") {
        window.location.href = "sinup.html";
    } else {
        const welcome = document.getElementById("welcome");
        if (welcome) {
            welcome.innerHTML = "Welcome, " + current.name + "!";
        }
        if (gradeForm) {
            gradeForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const student = document.getElementById("gradestudent").value;
                const subject = document.getElementById("gradesubject").value;
                const score = document.getElementById("score").value;
                if (student === "" || subject === "" || score === "") return;
                grades.push({
                    id: generateID(),
                    student: student,
                    subject: subject,
                    score: +score
                });
                saveGrades();
                renderGrades();
                gradeForm.reset();
            });
        }
        if (agendaForm) {
            agendaForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const title = document.getElementById("agendatitle").value;
                const due = document.getElementById("duedate").value;
                if (title === "" || due === "") return;
                agendas.push({
                    id: generateID(),
                    title: title,
                    due: due
                });
                saveAgendas();
                renderAgendas();
                agendaForm.reset();
            });
        }
        renderGrades();
        renderAgendas();
    }
} 
if (studentGrades || studentAgendas) {
    const current = JSON.parse(localStorage.getItem("loggedin"));
    if (!current || current.role !== "Student") {
        window.location.href = "sinup.html";
    } else {
        const welcome = document.getElementById("welcome");
        if (welcome) {
            welcome.innerHTML = "Welcome, " + current.name;
        }
        StudentDashboard(current);
    }
};