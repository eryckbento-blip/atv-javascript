// Variáveis
let alunos = ["João", "Juliana", "Ana", "Caio"];
let media = [10, 8, 7.5, 9];

// Função para procurar aluno
function procurarAluno(nome) {

    // Verifica se o aluno existe na lista
    let indice = alunos.indexOf(nome);

    // Se encontrou o aluno
    if (indice !== -1) {
        return "A média do aluno " + nome + " é " + media[indice];
    } 
    
    // Caso não encontre
    else {
        return "Aluno não encontrado.";
    }
}

// Testes
console.log(procurarAluno("Ana"));
console.log(procurarAluno("Caio"));
console.log(procurarAluno("Carlos"));