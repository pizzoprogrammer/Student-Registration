document.getElementById("registrationForm").addEventListener("submit", function(event){

    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if(password.length < 6){
        event.preventDefault();
        message.textContent = "Password must contain at least 6 characters.";
    }else{
        message.style.color = "green";
        message.textContent = "Registration successful!";
    }

});