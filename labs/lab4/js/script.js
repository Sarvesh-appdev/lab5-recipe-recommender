    let fixedUsers = [
        {email:"alex@example.net",username: "Alex", password:"Abcd1232!"},
        {email:"oliver@example.com",username: "Oliver", password:"pass!1234"},
        {email:"peter@example.org",username: "Peter", password:"cabby@!"},
    ];

    let users;
    
    try{
        users = JSON.parse(localStorage.getItem("users")) || fixedUsers;
    } catch (error) {
        users = fixedUsers;
    }

    const validateName = (username) => {
        const pattern = /^[A-Za-z][A-Za-z0-9]*$/;
        return pattern.test(username);
    }

    const validateEmail = (email) => {
        const pattern =/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,8}$/;
        return pattern.test(email);
    }

    const validatePassword = (password) => {
        const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{12,}$/;
        return pattern.test(password);
    }

    function handleRegistration(){
    try{
        const email = document.getElementById("email");
        const username = document.getElementById("username");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");

        const usernameValue = username.value.trim();
        const emailValue = email.value.trim();
        const passwordValue = password.value;
        const confirmPasswordValue = confirmPassword.value;

        const message = document.getElementById("message");
        const errors = new Set();

        if(!validateEmail(emailValue)){
            errors.add("Invalid email format.");
        }
        if(!validateName(usernameValue)){
            errors.add("Username must begin with a letter");
        }
        const exists = users.some(u => u.username === usernameValue);
        if (exists){
            errors.add("Username already exists.");
        }
        if(!validatePassword(passwordValue)){
            errors.add("Password does not meet requirements.");
        }
        if(passwordValue !== confirmPasswordValue){
            errors.add("Passwords do not match.");
        }
        if(errors.size > 0){
            message.innerHTML = [...errors].join("<br>");
            message.style.color = "red";
            return false;
        }

        users.push({
            email: emailValue,
            username: usernameValue,
            password: passwordValue
        });

        localStorage.setItem("users", JSON.stringify(users));

        message.innerHTML ="Registration Successful!";
        message.style.color ="green";
    
    } catch (error){
         console.error(error);
     }
    }
    const registerForm = document.getElementById("registerForm");

    if(registerForm){
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            handleRegistration();
        });
    }

    const loginForm = document.getElementById("loginForm");

    if(loginForm){
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const message = document.getElementById("loginMessage");

            try{
                const username = document.getElementById("loginUsername").value.trim();
                const password = document.getElementById("loginPassword").value;
                
                const matchedUser = users.find(userObj => userObj.username === username);

                if(!user){
                    message.textContent ="User not found.";
                    message.style.color ="red";
                    return;
                }
                if(user.password !== password){
                    message.textContent = "Incorrect password.";
                    message.style.color ="red";
                    return;
                }

                message.textContent = "Login successful!";
                message.style.color ="green";
            }catch (error){
                console.error(error);
                message.textContent ="Something went wrong.";
                message.style.color ="red";
            }
        });
    }