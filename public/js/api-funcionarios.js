// ✅ Funções globais - acessíveis em qualquer lugar
const apiBase = 'http://localhost:5500/funcionarios';


window.criarFuncionario = async function(funcionario) {
  const res = await fetch(apiBase, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(funcionario)
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao criar');
  }
  return res.json();
}

window.listarFuncionarios = async function() {
  const res = await fetch(apiBase);
  if (!res.ok) throw new Error('Erro ao listar');
  return res.json();
}

window.editarFuncionario = async function(id, funcionario) {
  const res = await fetch(`${apiBase}/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(funcionario)
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao editar');
  }
   return res.json();
}

window.deletarFuncionario = async function(id) {
  const res = await fetch(`http://localhost:5500/funcionarios/${id}`, { method: 'DELETE' });
  if (res.status !== 204) throw new Error('Erro ao deletar');
  
}
