import { Link, useParams } from 'react-router-dom';
import { projects, findProject, projectDate } from '../data/projects.js';
import ImageBox, { assetUrl } from '../components/ImageBox.jsx';
import MediaGallery from '../components/MediaGallery.jsx';
import Text from '../components/Text.jsx';
import NotFound from './NotFound.jsx';

function Section({ section }) {
  const content = (
    <>
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="body-text">
          <Text>{p}</Text>
        </p>
      ))}

      {section.steps && (
        <ol className="chips chips--steps">
          {section.steps.map((s, i) => (
            <li key={i}>
              <Text>{s}</Text>
            </li>
          ))}
        </ol>
      )}

      {section.list && (
        <ul className="bullet-list">
          {section.list.map((item, i) => (
            <li key={i}>
              <Text>{item}</Text>
            </li>
          ))}
        </ul>
      )}

      {section.links && (
        <ul className="doc-links">
          {section.links.map((l, i) => (
            <li key={i}>
              <a href={l.href} target="_blank" rel="noreferrer">
                <span className="doc-links__label">{l.label}</span>
                {l.desc && <span className="doc-links__desc">{l.desc}</span>}
                <span className="doc-links__arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {section.cards?.map((c, i) => (
        <div key={i} className="box">
          <strong>
            <Text>{c.title}</Text>
          </strong>
          <p>
            <Text>{c.body}</Text>
          </p>
        </div>
      ))}

      {section.figure && (
        <div className="figure-block">
          {section.figure.title && (
            <h3 className="figure-block__title">
              <Text>{section.figure.title}</Text>
            </h3>
          )}
          {section.figure.paragraphs?.map((p, i) => (
            <p key={i} className="body-text">
              <Text>{p}</Text>
            </p>
          ))}
          <div className="figure-grid">
            {section.figure.images.map((img, i) => (
              <figure key={i} className={img.wide ? 'figure-grid__item figure-grid__item--wide' : 'figure-grid__item'}>
                <a href={assetUrl(img.src)} target="_blank" rel="noreferrer" aria-label={`${img.caption} — 원본 크기로 보기`}>
                  <img src={assetUrl(img.src)} alt={img.caption} loading="lazy" />
                </a>
                <figcaption>
                  <Text>{img.caption}</Text>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {section.note && (
        <p className="section-note">
          <Text>{section.note}</Text>
        </p>
      )}
    </>
  );

  if (section.gallery) {
    return (
      <div className="gallery">
        {section.gallery.map((g, i) => (
          <ImageBox key={i} src={g.src} label={g.label} alt={g.label} className="gallery__item" />
        ))}
      </div>
    );
  }

  return (
    <div className="side-layout">
      <h2 className="side-layout__head h-medium">{section.title}</h2>
      <div className="side-layout__body stack">{content}</div>
    </div>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <section className="container project-head">
        <p className="eyebrow">
          <Text>{`${project.category} · ${projectDate(project)}`}</Text>
        </p>
        <h1 className="h-display">{project.title}</h1>
        <p className="lead">
          <Text>{project.oneLiner}</Text>
        </p>
        {project.build && (
          <div>
            <a href={project.build} target="_blank" rel="noreferrer" className="button-outline button-outline--small">
              게임 빌드 링크 <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
        <dl className="info-grid">
          {project.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.href ? <a href={m.href} target="_blank" rel="noreferrer">{m.value}</a> : <Text>{m.value}</Text>}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="container">
        {project.media?.length > 0 ? (
          <MediaGallery items={project.media} title={project.title} />
        ) : (
          <ImageBox src={project.hero?.src} label={project.hero?.label} alt={project.title} className="hero-image" />
        )}
      </div>

      <div className="container project-body">
        {project.sections.map((s, i) => (
          <Section key={i} section={s} />
        ))}
      </div>

      <nav className="container project-pager" aria-label="프로젝트 이동">
        <Link to={{ pathname: '/', hash: '#projects' }}>← 전체 프로젝트</Link>
        {next && next !== project && <Link to={`/projects/${next.slug}`}>다음: {next.title} →</Link>}
      </nav>
    </article>
  );
}
