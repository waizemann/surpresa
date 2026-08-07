const lua = document.querySelector(".lua");

document.addEventListener("mousemove", (e)=>{

    if(!lua) return;

    const x = (e.clientX / window.innerWidth - .5);
    const y = (e.clientY / window.innerHeight - .5);

    lua.style.transform = `
        translate(
            ${x * -25}px,
            ${y * -25}px
        )
    `;

});
const button = document.querySelector("#startButton");

const musica = document.querySelector("#musica");

const musicButton = document.querySelector("#musicButton");


button.addEventListener("click",()=>{


    document.body.classList.add("surpresa");


    window.scrollTo({

        top: window.innerHeight,

        behavior:"smooth"

    });

window.onload = () => {

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

};

    // iniciar música automaticamente

    if(musica){


        musica.volume = 0.4;


        musica.play()
        .then(()=>{


            if(musicButton){

                musicButton.innerHTML="⏸️";

                musicButton.classList.add("tocando");

            }


        })
        .catch((erro)=>{


            console.log(
                "Navegador bloqueou o autoplay:",
                erro
            );


        });


    }


});
const envelope = document.querySelector("#envelope");

const abrirCarta = document.querySelector("#abrirCarta");


abrirCarta.addEventListener("click",()=>{

    envelope.classList.toggle("aberto");

});
const itensTimeline = document.querySelectorAll(".timeline-item");


const observar = new IntersectionObserver((entradas)=>{

    entradas.forEach((entrada)=>{

        if(entrada.isIntersecting){

            entrada.target.classList.add("aparecer");

        }

    });


},{
    threshold:.2
});


itensTimeline.forEach((item)=>{

    observar.observe(item);

});
// Animação da linha do tempo

const timelineItens = document.querySelectorAll(".timeline-item");


const observer = new IntersectionObserver((entradas)=>{


    entradas.forEach((entrada)=>{


        if(entrada.isIntersecting){

            entrada.target.classList.add("aparecer");

        }


    });


},{
    threshold:0.2
});



timelineItens.forEach((item)=>{

    observer.observe(item);

});


let tocando = false;



musicButton.addEventListener("click",()=>{


    if(!tocando){


        musica.play();

        musicButton.classList.add("tocando");

        musicButton.innerHTML="⏸️";

        tocando=true;


    }else{


        musica.pause();

        musicButton.classList.remove("tocando");

        musicButton.innerHTML="🎵";

        tocando=false;


    }


});
// Criar partículas e corações


const efeitos = document.querySelector(".efeitos");



// partículas de luz

for(let i = 0; i < 80; i++){


    const estrela = document.createElement("span");


    estrela.className="particula";


    estrela.style.left = Math.random()*100+"%";

    estrela.style.top = Math.random()*100+"%";


    estrela.style.animationDelay = 
    Math.random()*5+"s";


    estrela.style.animationDuration =
    (3 + Math.random()*5)+"s";


    efeitos.appendChild(estrela);

}





// corações


for(let i = 0; i < 15; i++){


    const coracao = document.createElement("span");


    coracao.className="coracao";


    coracao.innerHTML="❤️";


    coracao.style.left =
    Math.random()*100+"%";


    coracao.style.animationDelay =
    Math.random()*8+"s";


    coracao.style.fontSize =
    (15 + Math.random()*25)+"px";


    efeitos.appendChild(coracao);


}
const textoCarta = `Meu amor,

Hoje é o seu dia, e eu queria aproveitar para te lembrar o quanto você é especial para mim.

Eu espero que você nunca esqueça o quanto você é uma pessoa incrível. Desde que você entrou na minha vida, você conseguiu deixar meus dias mais felizes, trouxe momentos que eu vou guardar com muito carinho e me fez sentir coisas muito boas.

Eu sou muito grato por ter conhecido você, pelo seu jeito, pelo seu sorriso, pelas nossas conversas e por todos os momentos que fizeram você se tornar alguém tão importante para mim.

Eu desejo que você continue sendo essa pessoa maravilhosa que você é. Nunca deixe ninguém mudar aquilo que faz você ser única.

Espero que você consiga realizar todos os seus sonhos, que tenha muita felicidade e que nunca faltem motivos para sorrir.

Obrigado por me fazer bem e por deixar minha vida mais bonita simplesmente sendo você.

Feliz aniversário ❤️

Nunca se esqueça: você é incrível.`;


