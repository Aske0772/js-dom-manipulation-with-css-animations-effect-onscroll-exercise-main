"use strict"

const sections = document.querySelectorAll("section")


// window tager fat om browservinduet og ændrer det
window.onscroll = () => {
sections.forEach( sec => {

    //  fpår nuværende scrollposition
    let scrollDistance = window.scrollY;
    // får sektionens positiomn ift. toppen af dokumentet
    let secDistance = sec.offsetTop;
    // hvis sektionen er kommet ind i synsfeltet, tilføjes "show-animate", eller fjernes den
    if (scrollDistance >= secDistance ) {
        sec.classList.add("show-animate");
    } else {
        sec.classList.remove("show-animate");
    
    }
    });
    };

    const sectionOne = document.querySelector(".sec1");
    sectionOne.addEventListener("mouseover", function(){
    
        this.classList.add("scale");

    });

    sectionOne.addEventListener("mouseout", function(){
    
        this.classList.remove("scale");

    });


    // lav lyd og andre effekter og animationer til de 3 billeder
    // opretter lydfiler fra sound mappen
    const soundHorse = new Audio("/../sound/horse.wav");
    const soundBear = new Audio("/../sound/icebear.wav");
    const soundDog = new Audio("/../sound/dog.wav");
    // henter elementer fra html
    const dogElem = document.getElementById("dogElem");
    const bearElem = document.getElementById("bearElem");
    const horseElem = document.getElementById("horseElem");
    const worldElem = document.getElementById("worldElem");
    


    if (soundHorse) {
  horseElem.addEventListener("click", () => {
    soundHorse.play();
    horseElem.classList.toggle("animate");
    horseElem.classList.toggle("anim-scale");
  });
}

 if (soundBear) {
  bearElem.addEventListener("click", () => {
    soundBear.play();
    bearElem.classList.toggle("animate");
    bearElem.classList.toggle("anim-skew");
  });
}



if (dogElem) {
  dogElem.addEventListener("click", () => {
    soundDog.play();
    dogElem.classList.toggle("animate");
    dogElem.classList.toggle("anim-trans");
  });
}

if (worldElem) {
  worldElem.addEventListener("click", () => {
    worldElem.classList.toggle("animate");
    worldElem.classList.toggle("anim-scale-second");
  });
}