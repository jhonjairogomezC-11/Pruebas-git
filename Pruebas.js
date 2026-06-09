const ideas = [
	{text:"Organiza una mini-exposición de tus proyectos favoritos.", author:"Tú"},
	{text:"Crea un poema corto usando sólo palabras que empiecen por la misma letra.", author:"Reto"},
	{text:"Diseña un juego simple que use sólo 3 teclas.", author:"Idea"},
	{text:"Haz una foto diaria durante una semana desde el mismo ángulo.", author:"Foto-Reto"},
	{text:"Aprende 5 frases útiles en un idioma nuevo.", author:"Aprendizaje"},
	{text:"Construye una lista de reproducción para concentrarte 25 minutos.", author:"Música"},
	{text:"Escribe un micro-relato de 50 palabras sobre un objeto cotidiano.", author:"Narrativa"},
	{text:"Transforma una receta tradicional en versión vegana.", author:"Cocina"}
];

const ideaEl = document.getElementById('idea');
const authorEl = document.getElementById('author');
const newBtn = document.getElementById('newBtn');
const shareBtn = document.getElementById('shareBtn');
const card = document.getElementById('card');

function randomInt(max){return Math.floor(Math.random()*max)}

function setIdea(i){
	const item = ideas[i];
	ideaEl.textContent = item.text;
	authorEl.textContent = item.author;
	const hue = randomInt(360);
	document.body.style.background = `linear-gradient(160deg,hsl(${hue} 30% 7%), hsl(${(hue+25)%360} 30% 12%))`;
	card.style.borderColor = `rgba(255,255,255,0.06)`;
}

function randomIdea(){
	const i = randomInt(ideas.length);
	setIdea(i);
}

newBtn.addEventListener('click', ()=>{
	randomIdea();
});

document.addEventListener('keydown',(e)=>{
	if(e.code==='Space'){
		e.preventDefault();
		randomIdea();
	}
});

shareBtn.addEventListener('click',async ()=>{
	const text = `${ideaEl.textContent} — ${authorEl.textContent}`;
	if(navigator.share){
		try{await navigator.share({text})}catch(e){navigator.clipboard.writeText(text)}
	}else if(navigator.clipboard){
		await navigator.clipboard.writeText(text);
		alert('Texto copiado al portapapeles');
	}else{
		prompt('Copia manualmente:', text);
	}
});

// Inicializar
randomIdea();
