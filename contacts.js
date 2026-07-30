function sendmessage() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();




    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields before sending!");
    }
    else {
        alert("Thank you! Your message has been sent successfully.");
    }
}




