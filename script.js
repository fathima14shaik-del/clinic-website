/*=====================================
        HAMBURGER MENU
=====================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");


menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");


    if(navLinks.classList.contains("active")){

        menuBtn.innerHTML = 
        '<i class="fa-solid fa-xmark"></i>';

    }

    else{

        menuBtn.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    }

});



/*=====================================
        CLOSE MENU AFTER CLICK
=====================================*/


document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        menuBtn.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    });

});



/*=====================================
        HEADER SHADOW ON SCROLL
=====================================*/


const header=document.querySelector(".header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.2)";

    }

    else{

        header.style.boxShadow =
        "0 8px 25px rgba(0,0,0,.12)";

    }


});



/*=====================================
        COUNTER ANIMATION
=====================================*/


const counters=document.querySelectorAll(
".achievement-card h2"
);


counters.forEach(counter=>{


    let target =
    parseInt(counter.innerText);


    let count=0;


    let speed=30;


    const updateCounter=()=>{


        if(count < target){


            count += Math.ceil(target/100);


            counter.innerText =
            count + "+";


            setTimeout(updateCounter,speed);


        }

        else{


            counter.innerText =
            target + "+";


        }

    };


    updateCounter();


});



/*=====================================
        SCROLL REVEAL ANIMATION
=====================================*/


const revealElements=document.querySelectorAll(
".why-card,.service-card,.doctor-card,.testimonial-card,.about-left,.about-right"
);



function reveal(){


    revealElements.forEach(element=>{


        let position =
        element.getBoundingClientRect().top;


        let screen =
        window.innerHeight - 100;



        if(position < screen){


            element.style.opacity="1";

            element.style.transform=
            "translateY(0)";


        }


    });


}



window.addEventListener(
"scroll",
reveal
);


reveal();



/*=====================================
        SMOOTH SCROLL
=====================================*/


document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


    anchor.addEventListener(
    "click",
    function(e){


        let target =
        document.querySelector(
        this.getAttribute("href")
        );


        if(target){


            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth"

            });


        }


    });


});