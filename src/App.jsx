import React, { useState, useEffect } from 'react';
import { FaReact, FaGithub, FaRocket, FaCheck, FaCode, FaServer, FaCloud, FaGlobe, FaBolt, FaLock, FaExternalLinkAlt } from 'react-icons/fa';
import './App.css';
function App() {
  const [deployCount, setDeployCount] = useState(0);
  const [isOnline, setIsOnline] = useState(true);
  const [time, setTime] = useState(new Date());

  // Actualizar reloj y simular estado
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    const statusInterval = setInterval(() => {
      setIsOnline(Math.random() > 0.1);
    }, 5000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(statusInterval);
    };
  }, []);

  const features = [
    { icon: <FaCode />, title: "Componentes React", desc: "Reutilizables y mantenibles" },
    { icon: <FaServer />, title: "Despliegue Automático", desc: "CI/CD integrado con Vercel" },
    { icon: <FaBolt />, title: "Rendimiento Óptimo", desc: "Carga rápida con Vercel Edge" },
    { icon: <FaLock />, title: "SSL Gratuito", desc: "Certificados automáticos" },
    { icon: <FaCloud />, title: "Escalable", desc: "Crece con tu proyecto" },
    { icon: <FaGlobe />, title: "Global CDN", desc: "Rápido en todo el mundo" }
  ];

  const steps = [
    { title: "Crear proyecto React", command: "npm create vite@latest" },
    { title: "Desarrollar aplicación", command: "npm run dev" },
    { title: "Subir a GitHub", command: "git push origin main" },
    { title: "Desplegar en Vercel", command: "¡Solo un clic!" }
  ];

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <FaReact className="react-icon" />
            <div className="logo-text">
              <h1>React + Vercel</h1>
              <p className="tagline">Despliegue profesional en minutos</p>
            </div>
          </div>
          
          <div className="header-info">
            <div className="time-display">
              <span className="time">{formatTime(time)}</span>
              <span className={`status ${isOnline ? 'online' : 'offline'}`}>
                {isOnline ? '● EN LÍNEA' : '○ OFFLINE'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Transforma tu código React en una aplicación web global</h2>
            <p className="hero-description">
              Con Vercel, despliega tu aplicación React con un solo comando. 
              Obtén velocidad, seguridad y escalabilidad automáticamente.
            </p>
            
            <div className="stats">
              <div className="stat">
                <span className="stat-number">{deployCount}</span>
                <span className="stat-label">Deploys simulados</span>
              </div>
              <div className="stat">
                <span className="stat-number">{isOnline ? '100%' : '0%'}</span>
                <span className="stat-label">Disponibilidad</span>
              </div>
              <div className="stat">
                <span className="stat-number">&lt;1min</span>
                <span className="stat-label">Tiempo de deploy</span>
              </div>
            </div>

            <div className="hero-actions">
              <button 
                className="btn btn-primary deploy-btn"
                onClick={() => setDeployCount(deployCount + 1)}
              >
                <FaRocket /> Simular Nuevo Deploy
              </button>
              <a 
                href="https://vercel.com/new" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                
              </a>
            </div>
          </div>
          
          <div className="hero-demo">
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="terminal-title">terminal</span>
              </div>
              <div className="terminal-content">
                <code>$ npm create vite@latest mi-app</code>
                <code>$ cd mi-app</code>
                <code>$ npm install</code>
                <code className="command-highlight">$ npm run dev</code>
                <code className="success">✓ Servidor iniciado en localhost:5173</code>
                <code className="command-highlight">$ vercel --prod</code>
                <code className="success">✓ Desplegado: https://mi-app.vercel.app</code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Ventajas de React + Vercel</h2>
          <p className="section-subtitle">Todo lo que necesitas para llevar tu aplicación a producción</p>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="steps-section">
        <div className="container">
          <h2 className="section-title">Tu camino a producción en 4 pasos</h2>
          
          <div className="steps-container">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{index + 1}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <div className="step-command">
                    <code>{step.command}</code>
                  </div>
                  <p>
                    {index === 0 && "Inicia tu proyecto con la plantilla oficial"}
                    {index === 1 && "Desarrolla localmente con hot reload"}
                    {index === 2 && "Versiona tu código en la nube"}
                    {index === 3 && "Conecta GitHub y despliega automáticamente"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>¿Listo para desplegar tu aplicación?</h2>
            <p>Sube tu código a GitHub y Vercel hará el resto. Totalmente gratis para proyectos personales.</p>
            
            <div className="cta-buttons">
              <a 
                href="https://vercel.com/new" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-cta"
              >
               
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <FaGithub /> Crear repositorio en GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                
              </div>
              <p>Despliegue profesional de aplicaciones React</p>
            </div>
            
            <div className="footer-links">
              <a href="https://react.dev" target="_blank" rel="noopener noreferrer">Documentación de React</a>
              <a href="https://vercel.com/docs" target="_blank" rel="noopener noreferrer">Documentación de Vercel</a>
              <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">Guía de Vite</a>
            </div>
            
            <div className="footer-info">
              <p>Esta es una aplicación de demostración para despliegue en Vercel</p>
              <p className="footer-tech">
                <span>Tech Stack: React 18 • Vite • Vercel</span>
              </p>
              <p className="footer-copyright">
                © {new Date().getFullYear()} - Proyecto educativo. El servidor local está corriendo en puerto 5173.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;