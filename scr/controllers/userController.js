import Funcionario from "../models/Funcionario.js";

export const createFuncionario = async (req, res) => {
    try {
        const novoFuncionario = await Funcionario.create(req.body);
        res.status(201).json(novoFuncionario);
    } catch (error){
        res.status(500).json({ error: error.message });
    }
};

export const getFunc = async (req, res) => {
  try {
    const users = await Funcionario.findAll();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar usuários' });
  }
};

export const updateFunc = async (req, res) => {
  try {
    const [updated] = await Funcionario.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedFunc = await Funcionario.findByPk(req.params.id);
      res.status(200).json(updatedFunc);
    } else {
      res.status(404).json({ error: 'Usuário não encontrado' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteFunc = async (req, res) => {
  try {
    const deleted = await Funcionario.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      res.status(204).json({ message: 'Usuário deletado com sucesso' });
    } else {
      res.status(404).json({ message: 'Usuário não encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};