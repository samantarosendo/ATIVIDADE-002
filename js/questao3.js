function questao3() {

    let podemDoar = 0;
    let naoPodem = 0;

    for (let i = 1; i <= 12; i++) {

        let idade = parseInt(prompt("Informe a idade:"));
        let peso = parseFloat(prompt("Informe o peso:"));

        if (idade >= 18 && idade <= 60 && peso > 50) {
            podemDoar++;
        } else {
            naoPodem++;
        }
    }

    document.getElementById("q3").innerText =
        "Podem doar: " + podemDoar +
        "\nNão podem doar: " + naoPodem;
}