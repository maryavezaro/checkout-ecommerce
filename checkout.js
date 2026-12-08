function calcularSubtotal(itens) {
    let subtotal = 0;

    for (let item of itens) {
        subtotal += item.preco * item.quantidade;
    }

    return subtotal;
}
function contarItens(itens) {
    let quantidade = 0;

    for(let item of itens) {
        quantidade += item.quantidade;
    }

    return quantidade;
}
function aplicarCupom(subtotal, codigo) {
    let total = subtotal;

    if (codigo === "DESC10") {
        total = subtotal * 0.90;
    } else if (codigo === "DESC20" && subtotal >= 200.00) {
        total = subtotal * 0.80;
    } else if (codigo === "FRETEGRATIS") {
        total = subtotal - 10;
    }

    if (total < 0) {
        total = 0;
    }
    return total;
}


function finalizarCompra(itens, codigoCupom) {
    const subtotal = calcularSubtotal(itens);
    const total = aplicarCupom(subtotal, codigoCupom);
    const desconto = subtotal - total;
    const quantidade = contarItens(itens);

    return {
        quantidadeItens: quantidade,
        subtotal: subtotal,
        desconto: desconto,
        total: total
    };
}
const itens = [
    { nome: "Camiseta", preco: 50, quantidade: 2 },
    { nome: "Tenis", preco: 150, quantidade: 1 }
];

console.log(finalizarCompra(itens, "DESC10"));
