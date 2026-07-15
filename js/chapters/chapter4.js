function startChapterFour(){

    setTheme("theme-chapter4");

    const chapter3 = document.getElementById("chapter3");
    const chapter4 = document.getElementById("chapter4");

    const image = document.getElementById("scene4");
    const text = document.getElementById("chapter4Text");
    const button = document.getElementById("continueSection4");

    // Ocultar capítulo anterior
    chapter3.style.display = "none";

    // Mostrar este capítulo
    chapter4.style.display = "block";

    // Empezar desde arriba
    window.scrollTo({
        top:0,
        behavior:"instant"
    });

    // Estado inicial
    gsap.set(chapter4,{
        opacity:0
    });

    gsap.set(image,{
        opacity:0,
        x:40
    });

    gsap.set(text,{
        opacity:0,
        x:-40
    });

    gsap.set(button,{
        opacity:0,
        y:20
    });

    // Texto
   document.getElementById("leftText4").innerHTML=`

Primera Semana de Julio...

Las conversaciones ya no eran
solo para pasar el tiempo.

Eran para compartir días,
pensamientos y sueños.

Nos entendíamos con miradas,
con silencios
que no incomodaban.

`;

document.getElementById("rightText4").innerHTML=`

Y poco a poco...

sin darnos cuenta,

lo que empezó como algo casual
se convirtió en algo especial.

Ya no era solamente hablar...

era querer formar parte
del día del otro.

`;

    // Animaciones
    gsap.to(chapter4,{
        opacity:1,
        duration:0.8
    });

    gsap.to(image,{
        opacity:1,
        x:0,
        duration:1,
        delay:0.2
    });

    gsap.to(text,{
        opacity:1,
        x:0,
        duration:1,
        delay:0.4
    });

    gsap.to(button,{
        opacity:1,
        y:0,
        duration:0.8,
        delay:1
    });

}