'use client'

import { useState, type ReactNode } from 'react'
import { Download } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { useMultiInView } from '@/hooks/use-intersection-observer'
import styles from './Experience.module.scss'

function parseBold(text: string): ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

type Lang = 'es' | 'en'

const experiences = [
  {
    role: { es: 'Frontend developer', en: 'Frontend developer' },
    company: { es: 'Desarrollos Online', en: 'Desarrollos Online' },
    location: { es: 'Madrid', en: 'Madrid' },
    period: { es: '2025 - Actualidad', en: '2025 - Present' },
    summary: {
      es: 'Responsable del desarrollo frontend de aplicaciones web corporativas del sector retail y social, con foco en la maquetación avanzada, la accesibilidad y la entrega autónoma de plataformas de alto tráfico, incorporando herramientas de **IA** al flujo de trabajo diario.',
      en: 'Responsible for frontend development of corporate web applications in the retail and social sectors, focused on advanced layout, accessibility, and the independent delivery of high-traffic platforms, integrating **AI** tools into the daily workflow.',
    },
    achievements: {
      es: [
        'Lideré el desarrollo de una plataforma energética con más de **100.000 usuarios**, asegurando la consistencia visual y optimizando su rendimiento con ayuda de **IA (LLMs)**.',
        'Desarrollé y mantuve webs corporativas con **HTML, Sass, JavaScript y PHP**, con foco en **accesibilidad (WCAG)** y componentes reutilizables, reduciendo los tiempos de entrega un **20%**.',
        'Refactoricé estilos con **Sass** y metodología **BEM**, facilitando su mantenimiento y reduciendo los tiempos de maquetación un **15%**.',
      ],
      en: [
        'Led the development of an energy platform with over **100,000 users**, ensuring visual consistency and optimizing its performance with the help of **AI (LLMs)**.',
        'Built and maintained corporate websites with **HTML, Sass, JavaScript and PHP**, focused on **accessibility (WCAG)** and reusable components, reducing delivery times by **20%**.',
        'Refactored styles with **Sass** and **BEM** methodology, easing maintenance and reducing layout times by **15%**.',
      ],
    },
    technologies: ['Sass', 'JavaScript', 'Wordpress', 'Figma', 'Copilot', 'Claude', 'Php', 'MySql'],
  },
  {
    role: { es: 'Frontend developer', en: 'Frontend developer' },
    company: { es: 'Freelance', en: 'Freelance' },
    location: { es: 'Online', en: 'Remote' },
    period: { es: '2023 - 2025', en: '2023 - 2025' },
    summary: {
      es: 'Desarrollo de proyectos web a medida para clientes independientes, cubriendo de forma integral el ciclo completo del producto: **diseño UI/UX**, implementación **frontend** y complemento **backend** con diseño de **bases de datos** y creación de **APIs** robustas.',
      en: 'Custom web projects for independent clients, covering the full product cycle end to end: **UI/UX design**, **frontend** implementation, and **backend** support with **database** design and robust **APIs**.',
    },
    achievements: {
      es: [
        'Desarrollé el frontend de más de **5 e-commerce** y sitios corporativos de servicios y retail, encargándome de la estructura semántica y la lógica visual con **React, Vite y WordPress**, asegurando la correcta integración de los componentes de interfaz.',
        'Diseñé sistemas de interfaz complejos en **Figma** y los trasladé a código mediante maquetación avanzada con **Sass o Tailwind CSS**, aplicando un enfoque **mobile-first** (Flexbox/Grid) y garantizando la fidelidad al diseño.',
      ],
      en: [
        'Developed the frontend of more than **5 e-commerce** and corporate sites in services and retail, owning the semantic structure and visual logic with **React, Vite and WordPress**, and ensuring correct integration of the interface components.',
        'Designed complex interface systems in **Figma** and translated them into code through advanced layout with **Sass or Tailwind CSS**, applying a **mobile-first** approach (Flexbox/Grid) and ensuring design fidelity.',
      ],
    },
    technologies: ['React', 'JavaScript', 'TypeScript', 'Vite', 'Figma', 'Sass', 'Tailwind', 'MySql', 'Nodejs', 'Express', 'Copilot', 'ChatGPT'],
  },
  {
    role: { es: 'UI developer', en: 'UI developer' },
    company: { es: 'Corus Consulting', en: 'Corus Consulting' },
    location: { es: 'Madrid', en: 'Madrid' },
    period: { es: '2017 - 2023', en: '2017 - 2023' },
    summary: {
      es: 'Especialista en desarrollo de interfaces de usuario para grandes cuentas (**salud, banca, seguros y media**), enfocada en la optimización del rendimiento web (**WPO**), la resolución de incidentes críticos de seguridad y la estructuración de flujos de trabajo escalables bajo metodologías ágiles.',
      en: 'Specialist in user interface development for major accounts (**health, banking, insurance, and media**), focused on web performance optimization (**WPO**), resolution of critical security incidents, and structuring scalable workflows under agile methodologies.',
    },
    achievements: {
      es: [
        'Implementé estrategias avanzadas de **WPO** (caché, WebP, lazy loading) en grandes ecosistemas **WordPress (PHP/JS)**, elevando el PageSpeed de **60 a 90** y acelerando la carga un **30%**.',
        'Desarrollé interfaces responsive y **pixel-perfect** accesibles (**WCAG**), asegurando los estándares corporativos y el uso de **sistemas de diseño**.',
        'Sistematicé el flujo de trabajo con estilos reutilizables en **Sass** bajo **Scrum/Kanban**, reduciendo los tiempos de entrega un **20%**.',
      ],
      en: [
        'Implemented advanced **WPO** strategies (caching, WebP, lazy loading) across large **WordPress (PHP/JS)** ecosystems, raising PageSpeed from **60 to 90** and speeding up load times by **30%**.',
        'Built responsive, **pixel-perfect**, accessible (**WCAG**) interfaces, upholding corporate standards and **design systems**.',
        'Systematized the workflow with reusable **Sass** styles under **Scrum/Kanban**, reducing delivery times by **20%**.',
      ],
    },
    technologies: ['Wordpress', 'Php', 'Sass', 'JQuery', 'Scrum', 'Kanban'],
  },
]

