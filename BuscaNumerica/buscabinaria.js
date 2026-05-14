function buscaBinaria(array, alvo){
    let inicio = 0;
    let fim = array.length - 1;
    
    while (inicio <= fim){
        // Calcula o ponto médio
        let meio = Math.floor((inicio + fim) / 2);

        if (array[meio] === alvo){
            return meio; // Alvo encontrado
        } else if (array[meio] < alvo){
            inicio = meio + 1; // Busca na metade direita
        } else {
            fim = meio - 1; // Busca na metade esquerda
        }
    }

    return -1; // Alvo não encontrado
}

// Exemplo de uso:
const numeros = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
console.log(buscaBinaria(numeros, 23)); // Saída: 5