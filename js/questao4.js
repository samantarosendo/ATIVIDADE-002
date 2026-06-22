function questao4() {

    let menores18 = 0;
    let acima65 = 0;
    let entre18e64 = 0;
    let feminino = 0;
    let masculino = 0;

    for (let i = 1; i <= 20; i++) {

        let nome = prompt("Nome:");
        let idade = parseInt(prompt("Idade:"));
        let sexo = prompt("Sexo (M/F):").toUpperCase();

        if (idade < 18) menores18++;
        if (idade > 65) acima65++;
        if (idade >= 18 && idade < 65) entre18e64++;

        if (sexo === "F") feminino++;
        if (sexo === "M") masculino++;
    }

    document.getElementById("q4").innerText =
        "Menores de 18: " + menores18 +
        "\nAcima de 65: " + acima65 +
        "\nEntre 18 e 64: " + entre18e64 +
        "\nFeminino: " + feminino +
        "\nMasculino: " + masculino;
}