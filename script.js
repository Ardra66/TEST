let form = document.getElementById("studentForm");
let tableBody = document.getElementById("tableBody");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value.trim();

    if(name=="" || email=="" || phone=="" || course==""){
        alert("All fields are required");
        return;
    }

   
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Enter a valid email");
        return;
    }


    let phonePattern = /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){
        alert("Phone number must be exactly 10 digits");
        return;
    }

  
    tableBody.innerHTML += `
        <tr>
            <td>${name}</td>
            <td>${email}</td>
            <td>${phone}</td>
            <td>${course}</td>
        </tr>
    `;

});