const education = [
  {
    es: {
      title: 'Técnico superior en Desarrollo de Aplicaciones Web (DAW)',
      institution: 'Ilerna (Online)',
      period: '2023 - 2025',
    },
    en: {
      title: 'Advanced vocational diploma in web Application Development',
      institution: 'Ilerna (Online)',
      period: '2023 - 2025',
    },
  },
  {
    es: {
      title: 'Confección y publicación de páginas web',
      institution: 'Centro San Luis (Bilbao)',
      period: '2014 - 2015',
    },
    en: {
      title: 'Web page design and publishing',
      institution: 'Centro San Luis (Bilbao)',
      period: '2014 - 2015',
    },
  },
  {
    es: {
      title: 'Técnico superior de artes plásticas y diseño en gráfica publicitaria',
      institution: 'Instituto Ibarrekolanda (Bilbao)',
      period: '2009 - 2013',
    },
    en: {
      title: 'Advanced vocational diploma in plastic arts and graphic design',
      institution: 'Instituto Ibarrekolanda (Bilbao)',
      period: '2009 - 2013',
    },
  },
]

const certifications = {
  es: [
    { title: 'Bootcamp TS + React + Vitest (TDD)', institution: 'Lemoncode', hours: '114h' },
    { title: 'Desarrollo FullStack (Node.js, Angular, TypeScript, APIs REST)', institution: 'Samsung', hours: '350h' },
    { title: 'Desarrollo Oracle SQL-PL/SQL', institution: 'Cas-training', hours: '135h' },
    { title: 'Desarrollo con IA', institution: 'Big School', hours: '6h' },
  ],
  en: [
    { title: 'Bootcamp TS + React + Vitest (TDD)', institution: 'Lemoncode', hours: '114h' },
    { title: 'FullStack development (Node.js, Angular, TypeScript, REST APIs)', institution: 'Samsung', hours: '350h' },
    { title: 'Oracle SQL-PL/SQL Development', institution: 'Cas-training', hours: '135h' },
    { title: 'AI-assisted development', institution: 'Big School', hours: '6h' },
  ],
}

