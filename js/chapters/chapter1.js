function startChapterOne() {

    const chapter = document.getElementById("chapter");
    const music = document.getElementById("bgMusic");
    const image = document.getElementById("sceneImage");
    const text = document.getElementById("chapterText");
    const button = document.getElementById("continueSection");
    const portada = document.querySelector(".container");

    // Música
    music.volume = 0;
    music.play().catch(() => {});

    gsap.to(music, {
        volume: 0.35,
        duration: 3
    });

    // Tema
    setTheme("theme-chapter1");

    // Texto del capítulo
    text.innerHTML = `
Junio de 2026...

No recuerdo exactamente el día (12/06).

Pero sí recuerdo perfectamente aquella noche.

Una discoteca llamada Feria.

Y una persona...

que sin imaginar se estaría convirtiendo
en una historia que me gustaría seguir escribiendo...

Hay encuentros que parecen casualidad...

hasta que el tiempo demuestra que nunca lo fueron.
`;

    // Estado inicial
    gsap.set(image, {
        opacity: 0,
        x: -40
    });

    gsap.set(text, {
        opacity: 0,
        x: 40
    });

    gsap.set(button, {
        opacity: 0,
        y: 20
    });

    // Ocultar portada
    gsap.to(portada, {
        opacity: 0,
        duration: 0.6,
        onComplete: () => {

            portada.style.visibility = "hidden";
            portada.style.pointerEvents = "none";

            chapter.style.display = "block";

            gsap.fromTo(chapter,
                {
                    opacity: 0,
                    y: 40
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    onComplete: () => {

                        gsap.to(image, {
                            opacity: 1,
                            x: 0,
                            duration: 1.2
                        });

                        gsap.to(text, {
                            opacity: 1,
                            x: 0,
                            duration: 1.2,
                            delay: 0.2
                        });

                        gsap.to(button, {
                            opacity: 1,
                            y: 0,
                            duration: 1,
                            delay: 0.8
                        });

                    }
                }
            );

        }
    });

}