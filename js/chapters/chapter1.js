function startChapterOne() {

    const music = document.getElementById("bgMusic");

music.volume = 0;

music.play().catch(()=>{});

gsap.to(music,{

    volume:0.35,

    duration:3

});

    setTheme("theme-chapter1");

    gsap.to(".container", {
        opacity: 0,
        duration: 1,
        onComplete:()=>{
        document.querySelector(".container").style.display="none";
        }
    });

    gsap.to("#chapter", {
        opacity: 1,
        duration: 1,
        delay: 1
    });

    setTimeout(() => {

        const image = document.getElementById("sceneImage");
        const text = document.getElementById("chapterText");

        gsap.to(image,{
            opacity:1,
            duration:2
        });

        text.innerHTML = `
Junio de 2026...

No recuerdo exactamente el día(12/06).
Pero sí recuerdo perfectamente aquella noche.
Una discoteca llamada Feria.
Y una persona...
que sin imaginar se estaria convirtiendo 
en una historia que me gustaria seguir escribiendo...

Hay encuentros que parecen casualidad... hasta que el tiempo demuestra que nunca lo fueron.
`;

        gsap.to(text,{
            opacity:1,
            y:0,
            duration:1.5
        });

    },3000);

setTimeout(()=>{

    document.getElementById("continueSection").style.opacity="1";

},2500);

}