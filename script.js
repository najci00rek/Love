let pin = "";

const correctPin = "02072024";




// wpisywanie PIN

function add(number){

    if(pin.length < 8){

        pin += number;

        updateDots();

    }


    if(pin.length === 8){

        checkPin();

    }

}




// usuwanie

function removePin(){

    pin = pin.slice(0,-1);

    updateDots();

}





// kropki PIN

function updateDots(){

    const dots = document.querySelectorAll(".dots span");


    dots.forEach((dot,index)=>{


        if(index < pin.length){

            dot.classList.add("on");

        }else{

            dot.classList.remove("on");

        }


    });

}






// sprawdzanie PIN

function checkPin(){


    if(pin === correctPin){


        let login = document.querySelector(".login-screen");

        login.style.opacity = "0";

        login.style.transform = "scale(1.1)";



        setTimeout(()=>{


            login.style.display = "none";


            document.querySelector(".history").style.display="flex";


            document.body.style.overflow="auto";



        },1000);



    }else{


        alert("Nie pamiętasz naszej daty?! 💔");


        pin="";

        updateDots();


    }


}







// przejście do historii

function openStory(){


    const history = document.querySelector(".history");

    const story = document.querySelector(".story");



    history.classList.add("leave-history");



    setTimeout(()=>{


        history.style.display="none";


        story.style.display="block";


        window.scrollTo({

            top:0,

            behavior:"instant"

        });



        story.classList.add("show-story");



    },1200);



}








// LICZNIK OD 02.07.2024


const startDate = new Date("2024-07-02T00:00:00");



function updateCounter(){


    const now = new Date();



    const difference = now - startDate;



    const days = Math.floor(

        difference / (1000*60*60*24)

    );



    const hours = Math.floor(

        difference / (1000*60*60)

    ) % 24;



    const minutes = Math.floor(

        difference / (1000*60)

    ) % 60;





    document.getElementById("days").innerHTML = days;


    document.getElementById("hours").innerHTML = hours;


    document.getElementById("minutes").innerHTML = minutes;



}




setInterval(updateCounter,1000);


updateCounter();


function openLetter(){

    const envelope = document.querySelector(".envelope");

    envelope.classList.toggle("open");

}

function openLetter(){

    document.getElementById("letterPopup").style.display="flex";

}

function closeLetter(){

    document.getElementById("letterPopup").style.display="none";

}

window.onclick=function(e){

    const popup=document.getElementById("letterPopup");

    if(e.target===popup){

        popup.style.display="none";

    }

}

function closeStory(){

    document
        .getElementById("goodbyeScreen")
        .classList.add("show");

    setTimeout(()=>{

        location.reload();

    },5000);

}


const hiddenSections = document.querySelectorAll(".hidden-section");


const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:0.2

});


hiddenSections.forEach(section=>{

    observer.observe(section);

});




const cards = document.querySelectorAll(
".place-card, .moment-card, .quote-card, .music-card"
);


const cardObserver = new IntersectionObserver((entries)=>{

    entries.forEach((entry,index)=>{

        if(entry.isIntersecting){

            setTimeout(()=>{

                entry.target.classList.add("show-card");

            }, index * 150);

        }

    });

},{
    threshold:0.2
});


cards.forEach(card=>{

    cardObserver.observe(card);

});