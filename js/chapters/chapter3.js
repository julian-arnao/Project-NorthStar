function startChapterThree(){

    setTheme("theme-chapter3");

    const chapter2 = document.getElementById("chapter2");
    const chapter3 = document.getElementById("chapter3");

    const image = document.getElementById("scene3");
    const text = document.getElementById("chapter3Text");
    const button = document.getElementById("continueSection3");

    // Ocultar capítulo anterior
    chapter2.style.display = "none";

    // Mostrar nuevo capítulo
    chapter3.style.display = "block";

    // Ir arriba del todo
    window.scrollTo({
        top:0,
        behavior:"instant"
    });

    // Preparar animaciones
    gsap.set(chapter3,{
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

    text.innerHTML=`

Primero días de Julio...

Después de aquella salida...

Las conversaciones comenzaron
a aparecer cada vez con más frecuencia.

Ya no hablábamos solo por responder.

Hablábamos porque queríamos hacerlo.

Y sin darme cuenta...

esperaba con ilusión
el siguiente mensaje.

`;

    // Animaciones
    gsap.to(chapter3,{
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