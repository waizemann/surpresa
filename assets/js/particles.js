const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

function resize(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize", resize);

const stars = [];

for(let i = 0; i < 180; i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2,

        a:Math.random(),

        speed:Math.random()*0.01

    });

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(const star of stars){

        star.a += star.speed;

        const opacity = 0.5 + Math.sin(star.a)*0.5;

        ctx.beginPath();

        ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

        ctx.fillStyle=`rgba(255,255,255,${opacity})`;

        ctx.fill();

    }

    requestAnimationFrame(animate);

}

animate();