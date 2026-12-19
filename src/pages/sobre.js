
import React from 'react';
import Layout from '@theme/Layout';
import styles from './sobre.module.css';

export default function Sobre() {
  return (
    <Layout title="Sobre" description="Conhece o projeto Faroeste">
      <main className={styles.sobre}>
        <h1>Sobre o Faroeste</h1>

        <p className={styles.intro}>
          O Faroeste é uma aplicação desenvolvida em Python
          para gerir uma biblioteca musical e apoiar artistas emergentes.
        </p>

        <section>
          <h2>O objetivo do projeto</h2>
          <p>
            Este projeto pretende facilitar a organização de músicas,
            permitindo aos utilizadores gerir a sua coleção musical
            de forma simples e intuitiva.
          </p>
        </section>

        <section>
          <h2>O que podes fazer?</h2>
          <ul>
            <li>Consultar a biblioteca musical;</li>
            <li>Adicionar e remover músicas;</li>
            <li>Pesquisar músicas por título ou artista;</li>
            <li>Criar e consultar playlists;</li>
            <li>Consultar os artistas e o número de músicas.</li>
          </ul>
        </section>

        <section>
          <h2>Como foi desenvolvido?</h2>
          <p>
            O Faroeste foi desenvolvido em Python e utiliza
            um ficheiro JSON para guardar os dados da biblioteca
            e das playlists. A aplicação funciona através de
            uma interface de linha de comandos.
          </p>
        </section>
      </main>
    </Layout>
  );
}
