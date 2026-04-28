/**
 * RESPOSTAS DAS ATIVIDADES:
 * * 01. O 'package.json' funciona como a certidão de nascimento do projeto. Ele guarda o nome,
 * versão e a lista de pacotes que o projeto precisa para rodar. Um projeto "gerenciado pelo npm"
 * significa que usamos essa ferramenta para automatizar a instalação de bibliotecas e scripts.
 * * 02. Ao instalar o minimist, surge a pasta 'node_modules' (onde fica o código real da biblioteca)
 * e o 'package-lock.json' (que trava as versões exatas). O nome minimist aparece em "dependencies".
 * * 03. O objeto criado contém os argumentos organizados. O --cliente vira uma propriedade (key).
 * Usamos .slice(2) para pular os dois primeiros caminhos padrões do Node e pegar só o que digitamos.
 * * 04. Usamos aspas para que o terminal entenda que um texto com espaços é uma única informação (string).
 * Sem aspas, cada palavra seria tratada como um comando separado e daria erro ou ficaria incompleto.
 * * 05. Os valores vieram dos argumentos do terminal. Isso é vantajoso porque o código fica genérico:
 * não precisamos mexer no app.js para cadastrar nomes diferentes.
 * * 06/07. O arquivo foi criado na pasta registros usando fs.appendFileSync, que adiciona conteúdo
 * ao final do arquivo sem apagar o que já existia lá, permitindo criar um histórico.
 * * 08. A pasta é criada pelo fs.mkdirSync após o fs.existsSync checar se ela falta. Isso evita
 * que o programa trave por erro de diretório inexistente, tornando-o mais robusto.
 * * 09. O programa lê o arquivo com fs.readFileSync para exibir o acumulado no terminal logo 
 * após o novo registro ser salvo.
 * * 10. O process.exit() interrompe o código se faltar dados. Validação é essencial em sistemas
 * reais para evitar que o banco de dados fique sujo ou com informações incompletas.
 */

const fs = require('fs');
const path = require('path');
const minimist = require('minimist');

// Capturando argumentos do terminal (ex: --aluno="João" --servico="Livro")
const argumentos = minimist(process.argv.slice(2));

// Extraindo valores
const aluno = argumentos.aluno;
const servico = argumentos.servico;

// 10. Validação de dados (Segurança e Integridade)
// Se faltar um dado, o process.exit() interrompe a execução imediatamente.
if (!aluno || !servico) {
    console.log('❌ Erro: Informe o --aluno e o --servico.');
    console.log('Exemplo: node app.js --aluno Felipe --servico "Acesso AAPM"');
    process.exit(); 
}

// 08. Definição de caminhos e criação automática de pasta
const caminhoPasta = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(caminhoPasta, 'atendimentos.txt');

// Verifica se a pasta existe antes de tentar salvar (Evita erros de sistema)
if (!fs.existsSync(caminhoPasta)) {
    fs.mkdirSync(caminhoPasta);
}

// 06. Preparando o registro
const registro = `Aluno: ${aluno} | Serviço: ${servico}\n`;

// 07. fs.appendFileSync adiciona ao final do arquivo SEM apagar o que já existe.
fs.appendFileSync(caminhoArquivo, registro);

console.log('✅ Atendimento registrado com sucesso.');

// 09. Lendo o histórico completo
// O 'utf-8' é necessário para converter o binário em texto legível.
const historico = fs.readFileSync(caminhoArquivo, 'utf-8');

console.log('\n--- Histórico de Atendimentos ---');
console.log(historico);

/**
 * CONCLUSÃO:
 * O sistema agora é profissional: ele valida entradas, gerencia seus próprios arquivos 
 * e é fácil de usar por qualquer pessoa via linha de comando!
 */