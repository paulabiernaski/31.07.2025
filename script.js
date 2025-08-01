document.getElementById('formulario').addEventListener('submit', function (event) {
  event.preventDefault(); // impede o envio do formulário

  const mensagem = document.getElementById("mensagem").value.toUpperCase();
  const chave = parseInt(document.getElementById("chave").value);
  let resultado = "";

  for (let i = 0; i < mensagem.length; i++) {
    let char = mensagem[i];

    if (char >= "A" && char <= "Z") {
      let codigo = mensagem.charCodeAt(i);
      let novoCodigo = ((codigo - 65 + chave) % 26) + 65;
      resultado += String.fromCharCode(novoCodigo);
    } else {
      resultado += char; // mantém espaços e símbolos
    }
  }

  document.getElementById("resultado").textContent = "🔐 Resultado criptografado: " + resultado;
});
