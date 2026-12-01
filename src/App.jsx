import { useEffect, useRef, useState } from "react";
import { ur, rolesEn, rolesUr, titleUr } from "./lang";
import * as THREE from "three";
import "./style.css";

// PART 01: PAGE CONTENT - markup for all visible sections.
const pageMarkup = `
  
<!--PART 02: 3D BACKGROUND - canvas and cursor effects-->

  <canvas id="bg3d" aria-hidden="true"></canvas>
  <div className="cursor-glow" id="cursor-glow" aria-hidden="true"></div>
  <div className="progress" id="progress"></div>

<!--PART 03: NAVBAR - logo and top menu links-->

  <header className="header" id="header">
  <nav className="nav">
  <a href="#home" className="logo"><i className="fa-solid fa-prescription-bottle-medical"></i><span>MARYAM ALI</span></a>
  <ul className="nav__menu" id="nav-menu">
  <li><a href="#home" className="nav__link active" data-i18n="navHome">Home</a></li>
  <li><a href="#about" className="nav__link" data-i18n="navAbout">About</a></li>
  <li><a href="#services" className="nav__link" data-i18n="navServices">Services</a></li>
  <li><a href="#experience" className="nav__link" data-i18n="navExp">Experience</a></li>
  <li><a href="#skills" className="nav__link" data-i18n="navSkills">Skills</a></li>
  <li><a href="#projects" className="nav__link" data-i18n="navProj">Projects</a></li>
  <li><a href="#contact" className="nav__link" data-i18n="navContact">Contact</a></li>
  </ul>
  <div className="nav__actions">
  <button className="lang-btn" id="lang-toggle" aria-label="Change language">اردو</button>
  <a href="#contact" className="btn btn--sm btn--primary nav__hire" data-i18n="navHire">Hire Me</a>
  <button className="menu-btn" id="nav-toggle" aria-label="Open menu"><i className="fa-solid fa-bars"></i></button>
  </div>
  </nav>
  </header>
  <main>

  <!-- PART 04: HERO / HOME - introduction and action buttons -->

  <section className="hero" id="home">
  <div className="wrap hero__inner">
  <div className="hero__text reveal">
  <span className="status"><span className="dot"></span>
  <span data-i18n="status">Available for internships &amp; hiring</span></span>
  <h1>
  <span data-i18n="h1a">Hi, I'm</span>
  <span className="grad"> MARYAM ALI</span>
  <span data-i18n="h1c"></span><br />
  <span data-i18n="h1b">Pharm D Student</span>
  </h1>
  <p className="hero__role"><span data-i18n="roleLead">I'm a</span>
  <span id="typed"></span><span className="caret">|</span></p>
  <p className="hero__sub" data-i18n="heroSub">
              I help healthcare teams with safe medication use, clear patient counselling and evidence-based drug information.
              Looking for a hospital, pharma or community pharmacy team to grow with.
            </p>
  <div className="hero__btns">
  <a href="mailto:maryam.akbar386@gmail.com?subject=Hiring%20enquiry" className="btn btn--primary"><i className="fa-solid fa-handshake"></i>
  <span data-i18n="btnHire">Hire Me</span></a>
  <a href="#" className="btn btn--glass" download><i className="fa-solid fa-file-arrow-down"></i>
  <span data-i18n="btnCv">Download CV</span></a>
  </div>
  <div className="socials">
  <a href="https://www.linkedin.com/in/maryamali4" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
  <a href="#" aria-label="ResearchGate"><i className="fa-brands fa-researchgate"></i></a>
  <a href="mailto:maryam.akbar386@gmail.com" aria-label="Email"><i className="fa-solid fa-envelope"></i></a>
  </div>
  </div>

  <!-- Hero photo: apni photo "me.jpg" naam se isi folder mein rakho --> 

  <div className="hero__photo reveal">
  <div className="photo tilt">
  <div className="photo__inner">
  <span>YN</span>
  <img src="https://i.pinimg.com/736x/d5/d9/f4/d5d9f4f958bc52de1659e5af284f9bb7.jpg" alt="Your Name" onError={(e) => e.currentTarget.remove()} />
  </div>
  <div className="photo-chip pc1"><i className="fa-solid fa-pills"></i>
  <span data-i18n="chip1">Clinical Pharmacy</span></div>
  <div className="photo-chip pc2"><i className="fa-solid fa-heart-pulse"></i>
  <span data-i18n="chip2">Patient Care</span></div>
  </div>
  </div>
  </div>
  <a href="#about" className="scroll-hint" aria-label="Scroll down"><span></span></a>
  </section>

  <!-- PART 05: STATS - animated numbers below hero -->

  <div className="wrap stats reveal">
  <div className="glass stat"><h3 data-count="5">0</h3><p data-i18n="st1">Years of Study</p></div>
  <div className="glass stat"><h3 data-count="500" data-plus="true">0</h3><p data-i18n="st2">Patients Counselled</p></div>
  <div className="glass stat"><h3 data-count="5">0</h3><p data-i18n="st3">Clinical Rotations</p></div>
  <div className="glass stat"><h3 data-count="8" data-plus="true">0</h3><p data-i18n="st4">Certifications</p></div>
  </div>

  <!-- PART 06: ABOUT - profile card and about-me text -->

  <section className="section" id="about">
  <div className="wrap about">
  <div className="glass profile tilt reveal">
  <div className="avatar">
  <span>YN</span>
  <img src="https://i.pinimg.com/736x/c8/8b/09/c88b09c59b6f655b73e17e8c015f9bff.jpg" alt="MARYAM ALI" onError={(e) => e.currentTarget.remove()} />
  </div>
  <h3>MARYAM ALI</h3>
  <p className="muted">Pharm D · Years 5 · UNIVERSITY OF LAHORE</p>
  <ul className="info">
  <li><i className="fa-solid fa-location-dot"></i> Lahore, Pakistan</li>
  <li><i className="fa-solid fa-language"></i> English, Urdu, Punjabi</li>
  </ul>
  </div>
  <div className="about__text reveal">
  <span className="eyebrow" data-i18n="abEyebrow">About Me</span>
  <h2 data-i18n="abTitle">Why teams should <span className="grad">hire me</span></h2>
  <p data-i18n="abText">
              I'm a Pharm D student with hands-on training in hospital and community pharmacy. I enjoy turning complex
              drug information into clear advice, and I take medication safety seriously.
            </p>
  <div className="reasons">
  <div className="glass reason tilt"><i className="fa-solid fa-user-nurse"></i><h4 data-i18n="r1t">Patient-first</h4><p data-i18n="r1d">Clear, kind counselling that patients actually follow.</p></div>
  <div className="glass reason tilt"><i className="fa-solid fa-shield-halved"></i><h4 data-i18n="r2t">Safety-minded</h4><p data-i18n="r2d">Careful with interactions, doses and ADR reporting.</p></div>
  <div className="glass reason tilt"><i className="fa-solid fa-book-medical"></i><h4 data-i18n="r3t">Evidence-based</h4><p data-i18n="r3d">Decisions backed by guidelines and research.</p></div>
  <div className="glass reason tilt"><i className="fa-solid fa-bolt"></i><h4 data-i18n="r4t">Fast learner</h4><p data-i18n="r4d">Quick to pick up new systems, tools and workflows.</p></div>
  </div>
  </div>
  </div>
  </section>

  <!-- PART 07: SERVICES - offered pharmacy services -->

  <section className="section" id="services">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="svEyebrow">What I Offer</span>
  <h2 data-i18n="svTitle">How I can help your team</h2>
  </div>
  <div className="grid-3">
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-comment-medical"></i></div><h3 data-i18n="s1t">Patient Counselling</h3><p data-i18n="s1d">Dose, timing, side effects and storage explained in simple language.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-database"></i></div><h3 data-i18n="s2t">Drug Information</h3><p data-i18n="s2d">Quick, referenced answers using Lexicomp, Medscape and PubMed.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-triangle-exclamation"></i></div><h3 data-i18n="s3t">Pharmacovigilance</h3><p data-i18n="s3d">Spotting and reporting adverse drug reactions and medication errors.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-clipboard-check"></i></div><h3 data-i18n="s4t">Medication Reconciliation</h3><p data-i18n="s4d">Checking prescriptions for duplication, interactions and dose issues.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-boxes-stacked"></i></div><h3 data-i18n="s5t">Dispensing &amp; Inventory</h3><p data-i18n="s5d">Accurate dispensing, stock control and expiry tracking.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-chart-line"></i></div><h3 data-i18n="s6t">Research &amp; Data</h3><p data-i18n="s6d">Surveys, data entry and analysis in SPSS and Excel.</p></article>
  </div>
  </div>
  </section>

  <!-- PART 08: EXPERIENCE + EDUCATION - timeline -->
  
  <section className="section" id="experience">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="exEyebrow">Experience &amp; Education</span>
  <h2 data-i18n="exTitle">My journey so far</h2>
  </div>
  <div className="timeline">
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-hospital"></i></span>
  <div className="glass t-card">
  <span className="t-date" data-i18n="e1date">Summer 2025</span>
  <h3 data-i18n="e1t">Hospital Pharmacy Intern</h3>
  <h4>City Hospital</h4>
  <p data-i18n="e1d">Dispensing, prescription screening, inventory control and medication reconciliation.</p>
  </div>
  </div>
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-stethoscope"></i></span>
  <div className="glass t-card">
  <span className="t-date">2025</span>
  <h3 data-i18n="e2t">Clinical Rotation: Medicine Ward</h3>
  <h4>Teaching Hospital</h4>
  <p data-i18n="e2d">Ward rounds, patient chart review and therapy suggestions under supervision.</p>
  </div>
  </div>
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-store"></i></span>
  <div className="glass t-card">
  <span className="t-date">2026</span>
  <h3 data-i18n="e3t">Community Pharmacy Trainee</h3>
  <h4>CLINIX Pharmacy</h4>
  <p data-i18n="e3d">Counselled patients on OTC use, dosage and storage; handled prescriptions.</p>
  </div>
  </div>
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-graduation-cap"></i></span>
  <div className="glass t-card">
  <span className="t-date" data-i18n="e4date">2028 </span>
  <h3 data-i18n="e4t">Doctor of Pharmacy (Pharm D)</h3>
  <h4>UNIVERSITY OF LAHORE · CGPA 4.00 / 4.00</h4>
  <p data-i18n="e4d">Pharmacology, Pharmaceutics, Clinical Pharmacy, Pharmacotherapeutics, Pharmacy Practice and Biostatistics.</p>
  </div>
  </div>
  </div>
  </div>
  </section>

  <!-- PART 09: SKILLS - progress bars and competencies -->

  <section className="section" id="skills">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="skEyebrow">Skills</span>
  <h2 data-i18n="skTitle">Tools &amp; strengths</h2>
  </div>
  <div className="skills">
  <div className="glass skills__bars reveal">
  <div className="bar"><div className="bar__top"><span data-i18n="k1">Clinical Pharmacy</span><span>90%</span></div><div className="bar__track"><div className="bar__fill" data-width="90"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k2">Pharmacology</span><span>88%</span></div><div className="bar__track"><div className="bar__fill" data-width="88"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k3">Patient Counselling</span><span>92%</span></div><div className="bar__track"><div className="bar__fill" data-width="92"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k4">Drug Information</span><span>85%</span></div><div className="bar__track"><div className="bar__fill" data-width="85"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k5">Research &amp; Biostatistics</span><span>78%</span></div><div className="bar__track"><div className="bar__fill" data-width="78"></div></div></div>
  </div>
  <div className="glass skills__tags reveal">
  <h4 data-i18n="skComp">Competencies</h4>
  <div className="tags">
  <span>Medication Reconciliation</span><span>Pharmacovigilance</span><span>Drug Interactions</span>
  <span>Lexicomp</span><span>Medscape</span><span>PubMed</span><span>SPSS</span><span>MS Excel</span>
  <span>EndNote / Zotero</span><span>Public Speaking</span><span>Communication</span><span>Time Management</span>
  </div>
  </div>
  </div>
  </div>
  </section>

  <!-- PART 10: PROJECTS / RESEARCH - projects -->

  <section className="section" id="projects">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="prEyebrow">Projects &amp; Research</span>
  <h2 data-i18n="prTitle">Work I'm proud of</h2>
  </div>
  <div className="grid-3">
  <article className="glass project tilt reveal">
  <div className="project__cover c1"><i className="fa-solid fa-bacteria"></i><span className="chip" data-i18n="chipR">Research</span></div>
  <div className="project__body">
  <h3 data-i18n="p1t">Antibiotic Use Awareness Survey</h3>
  <p data-i18n="p1d">Cross-sectional study on antibiotic misuse among university students; presented at a student symposium.</p>
  <a href="#" className="link"><span data-i18n="view">View details</span>
  <i className="fa-solid fa-arrow-up-right-from-square"></i></a>
  </div>
  </article>
  <article className="glass project tilt reveal">
  <div className="project__cover c2"><i className="fa-solid fa-heart-pulse"></i><span className="chip" data-i18n="chipC">Case Study</span></div>
  <div className="project__body">
  <h3 data-i18n="p2t">Hypertension Therapy Review</h3>
  <p data-i18n="p2d">Evaluated treatment plans against guidelines and suggested dose and drug optimisation.</p>
  <a href="#" className="link"><span data-i18n="view">View details</span>
  <i className="fa-solid fa-arrow-up-right-from-square"></i></a>
  </div>
  </article>
  <article className="glass project tilt reveal">
  <div className="project__cover c3"><i className="fa-solid fa-droplet"></i><span className="chip" data-i18n="chipM">Community</span></div>
  <div className="project__body">
  <h3 data-i18n="p3t">Diabetes Awareness Camp</h3>
  <p data-i18n="p3d">Organised glucose screening and counselling for 200+ participants in a local community.</p>
  <a href="#" className="link"><span data-i18n="view">View details</span>
  <i className="fa-solid fa-arrow-up-right-from-square"></i></a>
  </div>
  </article>
  </div>
 
  <!-- PART 11: CERTIFICATIONS - courses and achievements -->

  <div className="section__head reveal" style={{ marginTop: "5rem" }}>
  <span className="eyebrow" data-i18n="ceEyebrow">Certifications</span>
  <h2 data-i18n="ceTitle">Courses &amp; achievements</h2>
  </div>
  <div className="certs">
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Basic Life Support (BLS)</h4><p>American Heart Association · 2025</p></div></div>
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Good Clinical Practice (GCP)</h4><p>NIDA / Coursera · 2025</p></div></div>
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Pharmacovigilance Fundamentals</h4><p>Online Course · 2024</p></div></div>
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Dean's Honor Roll</h4><p> UNIVERSITY OF LAHORE · 2023</p></div></div>
  </div>
  </div>
  </section>

  <!-- PART 12: CONTACT - details and message form -->

  <section className="section" id="contact">
  <div className="wrap">
  <div className="glass cta reveal">
  <span className="eyebrow" data-i18n="ctEyebrow">Let's Work Together</span>
  <h2 data-i18n="ctTitle">Ready to add a <span className="grad">Pharm D</span> to your team?</h2>
  <p data-i18n="ctText">Hiring for an internship, trainee or junior role? Send me a message and I'll reply within 24 hours.</p>
  <div className="contact">
  <ul className="contact__info">
  <li><i className="fa-solid fa-envelope"></i> maryam.akbar386@gmail.com</li>
  <li><i className="fa-solid fa-location-dot"></i> Lahore, Pakistan</li>
  <li><i className="fa-brands fa-linkedin"></i><a href="https://www.linkedin.com/in/maryamali4" target="_blank" rel="noopener noreferrer">https://www.linkedin.com/in/maryamali4</a></li>
</ul>
  <form className="form" id="contact-form">
  <input type="text" id="name" placeholder="Your name / company" data-i18n-ph="phName" required />
  <input type="email" id="email" placeholder="Your email" data-i18n-ph="phEmail" required />
  <textarea id="message" rows="4" placeholder="Tell me about the role" data-i18n-ph="phMsg" required></textarea>
  <button type="submit" className="btn btn--primary"><span data-i18n="btnSend">Send Message</span>
  <i className="fa-solid fa-paper-plane"></i></button>
  </form>
  </div>
  </div>
  </div>
  </section>
  </main> 

  <!-- PART 13: FOOTER - copyright and back-to-top -->

  <footer className="footer">
  <div className="wrap footer__inner">
  <p>&copy; <span id="2026"></span> MARYAM ALI · Pharm D Student</p>
  <a href="#home" className="to-top" aria-label="Back to top"><i className="fa-solid fa-arrow-up"></i></a>
  </div>
  </footer>

  <!-- PART 14: FLOATING HIRE BUTTON -->

  <a href="#contact" className="fab" id="fab"><i className="fa-solid fa-handshake"></i>
  <span data-i18n="btnHire">Hire Me</span></a>
  
  <!-- PART 15: THREE.JS 3D BACKGROUND -->
`;

