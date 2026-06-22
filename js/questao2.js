function questao2() {

    let numero = parseInt(document.getElementById("num2").value);

    let divisores = [];

    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            divisores.push(i);
        }
    }

    document.getElementById("q2").innerText =
        divisores.join(", ");
}
