import React, { useState, useEffect } from 'react';

import proyecto1 from './images/proyecto1.png';
import proyecto2 from './images/proyecto2.png';
import proyecto3 from './images/proyecto3.png';
import proyecto4 from './images/proyecto4.png';
import proyecto5 from './images/proyecto5.png';
import proyecto6 from './images/proyecto6.png';

import proyecto1_1 from './images/proyecto1.1.png';
import proyecto1_2 from './images/proyecto1.2.png';
import proyecto1_3 from './images/proyecto1.3.png';
import proyecto1_4 from './images/proyecto1.4.png';
import proyecto2_1 from './images/proyecto2.1.png';
import proyecto2_2 from './images/proyecto2.2.png';
import proyecto2_3 from './images/proyecto2.3.png';
import proyecto2_4 from './images/proyecto2.4.png';
import proyecto3_1 from './images/proyecto3.1.png';
import proyecto3_2 from './images/proyecto3.2.png';
import proyecto3_3 from './images/proyecto3.3.png';
import proyecto4_1 from './images/proyecto4.1.png';
import proyecto4_2 from './images/proyecto4.2.png';
import proyecto5_1 from './images/proyecto5.1.png';
import proyecto5_2 from './images/proyecto5.2.png';
import proyecto6_2 from './images/proyecto6.2.png';
import proyecto6_3 from './images/proyecto6.3.png';
import proyecto6_4 from './images/proyecto6.4.gif';
import proyecto6_5 from './images/proyecto6.5.png';
import proyecto6_6 from './images/proyecto6.6.png';
import proyecto7 from './images/proyecto7.png';
import proyecto7_1 from './images/proyecto7.1.png';
import proyecto7_2 from './images/proyecto7.2.png';
import proyecto7_3 from './images/proyecto7.3.png';
import perfil from './images/Perfil.png';


