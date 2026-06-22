function entrar(){

document.getElementById("intro").style.display="none";

document.getElementById("loader").style.display="flex";


setTimeout(()=>{

document.getElementById("loader").style.display="none";


},2000)


}




function mostrar(nombre){


document.querySelectorAll(".categoria")
.forEach(x=>{

x.classList.add("oculto");

});


document.querySelector("."
+nombre)
.classList.remove("oculto");


}




function correo(){


location.href=
"mailto:correo@ejemplo.com?subject=Sugerencia Antojitos Lety";


}





// particulas

for(let i=0;i<40;i++){


let p=document.createElement("span");


p.style.left=Math.random()*100+"%";

p.style.animationDelay=
Math.random()*8+"s";


document
.getElementById("particles")
.appendChild(p);



}