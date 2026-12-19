---
sidebar_position: 4
title: Guia de Utilização
---

# Guia de Utilização do Faroeste 🎧

Nesta página vamos explicar como utilizar a aplicação Faroeste e conhecer as diferentes opções disponíveis no menu principal.

## 1. Iniciar a aplicação

Abre o terminal na pasta onde se encontra o projeto Faroeste e executa:

```bash
python main.py
```

No Windows também podes utilizar:

```bash
py main.py
```

Depois de executar o comando, será apresentado o menu principal da aplicação.

## 2. Conhecer o menu principal

O menu disponibiliza sete opções:

| Número | Ação |
|:---:|---|
| 1 | Ver biblioteca |
| 2 | Inserir música |
| 3 | Remover música |
| 4 | Pesquisar música |
| 5 | Criar playlist |
| 6 | Ver playlists |
| 7 | Ver artistas |

Para escolher uma funcionalidade, introduz o número correspondente no menu.

## 3. Consultar a biblioteca

Para consultar todas as músicas disponíveis:

1. Escolhe a opção **1**.
2. A aplicação apresenta as músicas guardadas.
3. Consulta o título, artista, género e ano de cada música.

## 4. Adicionar uma música

Para adicionar uma nova música:

1. Escolhe a opção **2**.
2. Introduz os dados solicitados pela aplicação.
3. A música é adicionada à biblioteca.

## 5. Remover uma música

Para remover uma música:

1. Escolhe a opção **3**.
2. Pesquisa pelo título da música.
3. A aplicação procura a música correspondente e permite removê-la.

A pesquisa não distingue letras maiúsculas de minúsculas.

## 6. Pesquisar músicas

Para procurar uma música:

1. Escolhe a opção **4**.
2. Introduz o título ou o nome do artista.
3. Consulta os resultados apresentados.

## 7. Criar uma playlist

Para criar uma playlist:

1. Escolhe a opção **5**.
2. Introduz o nome da playlist.
3. Seleciona músicas que já existam na biblioteca.

As playlists permitem organizar músicas de acordo com as preferências do utilizador.

## 8. Consultar playlists

Para consultar as playlists:

1. Escolhe a opção **6**.
2. A aplicação apresenta as playlists criadas.
3. Consulta as músicas incluídas em cada playlist.

## 9. Consultar artistas

Para conhecer os artistas presentes na biblioteca:

1. Escolhe a opção **7**.
2. A aplicação apresenta os artistas existentes.
3. Consulta a quantidade de músicas associada a cada artista.

## 10. Guardar os dados

O Faroeste utiliza um ficheiro chamado `dados.json` para guardar a biblioteca musical e as playlists.

Este ficheiro é gerado automaticamente pela aplicação.

:::tip
Mantém o ficheiro `dados.json` na pasta do projeto para que a aplicação possa continuar a utilizar os dados guardados.
:::

## Conclusão

O Faroeste reúne várias funcionalidades que facilitam a organização de uma biblioteca musical, permitindo adicionar, remover e pesquisar músicas, criar playlists e consultar artistas.
