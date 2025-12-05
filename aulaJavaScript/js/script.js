function alteraTexto(){
    const texto = document.getElementById('texto');
    texto.textContent = "Alterei o texto uhul !";
}

function calcular(){

    const valor1 = document.getElementsById('vl1').value;
    const valor2 = document.getElementById("vl2").value;

    let soma = parseInt(valor1) + parseInt(valor2);

    alert(soma);
}

function boasVindas(){
    const nome = document.getElementById("usuario").value;
    alert("Seja bem-vindo, " + nome);
}