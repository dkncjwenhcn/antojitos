function entrar(){


document.getElementById("intro")
.style.display="none";


document.getElementById("loader")
.style.display="flex";



setTimeout(()=>{


document.getElementById("loader")
.style.display="none";


},2500);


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


location.href =

"mailto:diegomartineztorres2004@gmail.com?subject=Queja o sugerencia Antojitos Lety&body=Hola, quiero enviar una sugerencia:";


}







// PARTICULAS


for(let i=0;i<45;i++){


let p=document.createElement("span");


p.style.left=Math.random()*100+"%";


p.style.animationDelay=Math.random()*8+"s";


document
.getElementById("particles")
.appendChild(p);


}
