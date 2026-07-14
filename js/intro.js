const introText = document.getElementById("introText");
const story = document.getElementById("story");
const container = document.querySelector(".container");

const message =
`A veces...
una simple casualidad...
puede cambiar completamente
el rumbo de una historia.`;

let index = 0;

function typeWriter(){

    if(index < message.length){

        story.textContent += message.charAt(index);

        index++;

        setTimeout(typeWriter,55);

    }else{

        setTimeout(showTitle,2000);

    }

}

function showTitle(){

    introText.classList.add("hidden");

    setTimeout(() => {

        introText.style.display = "none";

        container.style.opacity = "1";

    }, 2000);

}

typeWriter();