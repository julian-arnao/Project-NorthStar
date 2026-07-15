function showFinalLetter(){

    const chapter5 = document.getElementById("chapter5");
    const letter = document.getElementById("letter");
    const content = document.getElementById("letterContent");

    // Vaciar contenido anterior
    content.innerHTML = "";

    // Ocultar capítulo 5 con transición
    gsap.to(chapter5,{
        opacity:0,
        duration:0.8,
        onComplete:()=>{

            chapter5.style.display="none";

            window.scrollTo({
                top:0,
                behavior:"instant"
            });

            letter.style.display="block";

            gsap.fromTo(letter,
            {
                opacity:0,
                y:40
            },
            {
                opacity:1,
                y:0,
                duration:1
            });

        }

    });

    const paragraphs=[

`Si llegaste hasta aquí...
gracias.

Porque significa que decidiste recorrer conmigo cada uno de estos recuerdos.`,

`Mientras escribía cada capítulo...
me di cuenta de que no estaba construyendo una página.
Estaba recordando una de las etapas más bonitas que he tenido la oportunidad de vivir.
Y entendí que nunca te conté cómo se veía toda esta historia desde mis ojos.`,

`Nunca fue solamente tu gusto por el anime.
Ni la forma tan bonita en la que saludabas a las personas.
Ni lo observadora que eres.
Ni lo natural que te resultaba hacer sentir bien a los demás.

Fue la tranquilidad que siento cuando estoy contigo.
Siento que puedo ser yo.
Y deseaba que tú también pudieras sentir eso conmigo.`,

`Nunca imaginé que llegaría el día en que esperaría con ilusión un mensaje tuyo.
O que una conversación pudiera cambiar por completo mi estado de ánimo.
Y cuando poco a poco sentí que nos estábamos alejando...
entendí cuánto significabas para mí.`,

`No hice esta página para hacerte sentir culpable.
Ni para pedirte que sintieras lo mismo.
Porque los sentimientos no se pueden exigir.
Y jamás querría que hicieras algo solamente para hacerme feliz.`,

`Lo único que quería...
era que alguna vez vieras esta historia desde mis ojos.
Que supieras por qué cada salida...
cada conversación...
cada película...
cada tiktok...
cada audio y mensaje tuyo...
cada gusto que tienes...
terminaron ocupando un lugar tan importante en mi corazón.`,

`Si después de pasar todo esto descubres que no sientes lo mismo...
también estará bien.
Porque lo único que siempre quise fue conocerte.
Y que tú también pudieras conocerme a mí.`,

`Si algún día decides seguir caminando conmigo...
lo haré con toda la paciencia del mundo.
Porque las cosas bonitas nunca necesitan prisa.`,

`Y si nuestros caminos terminan siendo diferentes...
también sonreiré.
Porque tuve la enorme suerte de coincidir contigo.`,

`Al final entendí...
Nunca fue el mar.
Nunca fueron las estrellas.
Siempre fuiste tú.

Con cariño,
Julián.

⚓🌙`

    ];

    let delay = 0;

    paragraphs.forEach(paragraph=>{

        setTimeout(()=>{

            const p = document.createElement("p");

            p.className = "storyLine";

            p.style.marginBottom = "60px";

            p.style.opacity = "0";

            p.innerText = paragraph;

            content.appendChild(p);

            gsap.to(p,{
                opacity:1,
                duration:1.5
            });

        },delay);

        delay += 2500;

    });

    setTimeout(()=>{

        const music = document.getElementById("bgMusic");

        gsap.to(music,{
            volume:0,
            duration:8,
            onComplete:()=>{
                music.pause();
            }
        });

    },delay + 1000);

}