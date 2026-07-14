function startChapterThree(){

    setTheme("theme-chapter3");

    const chapter2 = document.getElementById("chapter2");
    const chapter3 = document.getElementById("chapter3");

    // Oculta el capítulo 2
    chapter2.style.display = "none";

    // Muestra el capítulo 3
    chapter3.style.display = "flex";
    chapter3.style.opacity = "1";

    // Animación de entrada
    gsap.from(chapter3,{
        opacity:0,
        y:40,
        duration:1.5
    });

    // Animación de la imagen
    gsap.set("#scene3",{
        scale:0.95,
        opacity:0
    });

    gsap.to("#scene3",{
        opacity:1,
        scale:1,
        duration:2,
        ease:"power2.out"
    });

    // Texto
    const text = document.getElementById("chapter3Text");
    text.style.opacity="1";

    text.innerHTML=`

Primero Días de Julio...

Después de aquella salida...
Las conversaciones comenzaron
a aparecer cada vez con más frecuencia.
Ya no hablábamos solo por responder.
Hablábamos porque queríamos hacerlo.

Y sin darme cuenta...
esperaba con ilusión
el siguiente mensaje.

`;

    // Mostrar botón
    setTimeout(()=>{

        const next = document.getElementById("continueSection3");

        next.style.display = "block";

        gsap.from(next,{
            opacity:0,
            y:20,
            duration:1
        });

    },1500);

}