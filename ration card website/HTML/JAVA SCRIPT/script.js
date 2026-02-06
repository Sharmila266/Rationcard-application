
        console.log("Ration Card Portal Loaded");

        // Smooth Scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                document.querySelector(this.getAttribute('href'))
                    .scrollIntoView({
                        behavior: 'smooth'
                    });
            });
        });
  window.addEventListener("scroll", function () {

            const nav = document.querySelector(".navbar");

            if (window.scrollY > 20) {
                nav.classList.add("shadow");
            } else {
                nav.classList.remove("shadow");
            }

        });

        console.log("About Page Loaded");
         const toggle = document.getElementById("togglePassword");
        const password = document.getElementById("password");

        toggle.addEventListener("click", () => {

            if (password.type === "password") {
                password.type = "text";
                toggle.innerHTML = "<i class='bx bx-hide'></i>";
            } else {
                password.type = "password";
                toggle.innerHTML = "<i class='bx bx-show'></i>";
            }

        });


        // Basic Validation
        document.getElementById("loginForm")
            .addEventListener("submit", function (e) {

                e.preventDefault();

                const user = document.getElementById("userId").value.trim();
                const pass = password.value.trim();

                if (user === "" || pass === "") {
                    alert("Please fill all fields!");
                    return;
                }

                alert("Login Successful (Demo)");

                // Redirect example
                // window.location.href = "dashboard.html";

            });
             // OTP Function
    function sendOTP(){

        let mobile = document.getElementById("mobile").value;

        if(mobile.length !== 10){
            alert("Enter valid 10-digit mobile number");
            return;
        }

        alert("OTP sent to " + mobile);

        document.getElementById("otp").disabled = false;
        document.getElementById("otp").focus();
    }


    // Password Toggle
    function togglePassword(){

        let pass = document.getElementById("password");
        let icon = document.getElementById("eyeIcon");

        if(pass.type === "password"){
            pass.type = "text";
            icon.classList.replace("bx-show","bx-hide");
        }else{
            pass.type = "password";
            icon.classList.replace("bx-hide","bx-show");
        }
    }


    // Form Submit
    document.getElementById("registerForm")
        .addEventListener("submit",function(e){

        e.preventDefault();

        alert("Registration Successful!");

    });
      document.getElementById("statusForm")
        .addEventListener("submit", function(e){

        e.preventDefault();

        let appNo = document.getElementById("appNo").value;
        let mobile = document.getElementById("mobile").value;

        if(mobile.length !== 10){
            alert("Please enter a valid 10-digit mobile number");
            return;
        }

        alert(
            "Fetching status for:\n" +
            "Application No: " + appNo +
            "\nMobile: " + mobile
        );

        // Here you can connect backend API

    });
    
    function downloadPDF(){

        // Show success message
        let msg = document.getElementById("successMsg");

        msg.style.display = "block";

        // Hide after 3 sec
        setTimeout(()=>{
            msg.style.display="none";
        },3000);

        // Here connect backend PDF download

        console.log("Downloading PDF...");

    }

    function printCard(){
        window.print();
    }
     document.getElementById("contactForm")
    .addEventListener("submit", function(e){

        e.preventDefault();

        let mobile = document.getElementById("mobile").value;

        if(mobile.length !== 10){
            alert("Please enter valid 10-digit mobile number");
            return;
        }

        let msg = document.getElementById("successMsg");

        msg.style.display = "block";

        this.reset();

        setTimeout(()=>{
            msg.style.display="none";
        },3000);

        // Connect backend API here

    });
      // Form Submit Message
    document.getElementById("addressForm").addEventListener("submit", function(e){

        e.preventDefault();

        alert("Your address change request has been submitted successfully!");

        this.reset();

    }); 
    // Form Submission Alert
    document.getElementById("updateForm").addEventListener("submit", function(e){

        e.preventDefault();

        alert("Your details have been updated successfully!");

        this.reset();

    }); 
    const form = document.getElementById("memberForm");
    const table = document.getElementById("memberTable");

    let count = 2;

    // Add Member
    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = form.querySelectorAll("input")[0].value;
        const age = form.querySelectorAll("input")[1].value;
        const relation = form.querySelector("select").value;
        const gender = form.querySelectorAll("select")[1].value;
        const aadhaar = form.querySelectorAll("input")[2].value;

        const row = `
            <tr>
                <td>${count++}</td>
                <td>${name}</td>
                <td>${age}</td>
                <td>${relation}</td>
                <td>${gender}</td>
                <td>XXXX-XXXX-${aadhaar.slice(-4)}</td>
                <td>
                    <button class="btn-remove">Remove</button>
                </td>
            </tr>
        `;

        table.insertAdjacentHTML("beforeend", row);

        alert("Member added successfully!");

        form.reset();

    });


    // Remove Member
    table.addEventListener("click", function(e){

        if(e.target.classList.contains("btn-remove")){

            if(confirm("Are you sure you want to remove this member?")){

                e.target.closest("tr").remove();

            }

        }

    });