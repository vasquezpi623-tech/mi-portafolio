import './App.css'

const projects = [
  {
    title: 'Mi Portafolio Web',
    description:
      'Sitio web personal creado con React para mostrar mis habilidades, proyectos y forma de contacto.',
    tags: ['React', 'CSS', 'Vite'],
    icon: '💻',
  },
  {
    title: 'Gestor de Tareas',
    description:
      'Aplicación sencilla para organizar actividades diarias, practicar lógica y manejo de componentes.',
    tags: ['JavaScript', 'UI', 'Productividad'],
    icon: '📝',
  },
  {
    title: 'Página Informativa',
    description:
      'Proyecto de maquetación con diseño responsivo enfocado en una estructura clara y atractiva.',
    tags: ['HTML', 'CSS', 'Responsive'],
    icon: '🌐',
  },
]

const skills = [
  { name: 'HTML & CSS', level: 85 },
  { name: 'JavaScript', level: 75 },
  { name: 'React', level: 70 },
  { name: 'Git & GitHub', level: 65 },
  { name: 'Trabajo en equipo', level: 90 },
  { name: 'Aprendizaje continuo', level: 95 },
]

const softSkills = [
  'Creatividad',
  'Responsabilidad',
  'Comunicación',
  'Adaptabilidad',
  'Resolución de problemas',
  'Curiosidad tecnológica',
]

