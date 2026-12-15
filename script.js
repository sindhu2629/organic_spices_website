// Get Started Button

let getStarted=document.querySelector("#home .signin");

getStarted.addEventListener("click",function(e){
    e.preventDefault();

    let email=document.querySelector("#home input").value.trim();

    if(email.length===0){
        alert("Please enter your email address!");
        return;
    }
    else{
        alert("Thank you! Welcome to Organic Spices🌿");

        getStarted.disabled=true;
        getStarted.innerText="Submitted";
    }
});

//Buy Now Buttons

let buyButtons=document.querySelectorAll(".card .signin");

buyButtons.forEach(function(Button){
    Button.addEventListener("click",function(e){
        e.preventDefault();

        let product=this.parentElement.querySelector(".card-title").innerText;

        alert(product +"selected successfully!🌿");
    });
});

//contact form validation

document.querySelector("#contact form").addEventListener("submit",function(e){
    e.preventDefault();

    let name=this.querySelector('input[type="text"]').value.trim();
    let email=this.querySelector('input[type="email"]').value.trim();
    let messasge=this.querySelector("textarea").value.trim();

    if(name==="" || email==="" || messasge===""){
        alert("Please fill all the fields!");
    }
    else{
        alert("Thank you" + name + "! Your message has been submitted. 💚");
        this.reset();
    }
});

//sign in button

document.querySelector(".signin-btn").addEventListener("click",function(){
    let email=prompt("Enter your email address:");

    if(email && email.trim()!==""){
        alert("Welcome to Organic Spices!🌿");
    }
});