function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [hoveredProjectLink, setHoveredProjectLink] = useState(null);
  const [hoveredExternalLink, setHoveredExternalLink] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const styles = {
    app: {
      minHeight: '100vh',
      backgroundColor: '#e8e8e8',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    },
    header: {
       display: 'flex',
       justifyContent: 'space-between',
       alignItems: 'center',
       padding: '15px 0px 10px',
       backgroundColor: '#e8e8e8',
       borderBottom: '1px solid #000',
       boxShadow: 'none', 
       marginLeft: isMobile ? '20px' : '40px',   
       marginRight: isMobile ? '20px' : '40px',  
    },
    logo: {
      fontSize: isMobile ? '24px' : '30px',
      color: '#000',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontWeight: 300,
    },
    nav: {
      display: 'flex',
      gap: isMobile ? '15px' : '40px',
    },
    navButton: {
      background: 'none',
      border: 'none',
      fontSize: isMobile ? '16px' : '20px',
      color: '#999',
      cursor: 'pointer',
      fontWeight: 400,
      padding: 0,
    },
    navButtonActive: {
      background: 'none',
      border: 'none',
      fontSize: isMobile ? '16px' : '25px',
      color: '#000',
      cursor: 'pointer',
      fontWeight: 400,
      padding: 0,
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      alignItems: (currentSection === 'contact' || currentSection === 'about') ? 'flex-end' : (selectedProject ? 'flex-start' : 'center'),
      justifyContent: (currentSection === 'contact' || currentSection === 'about') ? 'flex-start' : 'center',
      padding: isMobile ? '0px' : '0px',
      paddingTop: (currentSection === 'projects' && selectedProject) ? '0px' : '0px',
    },
    heroSection: {
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    },
    heroTitle: {
      fontSize: isMobile ? '24px' : '48px',
      fontWeight: 300,
      letterSpacing: isMobile ? '4px' : '8px',
      marginBottom: '20px',
      color: '#000',
    },
    heroSubtitle: {
      fontSize: isMobile ? '14px' : '20px',
      fontWeight: 300,
      letterSpacing: isMobile ? '1px' : '2px',
      color: '#666',
    },
    projectsSection: {
      width: '100%',
      maxWidth: '1400px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    projectsGrid: {
      display: 'flex',
      flexDirection: 'column',
      gap: isMobile ? '40px' : '60px',
      width: '100%',
      padding: isMobile ? '0 20px' : '0 40px',
    },
    projectRow: {
      display: 'flex',
      alignItems: 'center',
      gap: isMobile ? '15px' : '100px',
    },
    categoryLabel: {
      fontSize: isMobile ? '14px' : '16px',
      color: '#999',
      width: isMobile ? '40px' : '100px',
      fontWeight: 300,
      textAlign: 'center',
      flexShrink: 0,
    },
    projectsRowContainer: {
      display: 'flex',
      gap: isMobile ? '15px' : '20px',
      justifyContent: 'flex-start',
      flex: 1,
    },
    projectCard: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    projectImage: {
      width: '100%',
      maxWidth: '200px',
      aspectRatio: '1',
      objectFit: 'cover',
      cursor: 'pointer',
    },
    projectLink: {
      fontSize: isMobile ? '11px' : '12px',
      color: '#000',
      textDecoration: isMobile ? 'underline' : 'none',
      textAlign: 'left',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      padding: 0,
      fontFamily: 'inherit',
    },
    projectDetailSection: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      padding: isMobile ? '10px 20px' : '10px 40px',
      gap: '5px',
      marginTop: 'auto',
      paddingBottom: isMobile ? '20px' : '80px',
    },
    projectDetailTitle: {
      fontSize: isMobile ? '24px' : '32px',
      fontWeight: 300,
      color: '#000',
      margin: 0,
      marginBottom: '2px',
    },
    projectDetailDescription: {
      fontSize: isMobile ? '14px' : '16px',
      fontWeight: 300,
      color: '#666',
      lineHeight: '1.25',
      maxWidth: '800px',
      marginBottom: '60px',
      whiteSpace: 'pre-line'
      
    },
    projectDetailImages: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: '20px',
      width: '100%',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
    },
    projectDetailImage: {
      width: isMobile ? '100%' : 'auto',
      height: isMobile ? 'auto' : '500px',
      objectFit: 'cover',
    },
    projectImageCaption: {
      fontSize: isMobile ? '14px' : '16px',
      fontWeight: 300,
      color: '#666',
      lineHeight: '1.6',
      margin: 0,
      marginTop: '5px',
      textAlign: 'right',
      whiteSpace: 'pre-line'
    },
    projectExternalLink: {
      fontSize: isMobile ? '14px' : '16px',
      color: '#000',
      textDecoration: isMobile ? 'underline' : 'none',
      display: 'inline',
    },
    perfilImage: {
      width: isMobile ? '370px' : '720px',
      height: 'auto',
      objectFit: 'cover',
      marginBottom: '20px',
    },
    aboutSection: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      width: '100%',
      paddingLeft: isMobile ? '20px' : '40px',
      paddingBottom: '20px',
      marginTop: 'auto',
    },
    aboutText: {
      fontSize: isMobile ? '16px' : '18px',
      color: '#000',
      lineHeight: '1.3',
      margin: 0,
      wordBreak: 'break-word',
    },
    contactSection: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      width: '100%',
      paddingLeft: isMobile ? '20px' : '40px',
      paddingBottom: '20px',
      marginTop: 'auto',
    },
    contactInfo: {
      display: 'flex',
      flexDirection: 'column',
    },
    contactText: {
      fontSize: isMobile ? '16px' : '18px',
      color: '#000',
      lineHeight: '1.3',
      margin: 0,
      wordBreak: 'break-word',
    },
    footer: {
        padding: isMobile ? '20px' : '30px', 
        borderTop: '1px solid #000',
        boxShadow: 'none',
        marginLeft: isMobile ? '20px' : '40px',   
        marginRight: isMobile ? '20px' : '40px',  
    },
  };

  const projects = [
    { 
      id: 1, 
      image: proyecto1, 
      name: 'Paper Toy',
      category: 'crafts',
      description: 'Iron Pirate - Franky Shogun Action Figure Paper Toy\nPlantillas por juneのペーパークラフト \nImpresión → Corte → Armado',
      detailImages: [proyecto1_3, proyecto1_1, proyecto1],
      imageCaption: 'Modelos I: Vector - Primer Semestre.'
    },
    { 
      id: 2, 
      image: proyecto2_4, 
      name: 'Móvil',
      category: 'crafts',
      description: 'Móvil de las Regiones de Chile \nConceptualización → Prototipado → Fabricación',
      detailImages: [proyecto2, proyecto2_1, proyecto2_2,proyecto2_3],
      imageCaption: 'Metodología Proyectual - Segundo Semestre'
    },
    { 
      id: 3, 
      image: proyecto3, 
      name: 'Óleo Digital',
      category: 'crafts',
      description: 'Ejercicio experimental en Photoshop \nReferencia: Joan Miró, El Jardín \nReferencia → Exploración de pinceles → Resultado Digital → Impresión sobre tela',
      detailImages: [proyecto3_1, proyecto3_2, proyecto3, proyecto3_3],
      imageCaption: 'Modelos II: Pixeles -  Segundo Semestre.'
    },
    { 
      id: 4, 
      image: proyecto4, 
      name: 'Autoretrato',
      category: 'crafts',
      description: 'Ilustración Personal\nFruto de un viaje al interior',
      detailImages: [proyecto4_1, proyecto4_2],
      imageCaption: 'Ilustración Digital - Cuarto Semestre.'
    },
    { 
      id: 5, 
      image: proyecto5, 
      name: 'Minimal Whiteboard',
      category: 'code',
      description: 'Pizarra interactiva \nCarácter Análogo \nEntorno: p5',
      detailImages: [proyecto5, proyecto5_1, proyecto5_2],
      externalLink: 'https://editor.p5js.org/daniel.moraga/full/61rzUotvp',
      imageCaption: 'Laboratorio II: Aplicaciones Interactivas - Quinto Semestre.'
    },
    { 
      id: 6, 
      image: proyecto6, 
      name: 'Prickled',
      category: 'code',
      description: 'Viedojuego 2D Side-Scroller sobre un globito rojo con mucha ansiedad \nDesert Parallax Assets by PixelOverload\nBoceto → Ilustración → Programación \nEntorno: p5 ',
      detailImages: [
        { src: proyecto6_3, height: '500px' },
        { 
          type: 'stacked',
          images: [
            { src: proyecto6_4, height: '135px', objectFit: 'contain' }, 
            { src: proyecto6_5, height: '126px', objectFit: 'contain' }   
          ]
        },
        { src: proyecto6_6, height: '500px' },
        { src: proyecto6_2, height: '500px' },
      ],
      externalLink: 'https://editor.p5js.org/daniel.moraga/full/sU4N6Ufoi',
      imageCaption: 'Laboratorio II: Aplicaciones Interactivas - Quinto Semestre.'
    },
    { 
      id: 7, 
      image: proyecto7, 
      name: 'Chuquicamata',
      category: '3D',
      description: 'Mina ubicada en Chuquicamata \nExpansión de áreas de servicios\nEntorno: Unreal Engine 5',
      detailImages: [proyecto7, proyecto7_1, proyecto7_2, proyecto7_3],
      imageCaption: 'Curso Unreal Engine Generalista, CRTIC - Abril 2025.'
    }
  ];

  const projectRows = [
    { category: 'crafts', projects: projects.slice(0, 4) },
    { category: 'code', projects: projects.slice(4, 6) },
    { category: '3D', projects: projects.slice(6, 7) }
  ];

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const renderHome = () => (
    <div style={styles.heroSection}>
      <h1 style={styles.heroTitle}>daniel moraga betsalel</h1>
      <p style={styles.heroSubtitle}>crafts - code - 3D</p>
    </div>
  );

  const renderProjects = () => {
    if (selectedProject) {
      return (
        <div style={styles.projectDetailSection}>
          <h2 style={styles.projectDetailTitle}>{selectedProject.name}</h2>
          <p style={styles.projectDetailDescription}>
            {selectedProject.description}
            {selectedProject.externalLink && (
              <>
                {'\n'}
                <a 
                  href={selectedProject.externalLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{
                    ...styles.projectExternalLink,
                    textDecoration: (isMobile || hoveredExternalLink) ? 'underline' : 'none'
                  }}
                  onMouseEnter={() => !isMobile && setHoveredExternalLink(true)}
                  onMouseLeave={() => !isMobile && setHoveredExternalLink(false)}
                >
                  Link
                </a>
              </>
            )}
          </p>
          <div style={styles.projectDetailImages}>
            {selectedProject.detailImages.map((img, index) => {
              if (typeof img === 'object' && img.type === 'stacked') {
                return (
                  <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '80px' }}>
                    {img.images.map((stackedImg, stackIndex) => (
                      <img 
                        key={stackIndex}
                        src={stackedImg.src} 
                        alt={`${selectedProject.name} detalle ${index + 1}-${stackIndex + 1}`} 
                        style={{
                          ...styles.projectDetailImage,
                          height: isMobile ? 'auto' : stackedImg.height,
                          objectFit: stackedImg.objectFit || 'contain'
                        }} 
                      />
                    ))}
                  </div>
                );
              }
              
              const imgSrc = typeof img === 'string' ? img : img.src;
              const imgHeight = typeof img === 'object' && img.height ? img.height : styles.projectDetailImage.height;
              
              return (
                <div key={index}>
                  <img 
                    src={imgSrc} 
                    alt={`${selectedProject.name} detalle ${index + 1}`} 
                    style={{
                      ...styles.projectDetailImage,
                      height: isMobile ? 'auto' : imgHeight
                    }} 
                  />
                  {index === selectedProject.detailImages.length - 1 && selectedProject.imageCaption && (
                    <p style={styles.projectImageCaption}>{selectedProject.imageCaption}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div style={styles.projectsSection}>
        <div style={styles.projectsGrid}>
          {projectRows.map((row, rowIndex) => (
            <div key={rowIndex} style={styles.projectRow}>
              <div style={styles.categoryLabel}>{row.category}</div>
              <div style={{
                ...styles.projectsRowContainer,
                display: isMobile ? 'grid' : 'flex',
                gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : undefined,
              }}>
                {row.projects.map(project => (
                  <div key={project.id} style={styles.projectCard}>
                    <img 
                      src={project.image} 
                      alt={`Proyecto ${project.id}`} 
                      style={styles.projectImage}
                      onClick={() => handleProjectClick(project)}
                    />
                    <button 
                      onClick={() => handleProjectClick(project)} 
                      style={{
                        ...styles.projectLink,
                        textDecoration: (isMobile || hoveredProjectLink === project.id) ? 'underline' : 'none'
                      }}
                      onMouseEnter={() => !isMobile && setHoveredProjectLink(project.id)}
                      onMouseLeave={() => !isMobile && setHoveredProjectLink(null)}
                    >
                      {project.name}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );  
  };

  const renderAbout = () => (
    <div style={styles.aboutSection}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
        <img 
          src={perfil} 
          alt="Perfil Daniel Moraga" 
          style={styles.perfilImage}
        />
        <p style={styles.aboutText}>
          Estudiante de tercer año de Diseño Gráfico {isMobile && <br />}
          Especialidad Multimedia en Universidad Uniacc.
        </p>
      </div>
    </div>
  );

  const renderContact = () => (
    <div style={styles.contactSection}>
      <div style={styles.contactInfo}>
        <p style={styles.contactText}>Correo personal: moraga.betsalel@gmail.com</p>
        <p style={styles.contactText}>Correo institucional: daniel.moraga@uniacc.edu</p>
      </div>
    </div>
  );

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <button 
          style={styles.logo}
          onClick={() => {
            setCurrentSection('home');
            setSelectedProject(null);
          }}
        >
          dmb
        </button>
        <nav style={styles.nav}>
          <button 
            style={currentSection === 'projects' ? styles.navButtonActive : styles.navButton}
            onClick={() => {
              setCurrentSection('projects');
              setSelectedProject(null);
            }}
          >
            Proyectos
          </button>
          <button 
            style={currentSection === 'about' ? styles.navButtonActive : styles.navButton}
            onClick={() => {
              setCurrentSection('about');
              setSelectedProject(null);
            }}
          >
            Sobre mí
          </button>
          <button 
            style={currentSection === 'contact' ? styles.navButtonActive : styles.navButton}
            onClick={() => {
              setCurrentSection('contact');
              setSelectedProject(null);
            }}
          >
            Contacto
          </button>
        </nav>
      </header>

      <main style={styles.mainContent}>
        {currentSection === 'home' && renderHome()}
        {currentSection === 'projects' && renderProjects()}
        {currentSection === 'about' && renderAbout()}
        {currentSection === 'contact' && renderContact()}
      </main>

      <footer style={styles.footer}>
        <div></div>
      </footer>
    </div>
  );
}

export default App;