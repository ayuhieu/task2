document.querySelectorAll(".clock").forEach(clock=>{

    for(let i=1;i<=60;i++){

        const tick=document.createElement("div");
        tick.className="tick";

        if(i%5===0){
            tick.classList.add("big");
        }

        tick.style.transform=`rotate(${i*6}deg) translateY(-50px)`;

        clock.appendChild(tick);

    }

    for(let i=1;i<=12;i++){

        const num=document.createElement("div");
        num.className="number";
        num.innerText=i;

        num.style.position="absolute";
        num.style.top="50%";
        num.style.left="50%";
        num.style.transformOrigin="center";

        num.style.transform=`translate(-50%,-50%) rotate(${i*30}deg) translateY(-42px) rotate(-${i*30}deg)`;
        num.style.fontSize="11px";

        clock.appendChild(num);

    }

});
document.getElementById("modeSelect").addEventListener("change", e=>{
    setMode(e.target.value);
});