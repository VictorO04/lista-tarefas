import chalk from "chalk";

export const Listar = (lista) => {
    console.log(chalk.blue("\n📋 Tarefas"));
    if (lista.length > 0) {
        for (let i = 0; i < lista.length; i++) {
            console.log(` ${i + 1}. ${lista[i]}`);
        }

    } else {
        console.log("- Não há itens na lista de tarefas");
    }
    
}