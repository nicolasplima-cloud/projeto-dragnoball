document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formulario-personagem');
  const campoNome = document.getElementById('campo-nome');
  const botaoBuscar = document.getElementById('botao-buscar');
  const mensagemStatus = document.getElementById('mensagem-status');

  const imagemPersonagem = document.getElementById('imagem-personagem');
  const campoGenero = document.getElementById('campo-genero');
  const campoRaca = document.getElementById('campo-raca');
  const campoKi = document.getElementById('campo-ki');
  const campoMaxKi = document.getElementById('campo-maxki');
  const campoAfiliacao = document.getElementById('campo-afiliacao');

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const busca = campoNome.value.trim();

    if (!busca) {
      mensagemStatus.textContent = 'Por favor, digite o nome ou ID de um personagem.';
      return;
    }

    const textoOriginal = botaoBuscar.textContent;
    botaoBuscar.disabled = true;
    botaoBuscar.textContent = 'Buscando...';
    mensagemStatus.textContent = 'Consultando API...';

    try {
      // Se o usuário digitou um número (ex: 1), busca direto em /api/characters/1
      // Se digitou um nome (ex: Goku), busca em /api/characters?name=Goku
      const ehNumero = /^\d+$/.test(busca);
      const url = ehNumero
        ? `https://dragonball-api.com/api/characters/${busca}`
        : `https://dragonball-api.com/api/characters?name=${encodeURIComponent(busca)}`;

      const resposta = await fetch(url);
      const dados = await resposta.json();

      // Se buscou por ID (/1), 'dados' é o objeto direto. Se buscou por nome, 'dados' é um array.
      const personagem = Array.isArray(dados) ? dados[0] : dados;

      if (!personagem || !personagem.name) {
        mensagemStatus.textContent = 'Personagem não encontrado!';
        limparCampos();
        return;
      }

      campoGenero.value = personagem.gender || 'Não informado';
      campoRaca.value = personagem.race || 'Não informado';
      campoKi.value = personagem.ki || 'Não informado';
      campoMaxKi.value = personagem.maxKi || 'Não informado';
      campoAfiliacao.value = personagem.affiliation || 'Não informado';

      if (personagem.image) {
        imagemPersonagem.src = personagem.image;
        imagemPersonagem.alt = `Imagem de ${personagem.name}`;
        imagemPersonagem.style.display = 'block';
      } else {
        imagemPersonagem.style.display = 'none';
      }

      mensagemStatus.textContent = `Personagem "${personagem.name}" encontrado!`;

    } catch (erro) {
      mensagemStatus.textContent = 'Erro ao consultar a API do Dragon Ball.';
      limparCampos();
      console.error(erro);
    } finally {
      botaoBuscar.disabled = false;
      botaoBuscar.textContent = textoOriginal;
    }
  });

  function limparCampos() {
    campoGenero.value = '';
    campoRaca.value = '';
    campoKi.value = '';
    campoMaxKi.value = '';
    campoAfiliacao.value = '';
    imagemPersonagem.src = '';
    imagemPersonagem.style.display = 'none';
  }
});
