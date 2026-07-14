function startChapterFour(){

    setTheme("theme-chapter4");

    const chapter3 = document.getElementById("chapter3");
    const chapter4 = document.getElementById("chapter4");

    chapter3.style.display = "none";
    chapter4.style.display = "flex";

    gsap.from(chapter4,{
        opacity:0,
        y:40,
        duration:1.5
    });

    gsap.set("#scene4",{
        scale:0.95,
        opacity:0
    });

    gsap.to("#scene4",{
        opacity:1,
        scale:1,
        duration:2,
        ease:"power2.out"
    });

    document.getElementById("chapter4Text").innerHTML = `

Primera Semana De Julio...

Las conversaciones ya no eran
solo para pasar el tiempo.
Eran para compartir días,
pensamientos y sueños.

Nos entendíamos con miradas,
con silencios
que no incomodaban.

Y poco a poco...
sin darnos cuenta,
lo que empezó como algo casual
se convirtió en algo especial.
Ya no era solamente hablar...
era querer formar parte
del día del otro.

`;

    setTimeout(()=>{

        const next=document.getElementById("continueSection4");

        next.style.display="block";

        gsap.from(next,{
            opacity:0,
            y:20,
            duration:1
        });

    },1500);

}