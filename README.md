# Desafio para vaga de Backend NodeJS - Dot Digital Group

## Motivação

O objetivo deste desafio é desenvolver uma API em NodeJS, que responda em
formato JSON e permita o gerenciamento de cursos, turmas e usuários.

## Rotas

/cursos => Para assuntos relacionados a cursos
/turmas => Para assuntos relacionados a turmas
/usuarios => Para assuntos relacionados a usuarios

## Ferramentas

- node v22.19.0;
- jest v;
- postman v;
- swagger v;
- docker v;

## Organização do projeto

```bash
Aqui ficará a organização do projeto
```

## Como rodar o projeto

- É necessário estar com node versão 22 instalado em sua máquina e utilizar o yarn como gerenciador de dependencias
- Instalar as dependencias com o comando
```bash
yarn
```

### Para rodar o projeto utilizando o banco de sua máquina precisará seguir os seguintes passos:

- Trocar as variáveis de ambiente do banco no arquivo .env para o banco da sua máquina
- Apagar o 'ssl:require', pois ele é necessário apenas para banco na nuvem
- Criar o banco local com o seguinte comando:

```bash
node src/model/criarDB.js
```

- Agora pode rodar o comando 

```bash
yarn dev
```

### Para rodar o projeto utilizando o banco da nuvem:

Já existe um banco da nuvem conectado, necessita apenas rodar o projeto com o comando:

```bash
yarn dev
```

## Autora

Ana Karolina do Vale
