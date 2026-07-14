const botao = document.getElementById("btn");
const texto = document.getElementById("texto");

botao.addEventListener("click", function (){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    texto.style.color = `rgb(${r}, ${g}, ${b})`;
})