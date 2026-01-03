function loginTeacher() {
    const pass = document.getElementById("teacherPass").value;

    if (pass === "ATL123") {
        localStorage.setItem("teacherLogged", "yes");
        window.location.href = "student.html";
    } else {
        alert("Wrong password");
    }
}