let indice = 0;


function escreverCarta(){

    const campoCarta = document.querySelector("#textoCarta");

    if(indice < textoCarta.length){

        campoCarta.innerHTML += textoCarta.charAt(indice);

        indice++;

        setTimeout(escreverCarta,45);

    } 
    else {

        if(typeof efeitoFinalCarta === "function"){

            efeitoFinalCarta();

        }

    }

}


const cartaObserver = new IntersectionObserver((entradas)=>{

    if(entradas[0].isIntersecting){

        escreverCarta();

        cartaObserver.disconnect();

    }

},{
    threshold:.5
});


cartaObserver.observe(
    document.querySelector(".carta-amor")
);
// Criar estrelas atrás da carta

const ceuCarta = document.querySelector(".ceu-carta");


for(let i = 0; i < 60; i++){


    const estrela = document.createElement("span");


    estrela.className="estrela-carta";


    estrela.style.left =
    Math.random()*100+"%";


    estrela.style.top =
    Math.random()*100+"%";


    estrela.style.animationDelay =
    Math.random()*3+"s";


    ceuCarta.appendChild(estrela);

}



// Partículas quando termina a carta

function efeitoFinalCarta(){


    const carta = document.querySelector(".carta-box");


    for(let i = 0; i < 25; i++){


        const particula =
        document.createElement("span");


        particula.className="particula-amor";


        particula.innerHTML="✨";


        particula.style.left =
        (50 + (Math.random()*40-20))+"%";


        particula.style.top="50%";


        particula.style.animationDelay =
        Math.random()+"s";


        carta.appendChild(particula);


        setTimeout(()=>{

            particula.remove();

        },3000);


    }


}
const areaCoracoes = document.querySelector("#areaCoracoes");

const mensagemCoracoes = document.querySelector("#mensagemCoracoes");


let encontrados = 0;


const frases = [

    "Seu sorriso é uma das coisas mais bonitas que existem ❤️",

    "Espero que você nunca esqueça o quanto é especial ✨",

    "Você merece tudo de melhor nesse mundo 💖",

    "Continue sendo essa pessoa incrível que você é 🌹",

    "Nunca deixe ninguém apagar sua luz ⭐",

    "Obrigado por fazer parte da minha vida ❤️",

    "Que todos os seus sonhos se realizem ✨",

    "Seu jeito único é o que faz você ser especial 💕",

    "Que nunca faltem motivos para você sorrir 😊",

    "Você é uma pessoa maravilhosa ❤️"

];


let totalCoracoes = frases.length;



for(let i = 0; i < totalCoracoes; i++){


    const coracao = document.createElement("span");


    coracao.className="coracao-jogo";


    coracao.innerHTML="❤️";


    coracao.style.left =
    Math.random()*85+"%";


    coracao.style.top =
    Math.random()*80+"%";


    coracao.style.animationDelay =
    Math.random()*3+"s";



    coracao.onclick = ()=>{


        // mostra a frase

        mensagemCoracoes.innerHTML =
        frases[i];



        // animação de sumir

        coracao.style.transform="scale(0)";


        setTimeout(()=>{

            coracao.remove();

        },300);



        encontrados++;



        if(encontrados === totalCoracoes){


            setTimeout(()=>{

                mensagemCoracoes.innerHTML = 
                "Você encontrou todos os corações ❤️✨";


            },1000);


        }


    };



    areaCoracoes.appendChild(coracao);


}

const chama = document.querySelector("#chama");

const fumaca = document.querySelector("#fumaca");

const mensagemVela = document.querySelector("#mensagemVela");


let velaApagada = false;



