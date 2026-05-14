//Exemplo de busca linear
function buscaLinear(arr, alvo) {
    for (let i = 0; i < arr.length; i++){
        //Verificação se o elemento atual é o alvo
        if (arr[i] === alvo) {
            return i; //Retorna ao índce
        }
    }
    return -1; //Retorna -1 se não encontrado
}

const lista = [10, 50, 30, 70, 80, 20];
console.log(buscaLinear(lista, 30)); // Saída 2
console.log(buscaLinear(lista, 99)); // Saída -1