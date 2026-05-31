const form = document.getElementById("signup-form");

const email = document.getElementById("email");

const password = document.getElementById("password");

const emailError = document.getElementById("email-error");

const passwordError = document.getElementById("password-error");

const success = document.getElementById("success");

email.oninput = function(){
    if (
    email.value.length > 3 &&
    email.value.includes("@") &&
    email.value.includes(".")
  ) {

    emailError.innerText = "";

  } else {

    emailError.innerText =
      "Make sure email is more than 3 characters and has @ and .";

  }

  checkSuccess();
}

password.oninput = function(){

   if (password.value.length > 8) {

    passwordError.innerText = "";

  } else {

    passwordError.innerText =
      "Make sure password is more than 8 characters.";

  }

  checkSuccess();
}

function checkSuccess() {

  if (
    email.value.length > 3 &&
    email.value.includes("@") &&
    email.value.includes(".") &&
    password.value.length > 8
  ) {

    success.innerText = "All good to go";

  } else {

    success.innerText = "";

  }

}


form.addEventListener("submit", (e) => {

  e.preventDefault();

  if(validateEmail() && validatePassword()){

    let confirmMsg = confirm("Are you sure you want to sign up?");

    if(confirmMsg){
      alert("Successful signup!");
    }
    else{
      email.value = "";
      password.value = "";

      emailError.innerText = "";
      passwordError.innerText = "";
      success.innerText = "";
    }

  }

});