// 16. 3D SETUP: initialize particles and capsule shapes.
function initThree(canvas) {
  if (!canvas) return () => {};
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true }); }
  catch { return () => {}; }

  const isMobile=()=>window.innerWidth<820;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,isMobile()?1.5:2));
  renderer.setSize(window.innerWidth,window.innerHeight);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,0.1,100);
  camera.position.set(0,0,14);
  scene.add(new THREE.AmbientLight(0xffffff,0.55));
  const l1=new THREE.PointLight(0x2dd4bf,1.6,60);l1.position.set(8,6,10);scene.add(l1);
  const l2=new THREE.PointLight(0x60a5fa,1.4,60);l2.position.set(-8,-4,8);scene.add(l2);
  const l3=new THREE.PointLight(0xf472b6,1,60);l3.position.set(0,8,-4);scene.add(l3);
  const mat=(color,opts={})=>new THREE.MeshStandardMaterial(Object.assign({color,metalness:.35,roughness:.3,emissive:color,emissiveIntensity:.18},opts));

  const helix=new THREE.Group(),pairs=26,radius=1.25,gap=.44,colors=[0x2dd4bf,0x60a5fa,0xa78bfa,0xf472b6];
  const sphereGeo=new THREE.SphereGeometry(.26,24,24),rodGeo=new THREE.CylinderGeometry(.06,.06,radius*2,10);
  for(let i=0;i<pairs;i++){
    const pair=new THREE.Group();pair.position.y=(i-pairs/2)*gap;pair.rotation.y=i*.5;
    const a=new THREE.Mesh(sphereGeo,mat(colors[i%4]));a.position.x=radius;
    const b=new THREE.Mesh(sphereGeo,mat(colors[(i+2)%4]));b.position.x=-radius;
    const rod=new THREE.Mesh(rodGeo,mat(0xffffff,{emissive:0x88aabb,emissiveIntensity:.1,opacity:.85,transparent:true}));
    rod.rotation.z=Math.PI/2;pair.add(a,b,rod);helix.add(pair);
  }
  helix.rotation.z=.35;scene.add(helix);

  function makeCapsule(c1,c2){
    const g=new THREE.Group(),r=.34;
    const cyl=new THREE.CylinderGeometry(r,r,.6,20),cap=new THREE.SphereGeometry(r,20,12,0,Math.PI*2,0,Math.PI/2);
    const m1=mat(c1,{roughness:.2}),m2=mat(c2,{roughness:.2});
    const top=new THREE.Mesh(cyl,m1);top.position.y=.3;
    const topCap=new THREE.Mesh(cap,m1);topCap.position.y=.6;
    const bot=new THREE.Mesh(cyl,m2);bot.position.y=-.3;
    const botCap=new THREE.Mesh(cap,m2);botCap.position.y=-.6;botCap.rotation.x=Math.PI;
    g.add(top,topCap,bot,botCap);return g;
  }
  const capsules=[],capColors=[[0xf43f5e,0xffffff],[0xfbbf24,0xffffff],[0x2dd4bf,0xffffff],[0x60a5fa,0xffffff],[0xa78bfa,0xffffff],[0xf472b6,0xffffff]];
  for(let i=0;i<10;i++){
    const [c1,c2]=capColors[i%capColors.length],cap=makeCapsule(c1,c2),s=.6+Math.random()*.9;
    cap.scale.setScalar(s);
    cap.userData={x:(Math.random()-.5)*20,y:(Math.random()-.5)*12,z:-7+Math.random()*9,phase:Math.random()*Math.PI*2,speed:.3+Math.random()*.6,spin:new THREE.Vector3(Math.random()*.01,Math.random()*.012,Math.random()*.01)};
    cap.position.set(cap.userData.x,cap.userData.y,cap.userData.z);cap.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
    scene.add(cap);capsules.push(cap);
  }
  const ico=new THREE.Mesh(new THREE.IcosahedronGeometry(3,1),new THREE.MeshBasicMaterial({color:0x2dd4bf,wireframe:true,transparent:true,opacity:.12}));ico.position.set(-8,3,-9);scene.add(ico);
  const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.6,.4,120,16),new THREE.MeshBasicMaterial({color:0xa78bfa,wireframe:true,transparent:true,opacity:.12}));knot.position.set(9,-4,-7);scene.add(knot);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.03,8,90),new THREE.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.35}));ring.rotation.x=Math.PI/2.4;helix.add(ring);

  const count=700,pos=new Float32Array(count*3);
  for(let i=0;i<count;i++){pos[i*3]=(Math.random()-.5)*40;pos[i*3+1]=(Math.random()-.5)*30;pos[i*3+2]=(Math.random()-.5)*30-5;}
  const pGeo=new THREE.BufferGeometry();pGeo.setAttribute("position",new THREE.BufferAttribute(pos,3));
  const particles=new THREE.Points(pGeo,new THREE.PointsMaterial({color:0x9be7dd,size:.06,transparent:true,opacity:.7,depthWrite:false}));scene.add(particles);

  let mouseX=0,mouseY=0,scrollP=0;
  const onMouse=e=>{mouseX=(e.clientX/innerWidth-.5)*2;mouseY=(e.clientY/innerHeight-.5)*2};
  const updateScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;scrollP=max>0?scrollY/max:0};
  const resize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,isMobile()?1.5:2));renderer.setSize(innerWidth,innerHeight)};
  addEventListener("mousemove",onMouse);addEventListener("scroll",updateScroll,{passive:true});addEventListener("resize",resize);updateScroll();

  const clock=new THREE.Clock();let helixX=4.2,frame;
  const animate=()=>{frame=requestAnimationFrame(animate);const t=clock.getElapsedTime(),mobile=isMobile();
    const targetX=mobile?1.8*Math.cos(scrollP*Math.PI*4):4.4*Math.cos(scrollP*Math.PI*4);
    helixX+=(targetX-helixX)*.05;helix.position.x=helixX;helix.position.y=Math.sin(t*.6)*.3+scrollP*1.5;helix.rotation.y=t*.35+scrollP*8;helix.scale.setScalar(mobile?.55:.95);
    capsules.forEach((c,i)=>{const d=c.userData;c.position.x=d.x+Math.sin(t*d.speed+d.phase)*.6+Math.sin(scrollP*5+d.phase)*1.5;c.position.y=d.y+Math.cos(t*d.speed+d.phase)*.6+Math.sin(scrollP*6+i)*2.5;c.rotation.x+=d.spin.x;c.rotation.y+=d.spin.y;c.rotation.z+=d.spin.z});
    ico.rotation.x=t*.1;ico.rotation.y=t*.14;knot.rotation.x=t*.12;knot.rotation.y=t*.1;particles.rotation.y=t*.02+scrollP*1.2;
    camera.position.x+=(mouseX*1.4-camera.position.x)*.05;camera.position.y+=(-mouseY-camera.position.y)*.05;camera.lookAt(0,0,0);renderer.render(scene,camera);
  };
  animate();
  return ()=>{cancelAnimationFrame(frame);removeEventListener("mousemove",onMouse);removeEventListener("scroll",updateScroll);removeEventListener("resize",resize);renderer.dispose()};
}

