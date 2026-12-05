import { posts, roles, socials } from './data';
import './styles.css';

const dateFmt = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

const yearOf = (iso: string) => new Date(iso).getFullYear();

export default function App() {
  const yearGroups = posts.reduce<Record<number, typeof posts>>((acc, p) => {
    const y = yearOf(p.date);
    (acc[y] ??= []).push(p);
    return acc;
  }, {});
  const years = Object.keys(yearGroups)
    .map(Number)
    .sort((a, b) => b - a);

  const lastUpdated = posts.reduce(
    (max, p) => (p.date > max ? p.date : max),
    posts[0].date,
  );

  return (
    <div className="wrap">
      <header className="head">
        <a href="#" className="head__brand">
          <span className="head__mark" aria-hidden="true">a</span>
          <span className="head__name">Alexandre Gaubert</span>
        </a>
        <nav className="head__nav" aria-label="Sommaire">
          <a href="#essais">Essais</a>
          <a href="#parcours">Parcours</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="intro">
          <p className="intro__lead">
            Ingénieur front-end basé à&nbsp;Lyon. Je travaille chez{' '}
            <a className="link" href="https://mergify.com">
              Mergify
            </a>{' '}
            sur les outils d’intégration continue — merge queue, CI&nbsp;Insights,
            quarantines.
          </p>
          <p className="intro__rest">
            Je tiens ici quelques essais courts sur React, TypeScript, les
            design systems, et la fabrique du logiciel en général. Mises à
            jour irrégulières — <em>à dessein</em>.
          </p>
          <p className="intro__status mono">
            <span className="dot" aria-hidden="true" />
            Disponible pour discuter — mise à jour le{' '}
            {dateFmt.format(new Date(lastUpdated))}
          </p>
        </section>

        <section id="essais" className="essays">
          <h2 className="h2">Essais</h2>
          <div className="essays__list">
            {years.map((year) => (
              <div key={year} className="essays__year">
                <div className="essays__year-label mono">{year}</div>
                <ul>
                  {yearGroups[year].map((p) => (
                    <li key={p.slug} className="essay">
                      <a href={`/blog/${p.slug}`} className="essay__link">
                        <div className="essay__head">
                          <h3 className="essay__title">{p.title}</h3>
                          <time
                            dateTime={p.date}
                            className="essay__date mono"
                          >
                            {dateFmt.format(new Date(p.date))}
                          </time>
                        </div>
                        <p className="essay__excerpt">{p.excerpt}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a className="essays__feed mono" href="/rss.xml">
            ↗ s’abonner au flux
          </a>
        </section>

        <section id="parcours" className="parcours">
          <h2 className="h2">Parcours</h2>
          <ul className="roles">
            {roles.map((r) => (
              <li key={r.company} className="role">
                <span className="role__period mono">{r.period}</span>
                <span className="role__company">
                  {r.href ? (
                    <a className="link" href={r.href} target="_blank" rel="noreferrer">
                      {r.company}
                    </a>
                  ) : (
                    r.company
                  )}
                </span>
                <span className="role__title">
                  <em>{r.role}</em>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact">
          <h2 className="h2">Contact</h2>
          <p className="contact__lead">
            Une idée d’article, une mission, ou juste l’envie d’échanger
            sur un texte — écrivez-moi.
          </p>
          <ul className="contact__list">
            {socials.map((s) => (
              <li key={s.label} className="contact__row">
                <span className="contact__label mono">{s.label}</span>
                <a className="contact__value" href={s.href}>
                  {s.value}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="foot">
        <span className="mono">© {new Date().getFullYear()} Alexandre Gaubert</span>
        <span className="mono foot__mid">Composé en Spectral · Lyon, FR</span>
        <a className="mono foot__top" href="#">↑ retour en haut</a>
      </footer>
    </div>
  );
}
