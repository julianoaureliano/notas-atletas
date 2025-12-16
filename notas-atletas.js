function calcularMedia(atletas) {
  for (let i = 0; i < atletas.length; i++) {
    let atleta = atletas[i];

    // faz uma cópia das notas
    let notasOrdenadas = atleta.notas.slice();

    //ordena a matriz
    notasOrdenadas.sort((a, b) => b - a);

    // remove a menor e a maior nota
    notasOrdenadas = notasOrdenadas.slice(1, 4);

    // calcula a média das 3 notas
    let soma = 0;
    for (let j = 0; j < notasOrdenadas.length; j++) {
      soma += notasOrdenadas[j];
    }

    let media = soma / notasOrdenadas.length;
    //mostra
    console.log("Atleta:", atleta.nome);
    console.log("Notas Obtidas:", atleta.notas.sort().join(","));
    console.log("Média Válida:", media);
    console.log("");
  }
}
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88],
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33],
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8],
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5],
  },
];
calcularMedia(atletas);
