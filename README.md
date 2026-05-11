# Testes Unitários com Mocha

Este repositório reúne exemplos de testes unitários desenvolvidos com **Mocha** durante a Pós-graduação em Automação de Testes de Software, na disciplina **Programação para Automação de Testes**.

Os projetos têm como objetivo praticar lógica de programação, validação de regras de negócio e estruturação de testes automatizados utilizando JavaScript e Node.js.

---

## Tecnologias Utilizadas

* Node.js
* Mocha
* JavaScript
* Node Assert
* Mochawesome

---

## Objetivo do Projeto

Os exemplos presentes neste repositório foram desenvolvidos com foco em:

- Prática de testes unitários
- Estruturação de cenários de teste
- Validação de regras de negócio
- Aprendizado de automação de testes com Mocha
- Organização de código em JavaScript
- Geração de relatórios automatizados de execução

---

## Como Executar os Testes

> É necessário ter o Node.js instalado.

Inicialize o projeto:

```bash
npm init -y
```

No arquivo `package.json`, altere:

```json
"type": "commonjs"
```

para:

```json
"type": "module"
```

Instale o Mocha:

```bash
npm i mocha
```

Execute os testes:

```bash
npx mocha
```

---

## Mochawesome

Na pasta `aula06`, foi utilizada a biblioteca **Mochawesome** para geração de relatórios automatizados dos testes.

### Instalação

```bash
npm i mochawesome
```

### Execução dos testes com relatório

```bash
npx mocha --reporter mochawesome
```

---

## Como Abrir o Relatório

### Windows

```bash
start mochawesome-report/mochawesome.html
```

### Mac

```bash
open mochawesome-report/mochawesome.html
```

---

## Sobre os Testes

Os testes unitários foram desenvolvidos utilizando:

* `describe()` para agrupar suítes de testes
* `it()` para definir casos de teste
* `assert.equal()` para validação dos resultados
* `assert.throws()` para validação de mensagens de erro

O projeto tem como foco validar diferentes comportamentos de funcionalidades através de testes automatizados, simulando cenários positivos e negativos.
