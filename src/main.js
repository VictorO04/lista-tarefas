import rl from "readline-sync";
import chalk from "chalk";
import { Listar } from "./listar.js";
import { Criar } from "./criar.js";
import { Deletar } from "./deletar.js";
import { CarregarTarefas, SalvarTarefas } from "./armazenamento.js";

const Main = () => {
    const lista = CarregarTarefas();
    
    while (true) {
        console.clear();

        console.log(chalk.blue.bold("-- Gerenciador de tarefas --"));
        console.log("\n1 - Listar\n2 - Adicionar\n3 - Deletar\n0 - Sair");

    
        const entrada = rl.question("\n: ");
        const acao = Number(entrada);

        if (Number.isNaN(acao)) {
            console.log(chalk.red("❌ Digite um número válido\n"));
            continue;
        }

        switch (acao) {
            case 1:
                Listar(lista);
                break;
            case 2:
                Criar(lista);
                SalvarTarefas(lista);
                break;
            case 3:
                Deletar(lista);
                SalvarTarefas(lista);
                break;
            case 0:
                return;
            default:
                console.log(chalk.red("❌ Digite um número válido"));
        }

        rl.question(chalk.yellow("\nPressione ENTER para voltar ao menu..."))
    }
}

Main();