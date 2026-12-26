import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Download, Film, Grid3X3, HandHeart, Languages, Menu, Mic, Scissors, X } from 'lucide-react';
import { resumeData } from './data/resumeData';
import profile from './assets/profile.jpg';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

const { personalInfo, experience, education, certifications, skills } = resumeData;
const resumeUrl = import.meta.env.BASE_URL + 'resume.pdf';
const navigation = [['Work', '#projects'], ['About', '#about'], ['Contact', '#contact']];
const skillGroups = [
  ['Machine learning & computer vision', ['Model training and evaluation', 'Image preprocessing', 'Scikit-learn', 'YOLO', 'OpenCV']],
  ['Programming & data', [...skills.programmingLanguages, ...skills.databases].map(({ name }) => name)],
  ['Web & deployment', ['Streamlit', ...skills.web.map(({ name }) => name)]],
  ['Workflow tools & skills', ['AI-assisted prototyping (vibe coding)', 'Claude', 'Debugging', 'Adaptability', 'Collaboration']],
];
const workHabits = [
  ['Breaking down problems', 'I split bigger tasks into smaller steps.'],
  ['Learning by building', 'I try new tools on small projects to understand how they work.'],
  ['Testing as I go', 'I check each feature with real examples after I build it.'],
  ['Iterating on feedback', 'I refine the design or code based on what I learn.'],
  ['Reading documentation', 'I look up examples and try them in my own code.'],
  ['Documenting my work', 'I write setup steps and explain how to run my projects.'],
];
const interests = [
  { title: 'Voice dubbing', icon: Mic, description: 'I’ve lent my voice to dubbing and enjoy experimenting with how tone changes a line.' },
  { title: 'Sudoku & maths', icon: Grid3X3, description: 'I like solving Sudoku and working through maths problems for fun.' },
  { title: 'Film appreciation', icon: Film, description: 'I enjoy noticing how performances, music, and cinematography shape a story.' },
  { title: 'Language learning', icon: Languages, description: 'I like picking up new words and phrases through songs and films.' },
  { title: 'Volunteering', icon: HandHeart, description: 'I enjoy helping with community events or tutoring students.' },
  { title: 'Handmade crafts', icon: Scissors, description: 'I make handmade greeting cards.' },
  { title: 'Photography', icon: Camera, description: 'I enjoy capturing everyday scenes and details.' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="shell site-nav" aria-label="Main navigation">
          <a className="brand" href="#home"><span>GR</span> Gadde Raajidha</a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-links" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className={menuOpen ? 'nav-links is-open' : 'nav-links'} id="site-links">
            <a className="github-top-link" href={personalInfo.github} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>GitHub <ArrowUpRight size={15} /></a>
            {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="button outline" href={resumeUrl} download="G_Raajidha_Resume.pdf">Résumé <Download size={15} /></a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="shell hero" id="home">
          <div>
            <a className="availability" href="#contact"><span /> Open to full-time AI &amp; ML roles <ArrowUpRight size={14} /></a>
            <h1>Gadde <em>Raajidha.</em></h1>
            <p className="hero-role">Computer Science student focused on machine learning</p>
            <p className="hero-copy">I’m most interested in building and evaluating ML models. My projects use machine learning to predict GitHub issue priority and computer vision to detect objects in video.</p>
            <div className="actions">
              <a className="button primary" href="#projects">Explore my work <ArrowDown size={17} /></a>
              <a className="button outline" href="#contact">Work with me <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-grid" aria-hidden="true" />
            <img src={profile} alt="Portrait of Gadde Raajidha" fetchPriority="high" />
          </figure>
        </section>

        <Projects />

        <section className="shell section about" id="about">
          <div>
            <p className="eyebrow">About me</p>
            <h2>How I work</h2>
            <p>I enjoy working through the model development process, from preparing datasets and training models to evaluating predictions and testing how they behave in an app.</p>
            <p>I adapt to the tools each project needs. I use Claude to explore ideas and prototype quickly, then review the code and test it against the problem I’m solving.</p>
          </div>
          <div className="skills" id="skills">
            {skillGroups.map(([title, items]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
          <ol className="work-habits">
            {workHabits.map(([title, description]) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </section>

        <section className="shell section interests" aria-labelledby="interests-title">
          <h2 id="interests-title">Outside of tech</h2>
          <div className="interests-grid">
            {interests.map(({ title, icon: Icon, description }) => (
              <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </section>

        <section className="shell section background" id="experience">
          <h2>Experience &amp; education</h2>
          <div className="background-grid">
            <div>
              {experience.map(item => <article key={item.company}><p className="eyebrow">{item.duration}</p><h3>{item.role} · {item.company}</h3><p>{item.description}</p><p>Built a YOLO-based wild animal detector and reduced manual dataset validation time by 30%.</p></article>)}
            </div>
            <div id="education">
              {education.map(item => <article key={item.institution}><p className="eyebrow">{item.duration}</p><h3>{item.institution}</h3><p>{item.degree} · {item.gradeType} {item.grade}</p></article>)}
            </div>
          </div>
          <details className="credentials"><summary>Certifications</summary><ul>{certifications.map(item => <li key={item.title}>{item.image ? <a href={import.meta.env.BASE_URL + item.image.slice(1)} target="_blank" rel="noreferrer">{item.title} <ArrowUpRight size={14} /></a> : item.title} <small>{item.issuer}</small></li>)}</ul></details>
        </section>

        <Contact />
      </main>

      <footer className="shell site-footer">
        <span>© {new Date().getFullYear()} Gadde Raajidha</span>
        <div><a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub</a><a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={personalInfo.leetcode} target="_blank" rel="noreferrer">LeetCode</a><a href="#home">Back to top <ArrowRight size={14} /></a></div>
      </footer>
    </>
  );
}
