// ✅ Agora usa funções globais diretamente
document.addEventListener('DOMContentLoaded', function () {

  function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
  }

  function renderizarLista(funcionarios) {
    const ul = document.getElementById('lista-funcionarios');
    if (!ul) return;
    ul.innerHTML = '';
    funcionarios.forEach(f => {
      const li = document.createElement('li');
      li.textContent = `ID: ${f.id} | ${f.nome} | ${f.cargo} | R$ ${f.salario}`;
      ul.appendChild(li);
    });
  }

  // CRIAR
  document.getElementById('form-criar').addEventListener('submit', async (e) => {
    e.preventDefault();
    const funcionario = {
      nome: getValue('nome'),
      cargo: getValue('cargo'),
      salario: parseFloat(getValue('salario')) || 0
    };
    try {
      await criarFuncionario(funcionario);  // ✅ Global
      document.getElementById('form-criar').reset();
      listarFuncionarios().then(renderizarLista);  // ✅ Global
    } catch (err) {
      alert('Erro: ' + err.message);
    }
  });

  // LISTAR
  document.getElementById('btn-listar').addEventListener('click', () => {
    listarFuncionarios().then(renderizarLista).catch(err => alert(err.message));
  });

// DELETAR
  document.getElementById('form-deletar').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = getValue('deletar-id');
    try {
      await deletarFuncionario(id);  // ✅ Global
      document.getElementById('form-deletar').reset();
      listarFuncionarios().then(renderizarLista);  // ✅ Global
    } catch (err) {
      alert('Erro: ' + err.message);
    }
  });
//EDITAR
  document.getElementById('form-editar').addEventListener('submit', async (e) => {
    e.preventDefault(); 
    const id = getValue('edit-id');
    const funcionario = {
      nome: getValue('edit-nome'),
      cargo: getValue('edit-cargo'),
      salario: parseFloat(getValue('edit-salario')) || 0
    };  
    try {
      await editarFuncionario(id, funcionario);
      document.getElementById('form-editar').reset();
    } catch (err) {
      alert('Erro: ' + err.message);
    }
       });

    listarFuncionarios().then(renderizarLista).catch(console.error);

  });
  