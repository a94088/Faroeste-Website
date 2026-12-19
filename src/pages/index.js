import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const features = [
  {
    icon: '🎵',
    title: 'Biblioteca musical',
    description: 'Consulta e organiza todas as músicas disponíveis, com informação sobre título, artista, género e ano.',
  },
  {
    icon: '🔎',
    title: 'Pesquisa de músicas',
    description: 'Encontra rapidamente as tuas músicas favoritas através do título ou do nome do artista.',
  },
  {
    icon: '🎧',
    title: 'Playlists personalizadas',
    description: 'Cria playlists e organiza as músicas na tua biblioteca.',
  },
  {
    icon: '🎤',
    title: 'Artistas',
    description: 'Consulta os artistas presentes na biblioteca e acompanha a quantidade de músicas de cada um.',
  },
];

function Feature({ icon, title, description }) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      title="Início"
      description="Faroeste - Uma aplicação de gestão de bibliotecas musicais."
    >
      <main>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              GESTÃO MUSICAL SIMPLIFICADA
            </span>

            <h1>
              A tua música.
              <br />
              <span>A tua biblioteca.</span>
            </h1>

            <p>
              O Faroeste é uma aplicação desenvolvida em Python
              que permite gerir bibliotecas musicais, organizar
              playlists e explorar artistas.
            </p>

            <div className={styles.heroButtons}>
              <Link className={styles.primaryButton} to="/docs/intro">
                Explorar documentação
              </Link>

              <a
                className={styles.secondaryButton}
                href="https://github.com/a94088"
                target="_blank"
                rel="noopener noreferrer"
              >
                Conhecer o projeto
              </a>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.musicCard}>
              <div className={styles.musicSymbol}>♫</div>
              <span>FAROESTE</span>
              <h2>Music Library</h2>
              <p>Organiza. Descobre. Partilha.</p>
              <div className={styles.soundBars}>
                {[35, 65, 45, 85, 55, 100, 60, 40, 75, 50].map(
                  (height, index) => (
                    <span
                      key={index}
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.features}>
          <div className={styles.sectionHeading}>
            <span>O QUE PODES FAZER</span>
            <h2>Descobre o Faroeste</h2>
            <p>
              Todas as ferramentas essenciais para gerir a tua
              biblioteca musical num só lugar.
            </p>
          </div>

          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <Feature key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <h2>Pronto para conhecer o Faroeste?</h2>
          <p>
            Descobre como funciona a aplicação e aprende a
            utilizar todas as suas funcionalidades.
          </p>
          <Link className={styles.primaryButton} to="/docs/intro">
            Consultar documentação
          </Link>
        </section>
      </main>
    </Layout>
  );
}