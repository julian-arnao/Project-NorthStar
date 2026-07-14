window.addEventListener("load",()=>{

    // Luna
    gsap.from("#moon",{
        scale:.85,
        opacity:0,
        duration:3
    });

    gsap.to("#moon",{
        y:-8,
        repeat:-1,
        yoyo:true,
        duration:4,
        ease:"sine.inOut"
    });

    // Botón Zarpar
    document
    .getElementById("startButton")
    .addEventListener("click",()=>{

        startChapterOne();

    });

    // Botón Continuar
document
.getElementById("continueButton")
.addEventListener("click",()=>{

    console.log("Voy al capítulo 2");

    startChapterTwo();

});

document
.getElementById("continueButton2")
.addEventListener("click",()=>{

    gsap.to("#chapter2",{

        opacity:0,

        duration:1.5,

        onComplete:()=>{

            startChapterThree();

        }

    });

});

document
.getElementById("continueButton3")
.addEventListener("click",()=>{

    startChapterFour();

});

document
.getElementById("continueButton4")
.addEventListener("click",()=>{

    startChapterFive();

});

document
.getElementById("letterButton")
.addEventListener("click",()=>{

    showFinalLetter();

});

});

