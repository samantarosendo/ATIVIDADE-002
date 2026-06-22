function questao5() {

    let totalHabitantes = 0;

    let somaSalarioMasculino = 0;
    let quantidadeMasculino = 0;

    let mulheresFaixa = 0;

    let masculino2000 = 0;
    let feminino2000 = 0;

    while (confirm("Deseja cadastrar um habitante?")) {

        totalHabitantes++;

        let idade = parseInt(prompt("Idade:"));
        let sexo = prompt("Sexo (M/F):").toUpperCase();
        let renda = parseFloat(prompt("Renda:"));

        if (sexo === "M") {

            somaSalarioMasculino += renda;
            quantidadeMasculino++;

            if (renda >= 2000) {
                masculino2000++;
            }
        }

        if (sexo === "F") {

            if (renda >= 1000 && renda <= 3000) {
                mulheresFaixa++;
            }

            if (renda >= 2000) {
                feminino2000++;
            }
        }
    }

    let mediaMasculina = 0;

    if (quantidadeMasculino > 0) {
        mediaMasculina =
            somaSalarioMasculino / quantidadeMasculino;
    }

    document.getElementById("q5").innerText =
        "Habitantes cadastrados: " + totalHabitantes +
        "\nMédia salarial masculina: R$ " + mediaMasculina.toFixed(2) +
        "\nMulheres com renda entre R$1000 e R$3000: " + mulheresFaixa +
        "\n% Homens com renda ≥ R$2000: " +
        ((masculino2000 / totalHabitantes) * 100).toFixed(2) + "%" +
        "\n% Mulheres com renda ≥ R$2000: " +
        ((feminino2000 / totalHabitantes) * 100).toFixed(2) + "%";
}