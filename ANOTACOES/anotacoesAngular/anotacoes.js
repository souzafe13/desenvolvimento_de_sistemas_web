/*
1º - crio o arquivo .env. *** não esquecer de mudar o nome do banco de dados
2º - crio a pasta src.
3º - crio as pastas controller, repository e services.
4º - dentro de repository, crio um arquivo connection.js.
5º - em src, abro um arquivo api.js.
5º - em src, abro um arquivo routes.js. *** no routes é só controller
6º - para criar o package json, clique com o botão direito em cima da pasta ADO4 e escolha a opção "Open in Integrated Terminal"
7º - Rode o comando npm init -y e, em seguida, npm i express nodemon dotenv cors.
8º - Vá em package json e troque "type": "commonjs" e coloque "module".
9º - crie todas as pastas correspondentes às tabelas (controller, repository e services).
10º - arrume routes.js (na rota são apenas os controllers).
11º - no arquivo package json, tem que inserir "test": "echo \"Error: no test specified\" && exit 1",
    "start": "nodemon src/api.js" *** melhor checar o arquivo anterior e baixar a biblioteca mysql2.
12º - nos arquivos da pasta controller (em todos os arquivos) tem que fazer o import e o express ***(aqui é o service)
--12º 2ª parte: 
        import { Router } from "express";
        const endpoints = Router();
        export default endpoints;  
13º - testar npm start.
14º - começar a fazer os arquivos "controllers", já colocando os imports que faltam e fazendo o crud.
15º - começar a criar os arquivos "services".
16º - começar a criar os arquivos "repository".
17º - não esquecer de baixar o package mysql2 *** npm install mysql2 ***

*/