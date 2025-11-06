  function iniciarQuiz() {
      let pontos = 0;

      let pergunta1 = prompt("Qual é a capital do Brasil?");
      if (pergunta1 == "Brasília") {
        alert("Correto!");
        pontos++;
      } else {
        alert("Errado! A resposta certa é Brasília.");
      }

      let pergunta2 = prompt("Qual o País que obtem a Maior Muralha do mundo, seja em extensão quanto altura?");
      if (pergunta2 == 'China') {
        alert("Correto!");
        pontos++;
      } else {
        alert("Errado! A resposta é 4.");
      }

      let pergunta3 = prompt("Qual é o maior planeta do Sistema Solar?");
      if (pergunta3 == "Júpiter") {
        alert("Correto!");
        pontos++;
      } else {
        alert("Errado! É Júpiter.");
      }
      
      let pergunta4 = prompt("Qual foi o País que se originou a famosa Santa Inquisição");
      if (pergunta4 == "Espanha") {
        alert ("Correto!");
        pontos++;
      } else {
        alert("Errado! A resposta é Espanha.");
      }

      let pergunta5 = prompt("Qual foi o Autor da famosa pintura Mona Lisa?")
      if (pergunta5== "Leonardo Da Vinci" ) {
        alert("Correto!");
        pontos++;
      } else {
        alert("Errado! A resposta é Leonardo Da Vinci.");
      }

      let pergunta6 = prompt("Qual o elemento mais Raro do Universo, a Madeira ou Diamante?")
      if (pergunta6 == "Madeira"){
        alert("Acertou!");
        pontos++;
      } else {
        alert("Errado! Tente novamente!");
      }

      document.getElementById("resultado").innerText =
        "Você acertou " + pontos + " de 6 perguntas!";
    }