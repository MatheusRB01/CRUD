import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Funcionario = sequelize.define('Funcionarios', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cargo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    salario: {
        type: DataTypes.DECIMAL(10, 2),  // Não STRING para valores monetários
        allowNull: true
    }
});

export default Funcionario;