if(chama){


    chama.addEventListener("click",()=>{


        if(velaApagada) return;



        chama.style.display="none";


        fumaca.classList.add("ativa");

for(let i = 0; i < 20; i++){


    const particula =
    document.createElement("span");


    particula.className =
    "particula-vela";


    particula.innerHTML="✨";


    particula.style.left =
    (50 + Math.random()*20-10)+"%";


    particula.style.top =
    "45%";


    document.querySelector(".bolo")
    .appendChild(particula);


    setTimeout(()=>{

        particula.remove();

    },2000);


}

        mensagemVela.innerHTML =
        "✨ Que todos os seus sonhos se realizem. Você merece tudo de mais bonito ❤️";



        velaApagada=true;


    });


}

const jardim = document.querySelector("#jardim");

const mensagemJardim = document.querySelector("#mensagemJardim");


let floresCriadas = 0;


const mensagensFlores = [

"Que sua vida seja sempre cheia de coisas bonitas 🌸",

"Que você nunca perca esse sorriso lindo ❤️",

"Que seus sonhos floresçam cada vez mais ✨",

"Que nunca falte felicidade no seu caminho 💖",

"Você merece um jardim inteiro de momentos felizes 🌹"

];



if(jardim){


jardim.addEventListener("click",(e)=>{


    floresCriadas++;


    const flor =
    document.createElement("span");


    const flores = [

        "🌸",
        "🌹",
        "🌷",
        "🌺",
        "🌻"

    ];


    flor.className="flor";


    flor.innerHTML =
    flores[
        Math.floor(
            Math.random()*flores.length
        )
    ];



    flor.style.left =
    e.offsetX+"px";


    flor.style.top =
    e.offsetY+"px";



    jardim.appendChild(flor);



    if(floresCriadas === 5){


   id="h5p0dc"
mensagemJardim.innerHTML =

"🌸 Assim como esse jardim nasceu aos poucos, espero que sua vida seja cheia de momentos bonitos, sonhos realizados e muitos motivos para sorrir ❤️";


    }

    if(jardim){


for(let i=0;i<25;i++){


    const luz =
    document.createElement("span");


    luz.className="vagalume";


    luz.style.left =
    Math.random()*100+"%";


    luz.style.top =
    Math.random()*100+"%";


    luz.style.animationDelay =
    Math.random()*3+"s";


    jardim.appendChild(luz);


}


}



});

}

const canvasEstrela =
document.querySelector("#canvasEstrela");


if(canvasEstrela){


const ctx =
canvasEstrela.getContext("2d");


canvasEstrela.width = 700;

canvasEstrela.height = 400;



ctx.lineWidth = 6;

ctx.lineCap = "round";

ctx.lineJoin = "round";


const gradiente =
ctx.createLinearGradient(
0,
0,
700,
400
);


gradiente.addColorStop(
0,
"#f9a8d4"
);


gradiente.addColorStop(
1,
"#c084fc"
);


ctx.strokeStyle = gradiente;



let desenhando=false;



function posicao(e){


    const rect =
    canvasEstrela.getBoundingClientRect();


    return {

        x:e.clientX - rect.left,

        y:e.clientY - rect.top

    };


}



canvasEstrela.addEventListener(
"mousedown",
(e)=>{


    desenhando=true;


    const p=posicao(e);


    ctx.beginPath();

    ctx.moveTo(p.x,p.y);


});



canvasEstrela.addEventListener(
"mousemove",
(e)=>{


    if(!desenhando) return;


    const p=posicao(e);


    ctx.lineTo(
        p.x,
        p.y
    );


    ctx.stroke();

    ctx.shadowBlur = 25;

ctx.shadowColor = "#f9a8d4";


});



window.addEventListener(
"mouseup",
()=>{


    desenhando=false;


});




// tocar no celular

canvasEstrela.addEventListener(
"touchstart",
(e)=>{


    desenhando=true;


    const touch=e.touches[0];


    const rect =
    canvasEstrela.getBoundingClientRect();


    ctx.beginPath();


    ctx.moveTo(

        touch.clientX-rect.left,

        touch.clientY-rect.top

    );


});



canvasEstrela.addEventListener(
"touchmove",
(e)=>{


    e.preventDefault();


    if(!desenhando)return;


    const touch=e.touches[0];


    const rect =
    canvasEstrela.getBoundingClientRect();


    ctx.lineTo(

        touch.clientX-rect.left,

        touch.clientY-rect.top

    );


    ctx.stroke();

    localStorage.setItem(
    "estrelaDela",
    canvasEstrela.toDataURL()
);


},{passive:false});




// salvar

document.querySelector("#salvarEstrela")
.onclick=()=>{


    localStorage.setItem(

        "estrelaDela",

        canvasEstrela.toDataURL()

    );


    canvasEstrela.animate(

    [

        {
            filter:
            "brightness(1)"
        },

        {
            filter:
            "brightness(2)"
        },

        {
            filter:
            "brightness(1)"
        }

    ],

    {

        duration:1000

    });


    document.querySelector("#mensagemEstrela")
    .innerHTML=

    "⭐ Sua estrela foi guardada. Ela agora faz parte dessa história ❤️";


};




// carregar desenho salvo

const desenhoSalvo =
localStorage.getItem("estrelaDela");


if(desenhoSalvo){


    const imagem=new Image();


    imagem.onload=()=>{


        ctx.drawImage(
            imagem,
            0,
            0
        );


    };


    imagem.src=desenhoSalvo;


}




// limpar

document.querySelector("#limparEstrela")
.onclick=()=>{


    ctx.clearRect(

        0,

        0,

        canvasEstrela.width,

        canvasEstrela.height

    );


    localStorage.removeItem(
        "estrelaDela"
    );


};


}

