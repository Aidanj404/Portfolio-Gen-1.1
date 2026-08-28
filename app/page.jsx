'use client';

import { useState, useEffect, useRef } from 'react';

export default function HomePage() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const canvasRef = useRef(null);
  const navRef = useRef(null);
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const typedCmdRef = useRef(null);
  const termOutRef = useRef(null);
  const contactFormRef = useRef(null);
  const submitBtnRef = useRef(null);
  const btnTextRef = useRef(null);
  const formNoteRef = useRef(null);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const payload = {
        ...formState,
        website: formState.website || '',
      };

      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setStatus('✓ Message sent! Thanks for reaching out.');
        setFormState({ name: '', email: '', subject: '', message: '', website: '' });
      } else {
        setStatus(`⚠ ${data.error || 'Error sending message. Please try again.'}`);
      }
    } catch (err) {
      setStatus(`⚠ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // NAV: scroll state + hamburger
    const nav = navRef.current;
    const hamburger = hamburgerRef.current;
    const mobileMenu = mobileMenuRef.current;

    const handleScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });

    // TERMINAL TYPEWRITER
    const commands = [
      { cmd: 'who am i', out: 'aidan → developer & ethical hacker' },
      { cmd: 'ls skills/', out: 'react nodejs python kali ctf ...' },
      { cmd: 'cat status.txt', out: '[OPEN TO WORK] ready for internships & freelance' },
      { cmd: 'ping world', out: 'Reply from world: time=1ms TTL=128' },
    ];

    let cmdIndex = 0;
    const typedCmd = typedCmdRef.current;
    const termOut = termOutRef.current;

    function typeCommand() {
      const { cmd, out } = commands[cmdIndex];
      typedCmd.textContent = '';
      termOut.textContent = '';

      let i = 0;
      const typeInterval = setInterval(() => {
        typedCmd.textContent += cmd[i++];
        if (i >= cmd.length) {
          clearInterval(typeInterval);
          setTimeout(() => {
            termOut.textContent = out;
            setTimeout(() => {
              cmdIndex = (cmdIndex + 1) % commands.length;
              setTimeout(typeCommand, 1200);
            }, 2200);
          }, 300);
        }
      }, 55);
    }

    setTimeout(typeCommand, 800);

    // COUNTER ANIMATION
    function animateCounter(el) {
      const target = parseInt(el.dataset.target, 10);
      const duration = 1200;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      }
      requestAnimationFrame(update);
    }

    // SKILL BARS ANIMATION
    function animateBars(container) {
      container.querySelectorAll('.bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('about-stats')) {
            entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
          }
          if (entry.target.classList.contains('proficiency-bars')) {
            animateBars(entry.target);
          }
        }
      });
    });

    document.querySelectorAll('.about-stats, .proficiency-bars').forEach(el => observer.observe(el));

    // MATRIX CANVAS
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const COLOR = '#00ff41';
    const CHARS = 'ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFZ@#$%&';

    const dpr = window.devicePixelRatio || 1;
    const fontSize = 14;
    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    let cols = Math.floor(W / fontSize);
    let drops = Array.from({ length: cols }, () => Math.random() * -50);

    function resizeCanvas() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(W / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    }

    function draw() {
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, W, H);
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < cols; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const y = drops[i] * fontSize;

        if (Math.random() > 0.95 && drops[i] > 1) {
          ctx.fillStyle = '#ffffff';
        } else {
          ctx.fillStyle = COLOR;
        }

        ctx.fillText(char, i * fontSize, y);

        if (y > H && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    const drawInterval = setInterval(draw, 50);

    // CURSOR GLOW
    if (window.matchMedia('(pointer: fine)').matches) {
      const glow = document.createElement('div');
      glow.style.cssText = `
        position:fixed; width:300px; height:300px;
        border-radius:50%;
        background: radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%);
        pointer-events:none; z-index:0;
        transform:translate(-50%,-50%);
        transition: left 0.4s ease, top 0.4s ease;
      `;
      document.body.appendChild(glow);

      document.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      }, { passive: true });
    }

    // (Removed vanilla DOM manipulation for the year)

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
      clearInterval(drawInterval);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="matrixCanvas" style={{ display: 'block', width: '100%', height: '100%', background: '#000', borderRadius: 0 }}></canvas>

      {/* Noise overlay */}
      <div className="noise"></div>

      {/* Scanline effect */}
      <div className="scanlines"></div>

      {/* ========== NAV ========== */}
      <nav ref={navRef} className="nav" id="nav">
        <div className="nav-inner">
          <a href="#home" className="logo">
            <span className="logo-bracket">[</span>Aidan<span className="logo-dot">.</span>dev<span className="logo-bracket">]</span>
          </a>
          <ul className="nav-links">
            <li><a href="#about">about</a></li>
            <li><a href="#skills">skills</a></li>
            <li><a href="#projects">projects</a></li>
            <li><a href="#contact">contact</a></li>
          </ul>
          <button ref={hamburgerRef} className="hamburger" id="hamburger" aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
        <div ref={mobileMenuRef} className="mobile-menu" id="mobileMenu">
          <a href="#about" className="mobile-link">about</a>
          <a href="#skills" className="mobile-link">skills</a>
          <a href="#projects" className="mobile-link">projects</a>
          <a href="#contact" className="mobile-link">contact</a>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="hero" id="home">
        <div className="hero-bg-grid"></div>
        <div className="hero-content">
          <div className="hero-tag">
            <span className="blink">▮</span>&nbsp; Student
          </div>
          <h1 className="hero-title">
            <span className="line-one">Hi, I'm <em>Aidan</em></span>
            <span className="line-two">I build &amp; break things.</span>
          </h1>
          <p className="hero-sub">
            I build and experiment with web systems to understand performance, behavior, and security.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-ghost">Let's Talk</a>
          </div>
          <div className="hero-terminal">
            <div className="term-bar">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="term-title">terminal — zsh</span>
            </div>
            <div className="term-body">
              <p><span className="prompt">~$</span> <span ref={typedCmdRef} className="cmd" id="typedCmd"></span><span className="cursor">▮</span></p>
              <p ref={termOutRef} className="term-out" id="termOut"></p>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <span>scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section className="about section" id="about">
        <div className="container">
          <div className="section-label">// 01 — about</div>
          <div className="about-grid">
            <div className="about-text">
              <h2 className="section-title">Who I Am</h2>
              <p>I build, break, and understand systems—end to end. <strong>I'm a self-taught developer focused on real skills, not just theory. I've worked on UI-heavy projects, experimented with system-level behavior, and explored security from an attacker's perspective to understand how things actually fail.</strong> I don't wait to be taught. I figure things out, ship projects, and move on to harder problems.</p>
              <p>I'm currently taking on <strong>freelance projects</strong> and looking for internship opportunities where I can contribute, learn, and grow fast.</p>
              <div className="about-stats">
                <div className="stat">
                  <span className="stat-num" data-target="1">0</span><span></span>
                  <span className="stat-label">Projects Built</span>
                </div>
                <div className="stat">
                  <span className="stat-num" data-target="1">0</span><span></span>
                  <span className="stat-label">Years Coding</span>
                </div>
              </div>
            </div>
            <div className="about-card">
              <div className="card-header">
                <span className="prompt">$</span> who am i
              </div>
              <div className="card-body">
                <div className="info-line"><span className="key">name</span><span className="sep">:</span><span className="val">Aidan</span></div>
                <div className="info-line"><span className="key">role</span><span className="sep">:</span><span className="val">Developer / Security Student</span></div>
                <div className="info-line"><span className="key">focus</span><span className="sep">:</span><span className="val">Web Dev + Ethical Hacking</span></div>
                <div className="info-line"><span className="key">status</span><span className="sep">:</span><span className="val green-text">Learning</span></div>
                <div className="info-line"><span className="key">interests</span><span className="sep">:</span><span className="val">Cybersecurity, UI Design, Web Development</span></div>
                <div className="info-line"><span className="key">learning</span><span className="sep">:</span><span className="val">Network Security, Python, Web Dev</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SKILLS ========== */}
      <section className="skills section" id="skills">
        <div className="container">
          <div className="section-label">// 02 — skills</div>
          <h2 className="section-title">What I Work With</h2>
          <div className="skills-grid">
            <div className="skill-group">
              <div className="skill-group-title"><span className="icon">⬡</span> Web Development</div>
              <div className="skill-tags">
                <span className="tag">HTML5</span>
                <span className="tag">CSS3</span>
                <span className="tag">JavaScript</span>
                <span className="tag">React</span>
                <span className="tag">Node.js</span>
                <span className="tag">Python</span>
              </div>
            </div>
            <div className="skill-group">
              <div className="skill-group-title"><span className="icon">👨🏻‍💻</span>Hacking</div>
              <div className="skill-tags">
                <span className="tag">Kali Linux</span>
                <span className="tag">Nmap</span>
                <span className="tag">Burp Suite</span>
                <span className="tag">wifilte</span>
                <span className="tag">OWASP Top 10</span>
                <span className="tag">Wireshark</span>
              </div>
            </div>
          </div>
          <div className="proficiency-bars">
            <h3 className="bars-title">Proficiency</h3>
            <div className="bar-item">
              <div className="bar-label"><span>Web Development</span><span>5%</span></div>
              <div className="bar-track"><div className="bar-fill" data-w="5"></div></div>
            </div>
            <div className="bar-item">
              <div className="bar-label"><span>Ethical Hacking / Security</span><span>3%</span></div>
              <div className="bar-track"><div className="bar-fill" data-w="3"></div></div>
            </div>
            <div className="bar-item">
              <div className="bar-label"><span>UI/UX Design</span><span>1%</span></div>
              <div className="bar-track"><div className="bar-fill" data-w="1"></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PROJECTS ========== */}
      <section className="projects section" id="projects">
        <div className="container">
          <div className="section-label">// 03 — projects</div>
          <h2 className="section-title">Things I've Built</h2>
          <div className="projects-grid">
            <article className="project-card featured">
              <div className="project-meta">
                <span className="project-type">Featured</span>
                <span className="project-year">2026</span>
              </div>
              <h3 className="project-name">Portfolio Website</h3>
              <p className="project-desc">
                Built a fully responsive portfolio with smooth animations,
                optimized performance, and clean component-based structure.
                Deployed using Vercel with fast load times and mobile-first design.
              </p>
              <div className="project-stack">
                <span>JavaScript</span>
                <span>HTML5</span>
                <span>CSS</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/Aidanj404/Portfolio-Gen-1.1" target="_blank" rel="noopener noreferrer" className="plink">
                  Project Files Github →
                </a>
              </div>
              <div className="project-glyph">🌐</div>
            </article>
            <article className="project-card">
              <div className="project-meta">
                <span className="project-type">Project</span>
                <span className="project-year">2026</span>
              </div>
              <h3 className="project-name">Comming soon</h3>
              <p className="project-desc">
                I'm actively building new projects to deepen my skills and expand my portfolio. Stay tuned for updates as I share more of my work in the coming months.
              </p>
              <div className="project-stack">
                <span>__</span>
                <span>__</span>
              </div>
              <div className="project-links">
                <a href="#" className="plink">__</a>
                <a href="#" className="plink">__</a>
              </div>
              <div className="project-glyph">🚀</div>
            </article>
            <article className="project-card cta-card">
              <div className="more-projects">
                <span className="plus">+</span>
                <p>
                  More real projects coming soon.<br />
                  Track my progress on GitHub.
                </p>
                <a href="https://github.com/Aidanj404" target="_blank" rel="noopener noreferrer" className="plink">
                  View on GitHub →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section className="contact section" id="contact">
        <div className="container">
          <div className="section-label">// 04 — contact</div>
          <div className="contact-grid">
            <div className="contact-left">
              <h2 className="section-title">Let's Build<br />Something.</h2>
              <p>Open for freelance gigs, internships, collabs, and interesting conversations. If you have a project or opportunity, I'd love to hear about it.</p>
              <div className="contact-socials">
                <a href="mailto:Aidanj6581@email.com" className="social-link">
                  <span className="social-icon">✉</span> Aidanj6581@email.com
                </a>
                <a href="https://github.com/dashboard" target="_blank" className="social-link">
                  <span className="social-icon">⌥</span> GitHub
                </a>
              </div>
            </div>
            <form ref={contactFormRef} className="contact-form" id="contactForm" noValidate onSubmit={handleSubmit}>
              <input
                type="text"
                name="website"
                value={formState.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: 'none' }}
                aria-hidden="true"
              />
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your name" autoComplete="name" required value={formState.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="your@email.com" autoComplete="email" required value={formState.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="What's this about?" required value={formState.subject} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" placeholder="Tell me about your project or idea..." required value={formState.message} onChange={handleChange}></textarea>
              </div>
              <button ref={submitBtnRef} type="submit" className="btn btn-primary full-w" id="submitBtn" disabled={loading}>
                <span ref={btnTextRef} id="btnText">{loading ? 'Sending...' : 'Send Message'}</span>
              </button>
              <p ref={formNoteRef} className="form-note" id="formNote" style={{ color: status.includes('✓') ? 'var(--green)' : 'var(--red)' }}>{status}</p>
            </form>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-logo">[aidan.dev]</span>
          <span className="footer-copy">Crafted with curiosity &amp; caffeine © {new Date().getFullYear()}</span>
          <a href="#home" className="back-top">↑ top</a>
        </div>
      </footer>
    </>
  );
}
