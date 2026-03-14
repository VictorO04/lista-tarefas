import rl from "readline-sync";
import chalk from "chalk";

export const Deletar = (lista) => {
    console.log("\n- Digite o número da tarefa que deseja deletar");

    const entrada = rl.question(": ");
    const indiceParaRemover = Number(entrada);

    if (Number.isNaN(indiceParaRemover)) {
            console.log(chalk.red("❌ Digite um número válido\n"));
            return;
    }

    if (indiceParaRemover > lista.length || indiceParaRemover < 1) {
        console.log(chalk.red("❌ Tarefa não existe para deletar"));
        return;
    }

    const removido = lista.splice(indiceParaRemover - 1, 1)[0];
    console.log(chalk.green(`✅ ${removido} deletado com sucesso`));
}