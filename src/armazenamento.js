import fs from "fs";

const arquivo = "./tarefas.json";

export const CarregarTarefas = () => {
    try {
        const dado = fs.readFileSync(arquivo, "utf-8");
        return JSON.parse(dado);
    } catch (error) {
        return [];
    }
}
export const SalvarTarefas = (lista) => {
    fs.writeFileSync(arquivo, JSON.stringify(lista, null, 2));
}