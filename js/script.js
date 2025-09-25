 //update date and time
 function updateDateTime() {
        const now = new Date();
        const currentDateTime = now.toLocaleString();
        
        document.querySelector('#dateTime').textContent = currentDateTime;
      }
      setInterval(updateDateTime, 1000);


//form validation
  // Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

function formSubmit(){
  const name = document.getElementById("inputName").value;
  const email = document.getElementById("inputEmail").value;
  const addr = document.getElementById("inputAddress").value;
  const phone = document.getElementById("inputPhoneNumber").value;

  let isValid = true;

  if (name === "" || name.length < 5) {
        alert("Please enter your name properly.");
        isValid = false;
    }

  if (email === "" || !email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email.");
        isValid = false;
    }

  const phoneRegex = /^(?:\+?88)?01[3-9]\d{8}$/;
  if (phone === "" || !phoneRegex.test(phone)) {
    alert("Please enter a valid Bangladeshi phone number.");
    isValid = false;
  }

  if (addr === "") {
        alert("Please enter your address properly.");
        isValid = false;
    }

    if (isValid) {
      alert("Form submitted successfuylly!");
      return true;
    } else {
      return false;
    }

}