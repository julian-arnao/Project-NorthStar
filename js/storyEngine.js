function playStory(lines, elementId){

    const container = document.getElementById(elementId);

    container.innerHTML = "";

    let i = 0;

    function nextLine(){

        if(i >= lines.length) return;

        const p = document.createElement("p");

        p.className = "storyLine";

        p.innerHTML = lines[i];

        p.style.opacity = "0";

        container.appendChild(p);

        gsap.to(p,{
            opacity:1,
            y:-10,
            duration:1
        });

        i++;

        setTimeout(nextLine,2500);

    }

    nextLine();

}