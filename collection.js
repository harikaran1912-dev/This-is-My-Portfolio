let enteredValue = ""
let productcontainer = document.getElementById("product")
let productlist = document.querySelectorAll("div")

function check(event) {
    let enteredValue = event.target.value.toUpperCase()

    for (count = 0; count < productlist.length; count = count + 1) {
        if (productlist[count].textContent.toUpperCase().indexOf(enteredValue) < 0) {
            productlist[count].style.display = "none"
        }
        else {
            productlist[count].style.display = "block"
        }

    }



}




