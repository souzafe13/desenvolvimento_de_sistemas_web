-- Depois de criar o banco, na aba lateral esquerda (chamada Navigator), clique no botão de atualizar (duas setinhas girando) ao lado da palavra Schemas. O banco e as tabelas aparecerão lá!

/* =========================================================================
   📁 GUIA DEFINITIVO DE SQL: DO ZERO AO CRUD (COM RELACIONAMENTOS)
   =========================================================================
   CRUD significa: 
   C = Create (Criar/Inserir dados -> INSERT)
   R = Read   (Ler/Consultar dados -> SELECT)
   U = Update (Atualizar dados -> UPDATE)
   D = Delete (Deletar dados -> DELETE)
   ========================================================================= */

-- -------------------------------------------------------------------------
-- PASSO 1: CRIAÇÃO DO BANCO DE DADOS E TABELAS (DDL - Data Definition Language)
-- -------------------------------------------------------------------------

-- 1. Cria o banco de dados (se não existir) e o seleciona para uso
CREATE DATABASE IF NOT EXISTS catalogo_filmes;
USE catalogo_filmes;

-- 2. Cria as tabelas independentes (As que não possuem Chave Estrangeira/FK)
CREATE TABLE filme (
    id INT AUTO_INCREMENT PRIMARY KEY, -- Chave Primária, gera o ID sozinho (1, 2, 3...)
    titulo VARCHAR(255) NOT NULL,      -- NOT NULL significa que o preenchimento é obrigatório
    anoLancamento INT,
    duracao INT,                       -- Duração em minutos
    sinopse TEXT,                      -- TEXT é melhor que VARCHAR para textos longos
    classificacao VARCHAR(50),
    ativo BOOLEAN,                     -- 1 para Verdadeiro (Ativo), 0 para Falso (Inativo)
    cadastro DATETIME DEFAULT CURRENT_TIMESTAMP -- Preenche a data/hora automaticamente
);

CREATE TABLE ator (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    dataNascimento DATE,               -- Formato AAAA-MM-DD
    nacionalidade VARCHAR(100),
    cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE genero (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    ativo BOOLEAN,
    cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. Cria as tabelas de Relacionamento N:M (Muitos para Muitos)
CREATE TABLE filmeAtor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    filme INT,                         -- Vai receber o ID do filme
    ator INT,                          -- Vai receber o ID do ator
    personagem VARCHAR(255),
    protagonista BOOLEAN,
    -- Configuração das Chaves Estrangeiras (Foreign Keys):
    FOREIGN KEY (filme) REFERENCES filme(id),
    FOREIGN KEY (ator) REFERENCES ator(id)
);

CREATE TABLE filmeGenero (
    id INT AUTO_INCREMENT PRIMARY KEY,
    filme INT,
    genero INT,
    FOREIGN KEY (filme) REFERENCES filme(id),
    FOREIGN KEY (genero) REFERENCES genero(id)
);

-- -------------------------------------------------------------------------
-- PASSO 2: O 'C' DO CRUD -> CREATE (Inserindo dados com INSERT)
-- -------------------------------------------------------------------------

-- Inserindo Gêneros
INSERT INTO genero (nome, ativo) VALUES 
('Ficção Científica', 1),
('Ação', 1),
('Drama', 1);

-- Inserindo Atores (Data no formato Ano-Mês-Dia)
INSERT INTO ator (nome, dataNascimento, nacionalidade) VALUES 
('Keanu Reeves', '1964-09-02', 'Canadense'),
('Carrie-Anne Moss', '1967-08-21', 'Canadense');

-- Inserindo Filmes
INSERT INTO filme (titulo, anoLancamento, duracao, sinopse, classificacao, ativo) VALUES 
('Matrix', 1999, 136, 'Um hacker descobre a verdadeira natureza de sua realidade.', '14 Anos', 1),
('John Wick', 2014, 101, 'Um ex-assassino sai da aposentadoria para se vingar.', '16 Anos', 1);

-- Inserindo os Relacionamentos (A mágica acontece aqui!)
-- Ligando Matrix (filme id 1) aos Gêneros (Ficção Científica id 1 e Ação id 2)
INSERT INTO filmeGenero (filme, genero) VALUES (1, 1), (1, 2);

-- Ligando os Atores aos Filmes
-- Keanu Reeves (ator 1) em Matrix (filme 1) como Neo
INSERT INTO filmeAtor (filme, ator, personagem, protagonista) VALUES 
(1, 1, 'Neo / Thomas Anderson', 1);

-- Carrie-Anne Moss (ator 2) em Matrix (filme 1) como Trinity
INSERT INTO filmeAtor (filme, ator, personagem, protagonista) VALUES 
(1, 2, 'Trinity', 1);

-- Keanu Reeves (ator 1) em John Wick (filme 2) como John Wick
INSERT INTO filmeAtor (filme, ator, personagem, protagonista) VALUES 
(2, 1, 'John Wick', 1);


-- -------------------------------------------------------------------------
-- PASSO 3: O 'R' DO CRUD -> READ (Consultando dados com SELECT)
-- -------------------------------------------------------------------------

-- Consulta Simples: Trazer todos os filmes
SELECT * FROM filme;

-- Consulta com Filtro (WHERE): Trazer apenas filmes lançados antes dos anos 2000
SELECT titulo, anoLancamento FROM filme WHERE anoLancamento < 2000;

-- Consulta Avançada (INNER JOIN): Trazer o NOME DO FILME e os NOMES DOS ATORES que estão nele
-- Como os dados estão separados, precisamos "juntar" as tabelas passando pela tabela do meio (filmeAtor)
SELECT 
    filme.titulo AS Filme, 
    ator.nome AS Ator, 
    filmeAtor.personagem AS Personagem
FROM filme
INNER JOIN filmeAtor ON filme.id = filmeAtor.filme
INNER JOIN ator ON ator.id = filmeAtor.ator;


-- -------------------------------------------------------------------------
-- PASSO 4: O 'U' DO CRUD -> UPDATE (Atualizando dados)
-- -------------------------------------------------------------------------
-- REGRA DE OURO: NUNCA faça um UPDATE sem a cláusula WHERE!

-- Vamos corrigir a duração do filme Matrix (id 1) para 140 minutos
UPDATE filme 
SET duracao = 140 
WHERE id = 1;

-- Desativando um gênero específico (ex: Drama, que tem id 3)
UPDATE genero 
SET ativo = 0 
WHERE id = 3;


-- -------------------------------------------------------------------------
-- PASSO 5: O 'D' DO CRUD -> DELETE (Deletando dados)
-- -------------------------------------------------------------------------
-- REGRA DE OURO: NUNCA faça um DELETE sem a cláusula WHERE!
-- ATENÇÃO: Em tabelas relacionadas, você não pode deletar um filme se ele tiver 
-- um vínculo ativo na tabela 'filmeAtor'. É preciso deletar os vínculos (filhos) primeiro.

-- Exemplo: Vamos deletar o filme "John Wick" (id 2)
-- Primeiro deletamos os vínculos dele nas tabelas intermediárias:
DELETE FROM filmeAtor WHERE filme = 2;

-- Agora sim podemos deletar o filme em si com segurança:
DELETE FROM filme WHERE id = 2;

select * from filmeAtor;