const secaoEstrela =
document.querySelector(".estrela-jogo");


if(secaoEstrela){


for(let i=0;i<50;i++){


    const estrela =
    document.createElement("span");


    estrela.className="estrela-fundo";


    estrela.style.left =
    Math.random()*100+"%";


    estrela.style.top =
    Math.random()*100+"%";


    estrela.style.animationDelay =
    Math.random()*3+"s";


    secaoEstrela.appendChild(estrela);


}


}

const listaAmor =
document.querySelector("#listaAmor");


const idiomas = [

"🇧🇷 Português — Eu te amo ❤️",

"🇺🇸 Inglês — I love you ❤️",

"🇪🇸 Espanhol — Te amo ❤️",

"🇫🇷 Francês — Je t’aime ❤️",

"🇮🇹 Italiano — Ti amo ❤️",

"🇩🇪 Alemão — Ich liebe dich ❤️",

"🇯🇵 Japonês — 愛してる ❤️",

"🇰🇷 Coreano — 사랑해 ❤️",

"🇨🇳 Chinês — 我爱你 ❤️",

"🇷🇺 Russo — Я тебя люблю ❤️",

"🇬🇷 Grego — Σ' αγαπώ ❤️",

"🇮🇱 Hebraico — אני אוהב אותך ❤️",

"🇮🇳 Hindi — मैं तुमसे प्यार करता हूँ ❤️",

"🇹🇷 Turco — Seni seviyorum ❤️",

"🇳🇱 Holandês — Ik hou van jou ❤️",

"🇵🇱 Polonês — Kocham Cię ❤️",

"🇵🇹 Latim — Te amo ❤️",

"🇫🇮 Finlandês — Rakastan sinua ❤️",

"🇻🇳 Vietnamita — Anh yêu em ❤️",

"🇹🇭 Tailandês — ฉันรักคุณ ❤️",

"🇮🇩 Indonésio — Aku cinta kamu ❤️",

"🇿🇦 Africâner — Ek is lief vir jou ❤️"

];



if(listaAmor){


idiomas.forEach((idioma,index)=>{


    const linha =
    document.createElement("div");


    linha.className="idioma";


    linha.innerHTML=idioma;


    linha.style.animationDelay =
    `${index * 0.12}s`;


    listaAmor.appendChild(linha);



});


}

if(abrirCarta){

    abrirCarta.onclick = ()=>{

        envelope.classList.add("aberto");

        abrirCarta.style.display="none";

    };

}


if(abrirCarta){


abrirCarta.onclick=()=>{


    envelope.classList.add("aberto");


    abrirCarta.style.display="none";


};


}