const valorContador = document.getElementById("valor-contador");

const btnSumar = document.getElementById("btnsumar");

const btnRestar = document.getElementById("btnrestar");

let cuenta = 0;

btnSumar.addEventListener("click", function() {
    cuenta = cuenta + 1;
    valorContador.textContent = cuenta;
    if (cuenta >10) {
        valorContador.style.color = "blue";
    }        
 });  

 btnRestar.addEventListener("click", function() {
    cuenta = cuenta - 1;
    valorContador.textContent = cuenta;
    if (cuenta <10) {
        valorContador.style.color = "black";
    }

 });

