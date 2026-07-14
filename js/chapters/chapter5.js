function startChapterFive(){

    setTheme("theme-chapter5");

    const chapter4 = document.getElementById("chapter4");
    const chapter5 = document.getElementById("chapter5");

    chapter4.style.display="none";
    chapter5.style.display="flex";

    gsap.from(chapter5,{
        opacity:0,
        y:40,
        duration:1.5
    });

    gsap.set("#scene5",{

        scale:.95,
        opacity:0

    });

    gsap.to("#scene5",{

        opacity:1,
        scale:1,
        duration:2

    });

    document.getElementById("chapter5Text").innerHTML=`

Julio iba mejorando...

Nunca imaginé
que aquella noche en Feria
sería el inicio
de una historia tan especial.

Entre conversaciones,
tiktoks compartidos,
películas, noches
y madrugadas conversando...

descubrí
que algunas personas
llegan sin hacer ruido,
pero terminan
iluminando nuestro camino.

Gracias
por recorrer este viaje.

⭐

`;

    setTimeout(()=>{

        const end=document.getElementById("finalSection");

        end.style.display="block";

        gsap.from(end,{

            opacity:0,
            y:20,
            duration:1

        });

    },1800);

}