/* =========================================================================
   🚀 GUIA RÁPIDO: SETUP DE API COM NODE.JS E EXPRESS
   =========================================================================
   Siga esta ordem exata sempre que for criar um projeto novo de back-end.
   =========================================================================

   1️⃣ PREPARAÇÃO
   - Abra a pasta do projeto (ex: DSW > aula_01) no VS Code.
   - Abra o terminal integrado (atalho: Ctrl + `).

   2️⃣ INICIANDO O PROJETO (Criação do package.json)
   Comando: npm init -y
   O que faz: Cria o arquivo 'package.json', que é o coração do projeto e 
   vai anotar todas as bibliotecas que instalarmos daqui para frente.

   3️⃣ INSTALANDO AS BIBLIOTECAS (Dependências)
   Comando: npm i express nodemon dotenv cors
   O que faz: 
   - express: O framework principal para criar o servidor e as rotas.
   - nodemon: Reinicia o servidor automaticamente sempre que você salva o código.
   - dotenv: Esconde variáveis sensíveis (como senhas do seu banco de dados).
   - cors: Permite que projetos de front-end (como seus aplicativos Angular) 
     consigam consumir essa API sem serem bloqueados pelo navegador.

   4️⃣ CONFIGURANDO O 'package.json'
   - Abra o arquivo 'package.json' gerado no passo 2.
   - Adicione a linha: "type": "module", 
   O que faz: Permite usar a sintaxe mais moderna do JavaScript (import/export).

   5️⃣ PREPARANDO O CÓDIGO (No seu arquivo api.js)
   - Logo abaixo de onde você criar a constante do Express, adicione a linha: 
     api.use(express.json());
   O que faz: Ensina a sua API a ler e entender dados que chegam no formato 
   JSON (o famoso "corpo" ou "body" da requisição).

   6️⃣ LIGANDO O SERVIDOR
   Comando: node api.js
   O que faz: Coloca o seu servidor no ar. 
   (Dica: se quiser usar o nodemon que instalou, digite 'npx nodemon api.js').

   7️⃣ TESTANDO COM O POSTMAN
   - Abra o Postman (o aplicativo do ícone laranja).
   - Teste de raiz: http://localhost:5010/
   - Caminho de teste de rota: http://localhost:5010/ping

    **********************npm install mysql2********************************
   ========================================================================= */