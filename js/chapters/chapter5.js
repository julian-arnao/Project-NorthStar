function startChapterFive(){

    setTheme("theme-chapter5");

    const chapter4 = document.getElementById("chapter4");
    const chapter5 = document.getElementById("chapter5");

    const image = document.getElementById("scene5");
const leftText = document.getElementById("leftText5");
const rightText = document.getElementById("rightText5");
const button = document.getElementById("finalSection");

    // Ocultar capítulo anterior
    chapter4.style.display = "none";

    // Mostrar capítulo 5
    chapter5.style.display = "block";

    // Empezar desde arriba
    window.scrollTo({
        top:0,
        behavior:"instant"
    });

    // Estado inicial
    gsap.set(chapter5,{
        opacity:0
    });

    gsap.set(image,{
        opacity:0,
        x:40
    });

    gsap.set(leftText,{
    opacity:0,
    x:-40
});

gsap.set(rightText,{
    opacity:0,
    x:40
});

    gsap.set(button,{
        opacity:0,
        y:20
    });

    // Texto
    leftText.innerHTML=`

Julio iba mejorando...

Nunca imaginé
que aquella noche en Feria
sería el inicio
de una historia tan especial.

Entre conversaciones,

TikToks compartidos,

películas,

noches y madrugadas conversando...

`;

rightText.innerHTML=`

Descubrí

que algunas personas

llegan sin hacer ruido...

pero terminan
iluminando nuestro camino.

Gracias...

por recorrer este viaje.

⭐

`;

    // Animaciones
    gsap.to(chapter5,{
        opacity:1,
        duration:0.8
    });

    gsap.to(image,{
        opacity:1,
        x:0,
        duration:1,
        delay:0.2
    });

    gsap.to(leftText,{
    opacity:1,
    x:0,
    duration:1,
    delay:0.4
});

gsap.to(rightText,{
    opacity:1,
    x:0,
    duration:1,
    delay:0.6
});

    gsap.to(button,{
        opacity:1,
        y:0,
        duration:0.8,
        delay:1
    });

}