// 17. APP LOGIC: language, scroll, animations and contact form.
function App(){
  const [lang,setLang]=useState(()=>localStorage.getItem("lang")||"en");
  const originalContent=useRef(null);
  const originalPlaceholders=useRef(null);

  useEffect(()=>{
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==="ur"?"rtl":"ltr";
    document.title=lang==="ur"?titleUr:" MARYAM ALI| Pharm D Student · Available for Hire";
    localStorage.setItem("lang",lang);

    const root=document, canvas=root.getElementById("bg3d");
    const cleanup3d=initThree(canvas);

    if(!originalContent.current){
      originalContent.current=new Map();
      root.querySelectorAll("[data-i18n]").forEach(el=>originalContent.current.set(el,el.innerHTML));
    }
    if(!originalPlaceholders.current){
      originalPlaceholders.current=new Map();
      root.querySelectorAll("[data-i18n-ph]").forEach(el=>originalPlaceholders.current.set(el,el.placeholder));
    }
    const originals=originalContent.current;
    const originalPh=originalPlaceholders.current;

    root.querySelectorAll("[data-i18n]").forEach(el=>{
      const key=el.dataset.i18n;
      el.innerHTML=lang==="ur" && ur[key]!==undefined?ur[key]:originals.get(el);
    });
    root.querySelectorAll("[data-i18n-ph]").forEach(el=>{
      const key=el.dataset.i18nPh;
      el.placeholder=lang==="ur" && ur[key]!==undefined?ur[key]:originalPh.get(el);
    });

    const typed=root.getElementById("typed");
    let roles=lang==="ur"?rolesUr:rolesEn,ri=0,ci=0,del=false,timer;
    const typeLoop=()=>{if(!typed)return;const word=roles[ri];typed.textContent=word.slice(0,ci);
      if(!del&&ci<word.length){ci++;timer=setTimeout(typeLoop,90)}
      else if(!del){del=true;timer=setTimeout(typeLoop,1400)}
      else if(ci>0){ci--;timer=setTimeout(typeLoop,45)}
      else{del=false;ri=(ri+1)%roles.length;timer=setTimeout(typeLoop,300)}
    };typeLoop();

    const progress=root.getElementById("progress"),fab=root.getElementById("fab");
    const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";if(fab)fab.classList.toggle("show",scrollY>500)};
    addEventListener("scroll",onScroll,{passive:true});onScroll();

    const navMenu=root.getElementById("nav-menu"),navToggle=root.getElementById("nav-toggle"),langToggle=root.getElementById("lang-toggle");
    const menuClick=()=>{const open=navMenu.classList.toggle("open");navToggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>'};
    const languageClick=()=>setLang(v=>v==="ur"?"en":"ur");
    navToggle?.addEventListener("click",menuClick);langToggle?.addEventListener("click",languageClick);

    const linkHandlers=[];
    root.querySelectorAll(".nav__link").forEach(l=>{const fn=()=>{navMenu.classList.remove("open");navToggle.innerHTML='<i class="fa-solid fa-bars"></i>'};l.addEventListener("click",fn);linkHandlers.push([l,fn])});

    const sections=root.querySelectorAll("main section[id]");
    const spy=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting)root.querySelectorAll(".nav__link").forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+en.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
    sections.forEach(s=>spy.observe(s));

    const revealObs=new IntersectionObserver((entries,obs)=>entries.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add("show");en.target.querySelectorAll(".bar__fill").forEach(b=>b.style.width=b.dataset.width+"%");obs.unobserve(en.target)}),{threshold:.12});
    root.querySelectorAll(".reveal").forEach(el=>revealObs.observe(el));

    const counterObs=new IntersectionObserver((entries,obs)=>entries.forEach(en=>{if(!en.isIntersecting)return;const el=en.target,target=+el.dataset.count,plus=el.dataset.plus?"+":"";let cur=0;const step=Math.max(1,Math.ceil(target/60));const id=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(id)}el.textContent=cur+plus},25);obs.unobserve(el)}),{threshold:.6});
    root.querySelectorAll("[data-count]").forEach(c=>counterObs.observe(c));

    const tilt=[];
    if(matchMedia("(hover:hover)").matches)root.querySelectorAll(".tilt").forEach(card=>{const move=e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg) translateY(-4px)`};const leave=()=>card.style.transform="";card.addEventListener("mousemove",move);card.addEventListener("mouseleave",leave);tilt.push([card,move,leave])});

    const glow=root.getElementById("cursor-glow"),glowMove=e=>{if(glow){glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"}};
    addEventListener("mousemove",glowMove);

    const form=root.getElementById("contact-form");
    const submit=e=>{e.preventDefault();const name=root.getElementById("MARYAM ALI")?.value.trim()||"",email=root.getElementById("email")?.value.trim()||"",message=root.getElementById("message")?.value.trim()||"";const subject=encodeURIComponent("Hiring enquiry from "+name),body=encodeURIComponent(message+"\n\nFrom: "+name+" ("+email+")");location.href="mailto:maryam.akbar386@gmail.com?subject="+subject+"&body="+body};
    form?.addEventListener("submit",submit);
    const year=root.getElementById("2028");if(year)year.textContent=new Date().getFullYear();

    return ()=>{cleanup3d();clearTimeout(timer);removeEventListener("scroll",onScroll);navToggle?.removeEventListener("click",menuClick);langToggle?.removeEventListener("click",languageClick);removeEventListener("mousemove",glowMove);linkHandlers.forEach(([el,fn])=>el.removeEventListener("click",fn));spy.disconnect();revealObs.disconnect();counterObs.disconnect();tilt.forEach(([el,m,l])=>{el.removeEventListener("mousemove",m);el.removeEventListener("mouseleave",l)});form?.removeEventListener("submit",submit)};
  },[lang]);

  const validMarkup = pageMarkup
    .replaceAll("className=", "class=")
    .replaceAll('onError={(e) => e.currentTarget.remove()}', 'onerror="this.remove()"')
    .replaceAll('style={{ marginTop: "5rem" }}', 'style="margin-top: 5rem"');

  return <div dangerouslySetInnerHTML={{__html:validMarkup}} />;
}
export default App;
