function resetFormCriar() {
  document.getElementById('form-criar').reset();
}

function resetFormEditar() {
  document.getElementById('form-editar').reset();
}

function resetFormDeletar() {
  document.getElementById('form-deletar').reset();
}

function renderizarLista(funcionarios) {
  const ul = document.getElementById('lista-usuarios');
  ul.innerHTML = '';
  funcionarios.forEach(c => {
    const li = document.createElement('li');
    li.textContent = `ID: ${c.id}, ${c.name}, ${c.email}, ${c.cargo || '-'} `;
    ul.appendChild(li);
  });
}
