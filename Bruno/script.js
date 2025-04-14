let total = 0;

function adicionarItem(nome, preco) {
  const lista = document.getElementById("itens");
  const item = document.createElement("li");
  item.textContent = `${nome} - R$ ${preco.toFixed(2)}`;
  lista.appendChild(item);

  total += preco;
  document.getElementById("total").textContent = total.toFixed(2);
}

const imagens = [
  "https://cdn-icons-png.flaticon.com/512/3075/3075977.png", 
  "https://cdn-icons-png.flaticon.com/512/3075/3075976.png", 
  "https://cdn-icons-png.flaticon.com/512/3075/3075973.png",
  "https://png.pngtree.com/png-clipart/20220429/original/pngtree-soda-vector-cartoon-illustration-png-image_7579967.png"  
];

let indice = 0;

function trocarImagem() {
  const slide = document.getElementById("slide");
  indice = (indice + 1) % imagens.length;
  slide.src = imagens[indice];
}

setInterval(trocarImagem, 5000);
