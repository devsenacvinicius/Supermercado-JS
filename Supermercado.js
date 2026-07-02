function calcularPromocao() {
    // Entrada
    const produto = document.getElementById("produto").value;
    const preco = Number(document.getElementById("preco").value);

    // Processamento
    const total = preco * 2 + (preco * 0.5);

    // Saída
    document.getElementById("resposta1").textContent =
        produto + " - Promoção: leve 3 por R$ " + total.toFixed(2);

    document.getElementById("resposta2").textContent =
        "O 3º produto custa apenas R$ " + (preco * 0.5).toFixed(2);
}