import rl from "readline-sync";
import chalk from "chalk";

export const Criar = (lista) => {
    console.log("\n- Digite a tarefa que deseja adicionar");
    const item = rl.question(": ").trim();

    if (item === "") {
        console.log(chalk.red("❌ Não é possível criar tarefa vazia"));
        return;
    }

    if (lista.some(tarefa => tarefa.toLowerCase() === item.toLowerCase())) {
        console.log(chalk.red("❌ Essa tarefa já existe"));
        return;
    }

    lista.push(item);
    console.log(chalk.green(`✅ ${item} adicionado com sucesso`));
    
}