function App() {
  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          <a className="brand" href="#inicio">
            <span className="brand-mark">A</span>
            <span>Angie VP</span>
          </a>
          <div className="nav-links">
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#contacto" className="nav-cta">
              Contacto
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-content">
            <p className="eyebrow">Portafolio personal</p>
            <h1>
              Hola, soy <span className="highlight">Vasquez Perez Angie</span>
            </h1>
            <p className="hero-subtitle">
              Estudiante y aspirante a profesional en tecnología
            </p>
            <p className="hero-text">
              Me apasiona aprender, crear soluciones digitales y seguir creciendo
              en el mundo del desarrollo. Busco convertir ideas en experiencias
              web útiles, bonitas y funcionales.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#proyectos">
                Ver mis proyectos
              </a>
              <a className="btn btn-secondary" href="#contacto">
                Contáctame
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Proyectos</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Ganas de aprender</span>
              </div>
              <div className="stat">
                <span className="stat-number">∞</span>
                <span className="stat-label">Creatividad</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="avatar-card">
              <div className="avatar-glow"></div>
              <div className="avatar-circle">
                <span className="avatar-initials">AV</span>
              </div>
              <div className="floating-badge badge-top">✨ Tecnología</div>
              <div className="floating-badge badge-bottom">🚀 En crecimiento</div>
              <p className="avatar-name">Angie Vasquez</p>
              <p className="avatar-role">Futura profesional tech</p>
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="section">
          <div className="section-heading">
            <p className="eyebrow">Conóceme</p>
            <h2>Sobre mí</h2>
            <p className="section-description">
              Un poco sobre quién soy y hacia dónde voy.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card main-about">
              <div className="about-icon">🌸</div>
              <h3>Mi historia</h3>
              <p>
                Soy <strong>Vasquez Perez Angie</strong>, estudiante con un gran
                interés por la tecnología y el desarrollo digital. Me motiva
                descubrir cómo funcionan las herramientas que usamos todos los
                días y aprender a construirlas por mí misma.
              </p>
              <p>
                Como aspirante a profesional en tecnología, busco fortalecer mis
                conocimientos, participar en proyectos que me reten y aportar
                soluciones creativas con una actitud positiva y responsable.
              </p>
            </div>

            <div className="about-card">
              <div className="about-icon">🎯</div>
              <h3>Mi objetivo</h3>
              <p>
                Desarrollarme profesionalmente en el área tecnológica,
                adquiriendo experiencia y habilidades que me permitan crear
                productos digitales con impacto.
              </p>
            </div>

            <div className="about-card">
              <div className="about-icon">💡</div>
              <h3>Lo que me inspira</h3>
              <p>
                La innovación, el aprendizaje constante y la posibilidad de
                transformar ideas en proyectos reales que ayuden a las personas.
              </p>
            </div>
          </div>
        </section>

        <section id="proyectos" className="section section-alt">
          <div className="section-heading">
            <p className="eyebrow">Mi trabajo</p>
            <h2>Mis proyectos</h2>
            <p className="section-description">
              Algunos proyectos que representan mi aprendizaje y creatividad.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span className="project-icon">{project.icon}</span>
                  <span className="project-badge">Proyecto</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="habilidades" className="section">
          <div className="section-heading">
            <p className="eyebrow">Lo que sé hacer</p>
            <h2>Mis habilidades</h2>
            <p className="section-description">
              Tecnologías y cualidades que me ayudan a seguir creciendo.
            </p>
          </div>

          <div className="skills-layout">
            <div className="skills-card">
              <h3>Habilidades técnicas</h3>
              <div className="skills-list">
                {skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-header">
                      <span>{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="skills-card soft-skills-card">
              <h3>Habilidades personales</h3>
              <p className="soft-skills-text">
                Además de lo técnico, valoro las cualidades que hacen posible un
                buen trabajo y un aprendizaje constante.
              </p>
              <div className="soft-skills">
                {softSkills.map((skill) => (
                  <span className="soft-skill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
              <div className="quote-card">
                <p>
                  “Cada pequeño avance me acerca a la profesional que quiero ser.”
                </p>
                <span>— Angie</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="section section-alt">
          <div className="section-heading">
            <p className="eyebrow">Hablemos</p>
            <h2>Contacto</h2>
            <p className="section-description">
              ¿Te gustaría conocer más sobre mi trabajo? ¡Me encantaría conectar!
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card contact-info">
              <h3>¡Conectemos!</h3>
              <p>
                Estoy abierta a nuevas oportunidades de aprendizaje, proyectos y
                experiencias que me permitan crecer en el mundo de la tecnología.
              </p>

              <div className="contact-items">
                <a className="contact-item" href="mailto:angie.vasquez@email.com">
                  <span className="contact-icon">📧</span>
                  <div>
                    <span className="contact-label">Correo</span>
                    <span className="contact-value">angie.vasquez@email.com</span>
                  </div>
                </a>

                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <span className="contact-label">Ubicación</span>
                    <span className="contact-value">Perú</span>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">🎓</span>
                  <div>
                    <span className="contact-label">Perfil</span>
                    <span className="contact-value">
                      Estudiante y aspirante a profesional en tecnología
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-card contact-form-card">
              <h3>Envíame un mensaje</h3>
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  const form = e.currentTarget
                  const name = form.elements.namedItem('name').value
                  const message = form.elements.namedItem('message').value
                  const subject = encodeURIComponent(
                    `Mensaje de ${name} desde tu portafolio`
                  )
                  const body = encodeURIComponent(message)
                  window.location.href = `mailto:angie.vasquez@email.com?subject=${subject}&body=${body}`
                }}
              >
                <label className="field">
                  <span>Nombre</span>
                  <input type="text" name="name" placeholder="Tu nombre" required />
                </label>
                <label className="field">
                  <span>Mensaje</span>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Escribe tu mensaje aquí..."
                    required
                  ></textarea>
                </label>
                <button type="submit" className="btn btn-primary btn-full">
                  Enviar mensaje
                </button>
                <p className="form-note">
                  * El botón abrirá tu correo para enviar el mensaje.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-brand">Vasquez Perez Angie</p>
        <p>Hecho con dedicación, creatividad y muchas ganas de aprender.</p>
        <p className="footer-copy">© 2026 · Portafolio personal</p>
      </footer>
    </div>
  )
}

export default App
