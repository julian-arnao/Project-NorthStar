function startChapterTwo(){

    setTheme("theme-chapter2");

    const chapter1 = document.getElementById("chapter");
    const chapter2 = document.getElementById("chapter2");

    const image = document.getElementById("scene2");
    const text = document.getElementById("chapter2Text");
    const button = document.getElementById("continueSection2");

    // Oculta capítulo anterior
    chapter1.style.display = "none";

    // Mostrar el nuevo
    chapter2.style.display = "block";

    // Subir al inicio
    window.scrollTo({
    top:0,
    behavior:"auto"
});

    // Preparar elementos
    gsap.set(chapter2,{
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

1 de julio de 2026...

Una salida doble.

Una película.

Muchas preguntas.

Y una tranquilidad extraña...

Como si conocerte fuera mucho más fácil
de lo que imaginaba.

`;

    // Animación del capítulo
    gsap.to(chapter2,{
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
