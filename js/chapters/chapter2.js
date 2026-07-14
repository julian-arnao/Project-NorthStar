function startChapterTwo(){

    setTheme("theme-chapter2");

    const chapter1 = document.getElementById("chapter");
    const chapter2 = document.getElementById("chapter2");

    chapter1.style.display = "none";
    chapter2.style.display="flex";

gsap.set("#scene2",{

    scale:0.95,

    opacity:0

});

gsap.to("#scene2",{

    opacity:1,

    scale:1,

    duration:2,

    ease:"power2.out"

});

    document.getElementById("chapter2Text").innerHTML = `

1 de julio de 2026...

Una salida doble.
Una película.
Muchas preguntas.
Y una tranquilidad extraña...

Como si conocerte fuera mucho más fácil
de lo que imaginaba.

`;

setTimeout(()=>{

    const next = document.getElementById("continueSection2");

    next.style.display="block";

    gsap.from(next,{
        opacity:0,
        y:25,
        duration:1
    });

},2500);

}
