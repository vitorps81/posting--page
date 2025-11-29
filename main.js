const form = document.querySelector('#post-form');
const tituloInput = document.querySelector('#titulo');
const conteudoInput = document.querySelector('#conteudo');
const btnEnviar = document.querySelector('#btn-enviar');
const btnLimpar = document.querySelector('#btn-limpar');
const statusEl = document.querySelector('#status');

const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');
const idRenderizar = document.querySelector('#renderizador-id');

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function limparFormulario() {
  tituloInput.value = '';
  conteudoInput.value = '';
  tituloInput.focus();
}

function validar() {
  const tituloVal = tituloInput.value.trim();
  const conteudoVal = conteudoInput.value.trim();
  if (tituloVal.length < 3) {
    statusEl.textContent = 'O título precisa ter pelo menos 3 caracteres.';
    tituloInput.focus();
    return false;
  }
  if (conteudoVal.length < 5) {
    statusEl.textContent = 'O conteúdo precisa ter pelo menos 5 caracteres.';
    conteudoInput.focus();
    return false;
  }
  return true;
}

btnLimpar.addEventListener('click', (e) => {
  e.preventDefault();
  limparFormulario();
  statusEl.textContent = 'Formulário limpo.';
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); 

  if (!validar()) return;

  btnEnviar.disabled = true;
  statusEl.textContent = 'Enviando post...';

  const data = {
    title: tituloInput.value,
    body: conteudoInput.value,
    userId: 1
  };

  fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8'
    },
    body: JSON.stringify(data)
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Resposta da rede não ok: ' + response.status);
      }
      return response.json();
    })
    .then(returnedData => {
      tituloRenderizar.textContent = returnedData.title || '—';
      conteudoRenderizar.textContent = returnedData.body || '—';
      idRenderizar.textContent = returnedData.id ?? '—';

      statusEl.textContent = 'Post publicado com sucesso!';
    })
    .catch(err => {
      console.error('Erro no fetch:', err);
      statusEl.textContent = 'Erro ao publicar: ' + err.message;
    })
    .finally(() => {
      btnEnviar.disabled = false;
    });
});