export default function Experience() {
  const { t, language } = useLanguage()
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience')

  const { refs, visibleItems } = useMultiInView<HTMLDivElement>(experiences.length, { threshold: 0.15 })

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles['experience__container']}>
        <div className={styles['experience__header']}>
          <span className={styles['experience__section-tag']}>{t('experience.tag')}</span>
          <h2 className={styles['experience__title']}>{t('experience.title')}</h2>
          <p className={styles['experience__subtitle']}>{t('experience.subtitle')}</p>
          <a href={`/api/cv?lang=${language}`} data-umami-event="cv-download" data-umami-event-location="experience" target="_blank" rel="noopener noreferrer" className={styles['experience__cv-btn']}>
            <Download size={16} />
            {t('experience.downloadCV')}
          </a>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="Experience tabs">
          <button
            id="tab-experience"
            role="tab"
            aria-controls="panel-experience"
            aria-selected={activeTab === 'experience'}
            className={`${styles.tabs__btn} ${activeTab === 'experience' ? styles['tabs__btn--active'] : ''}`}
            onClick={() => setActiveTab('experience')}
            data-umami-event="experience-tab"
          >
            {t('experience.experienceTab')}
          </button>
          <button
            id="tab-education"
            role="tab"
            aria-controls="panel-education"
            aria-selected={activeTab === 'education'}
            className={`${styles.tabs__btn} ${activeTab === 'education' ? styles['tabs__btn--active'] : ''}`}
            onClick={() => setActiveTab('education')}
            data-umami-event="education-tab"
          >
            {t('experience.educationTab')}
          </button>
        </div>

        {activeTab === 'experience' && (
          <div id="panel-experience" className={styles['experience__timeline']} role="tabpanel" aria-labelledby="tab-experience">
            {experiences.map((exp, index) => {
              const lang = language as Lang
              const isVisible = visibleItems.has(index)

              return (
                <div
                  key={index}
                  ref={refs[index]}
                  className={`${styles['experience__timeline-item']} ${isVisible ? styles['experience__timeline-item--visible'] : ''}`}
                  style={{ '--item-delay': `${index * 0.15}s` } as React.CSSProperties}
                >
                  <div className={styles['experience__timeline-marker']}>
                    <div className={`${styles['experience__dot']} ${isVisible ? styles['experience__dot--pulse'] : ''}`} />
                    {index !== experiences.length - 1 && (
                      <div className={`${styles['experience__line']} ${isVisible ? styles['experience__line--grow'] : ''}`}
                        style={{ '--line-delay': `${index * 0.15 + 0.3}s` } as React.CSSProperties}
                      />
                    )}
                  </div>
                  <div className={styles['experience__content']}>
                    <div className={styles['experience__period']}>
                      {exp.period[lang]}{exp.location[lang] ? ` | ${exp.location[lang]}` : ''}
                    </div>
                    <h3 className={styles['experience__role']}>{exp.role[lang]}</h3>
                    <h4 className={styles['experience__company']}>{exp.company[lang]}</h4>
                    <p className={styles['experience__summary']}>{parseBold(exp.summary[lang])}</p>
                    <ul className={styles['experience__achievements']}>
                      {exp.achievements[lang].map((a, i) => (
                        <li key={i} className={styles['experience__achievement']}>{parseBold(a)}</li>
                      ))}
                    </ul>
                    <div className={styles['experience__technologies']}>
                      {exp.technologies.map((tech) => (
                        <span key={tech} className={styles['experience__tech']}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'education' && (
          <div id="panel-education" className={styles['education']} role="tabpanel" aria-labelledby="tab-education">
            {education.map((edu, i) => (
              <div key={i} className={styles['education__card']}>
                <h3 className={styles['education__title']}>{edu[language as Lang].title}</h3>
                <p className={styles['education__meta']}>
                  {edu[language as Lang].institution} &middot; {edu[language as Lang].period}
                </p>
              </div>
            ))}

            <h3 className={styles['education__subtitle']}>{t('experience.certifications')}</h3>
            <div className={styles['education__grid']}>
              {certifications[language as Lang].map((cert, i) => (
                <div key={i} className={styles['education__cert']}
                  style={{ '--cert-delay': `${i * 0.1}s` } as React.CSSProperties}
                >
                  <div className={styles['education__cert-info']}>
                    <h4 className={styles['education__cert-title']}>{cert.title}</h4>
                    <p className={styles['education__cert-meta']}>{cert.institution}</p>
                  </div>
                  <span className={styles['education__cert-hours']}>{cert.hours}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
