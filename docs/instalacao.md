---
sidebar_position: 2
title: Instalação
---

# Instalação do Faroeste

Nesta página vamos explicar como preparar o ambiente e executar a aplicação Faroeste no computador.

## Pré-requisitos

Antes de começar, é necessário ter:

- Python instalado no computador;
- Os ficheiros do projeto Faroeste (`main.py` e `funcoes.py`);
- Um terminal para executar os comandos.

## 1. Verificar a instalação do Python

Abre o terminal e executa:

```bash
python --version
```

No Windows também podes utilizar:

```bash
py --version
```

No Linux ou macOS podes utilizar:

```bash
python3 --version
```

Estes comandos permitem confirmar se o Python está instalado.

## 2. Obter os ficheiros do projeto

Obtém a pasta do projeto Faroeste e confirma que contém os seguintes ficheiros:

```text
Faroeste/
├── main.py
├── funcoes.py
└── dados.json
```

O ficheiro `dados.json` é gerado automaticamente pela aplicação para guardar a biblioteca musical e as playlists.

## 3. Abrir a pasta no terminal

Abre um terminal dentro da pasta onde se encontra o ficheiro `main.py`.

Confirma que estás na pasta correta antes de executar a aplicação.

## 4. Executar a aplicação

Para iniciar o Faroeste, utiliza um dos seguintes comandos:

**Windows:**

```bash
python main.py
```

Ou:

```bash
py main.py
```

**Linux ou macOS:**

```bash
python3 main.py
```

Depois de executar o comando, deverá aparecer o menu principal da aplicação.

## 5. Começar a utilizar

Quando a aplicação iniciar, podes escolher uma das opções disponíveis através dos números apresentados no menu.

A partir daí, podes consultar a biblioteca, adicionar músicas, pesquisar artistas e criar playlists.

:::tip
Mantém o ficheiro `dados.json` na pasta do projeto para preservar os dados guardados pela aplicação.
:::
