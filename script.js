// Função para gerar as estrelas
function gerarEstrelas(qtd) {
  let estrelas = "";
  for (let i = 1; i <= 5; i++) {
    estrelas += i <= qtd ? "★" : "☆"; // ★ estrela cheia | ☆ estrela vazia
  }
  return estrelas;
}

async function carregarLivros() {
  try {
    const response = await fetch("livros.json"); // carrega o JSON
    const livros = await response.json();

    const container = document.getElementById("livros-container");

    livros.forEach(livro => {
      const card = document.createElement("article");
      card.className = "book";

      card.innerHTML = `
        <img src="${livro.capa}" alt="Capa do livro ${livro.titulo}" loading="lazy">
        <h2 class="book-title">${livro.titulo}</h2>
        <p class="book-rating">${gerarEstrelas(livro.avaliacao)}</p>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    console.error("Erro ao carregar livros:", error);
  }
}

carregarLivros();
