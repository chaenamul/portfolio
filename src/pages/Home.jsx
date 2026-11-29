import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import ImageBox from '../components/ImageBox.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Text from '../components/Text.jsx';

function TimelineList({ items }) {
  return (
    <ol className="timeline">
      {items.map((item, i) => (
        <li key={i}>
          <span className="timeline__date">
            <Text>{item.date}</Text>
          </span>
          <span>
            <Text>{item.text}</Text>
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <section id="about" className="section">
        <div className="container about">
          <div className="about__photo">
            <ImageBox src={profile.photo} label="프로필 사진" alt={`${profile.name} 프로필 사진`} className="ratio-4-5" />
          </div>

          <div className="about__body">
            <div className="about__name">
              <h1>
                {profile.name} <span className="about__nickname">{profile.nickname}</span>
              </h1>
              <p className="about__tagline">
                <Text>{profile.tagline}</Text>
              </p>
            </div>

            <dl className="info-grid">
              {profile.info.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <Text>{row.value}</Text>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="stack">
              <h2 className="h-small">소개</h2>
              {profile.intro.map((p, i) => (
                <p key={i} className="body-text">
                  <Text>{p}</Text>
                </p>
              ))}
            </div>

            <div className="about__split">
              <div className="stack">
                <h2 className="h-small">이력</h2>
                <TimelineList items={profile.history} />
              </div>
              {/* <div className="stack">
                <h2 className="h-small">기술 스택</h2>
                <ul className="chips">
                  {profile.skills.map((s, i) => (
                    <li key={i}>
                      <Text>{s}</Text>
                    </li>
                  ))}
                </ul>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section section--gray">
        <div className="container stack-lg">
          <h2 className="h-section">참여 프로젝트</h2>
          <div className="project-grid">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section id="unidev" className="section section--compact">
        <div className="container side-layout">
          <div className="side-layout__head">
            <h2 className="h-small">{profile.unidev.name}</h2>
            <p className="muted">{profile.unidev.fullName}</p>
          </div>
          <div className="side-layout__body">
            <TimelineList items={profile.unidev.items} />
          </div>
        </div>
      </section>

      <section id="contact" className="section section--dark">
        <div className="container stack">
          <h2 className="h-section">연락처</h2>
          <div className="contact-links">
            {profile.contacts.map((c, i) =>
              c.href ? (
                <a key={i} href={c.href} className="button-outline" target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <Text>{c.label}</Text>
                </a>
              ) : (
                <span key={i} className="button-outline">
                  <Text>{c.label}</Text>
                </span>
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}
