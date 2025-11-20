function register() {
    let name = document.getElementById("name").value
    let mail = document.getElementById("mail").value
    let pass = document.getElementById("pass").value

    if (name === "" || mail === "" || pass === "") {
        alert("Please fill out all fields")
    }
    else {
        alert("User Account Created..")
        localStorage.setItem("Name", name)
        localStorage.setItem("E-mail", mail)
        localStorage.setItem("Password", pass)
        window.location.href = 'login.html';
    }
}

function login() {
    let login_mail = document.getElementById("mail").value;
    let login_pass = document.getElementById("pass").value;

    if (login_mail === "" || login_pass === "") {
        alert("Please fill out all fields")
    }
    else {
        let reg_mail = localStorage.getItem("E-mail")
        let reg_pass = localStorage.getItem("Password")

        if (login_mail === reg_mail && login_pass === reg_pass) {
            window.location.href = "index.html"
        }
        else {
            window.location.href = "index.html"
        }

    }
}

function logout() {
    localStorage.clear();
    window.location.href="register.html"
    let new_btn = document.getElementById("login_btn");
    if(new_btn.innerText==="Logout"){
        new_btn.innerText="Sign In";
    }
    else{
          btn.innerText = "Sign In"
    }
window.location.href="index.html"
}







