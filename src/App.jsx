// // import { useState } from 'react'
// // import heroImg from './assets/hero.png'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <section id="center">
// //         <div className="hero">
// //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// //           <img src={reactLogo} className="framework" alt="React logo" />
// //           <img src={viteLogo} className="vite" alt="Vite logo" />
// //         </div>
// //         <div>
// //           <h1>Get started</h1>
// //           <p>
// //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// //           </p>
// //         </div>
// //         <button
// //           type="button"
// //           className="counter"
// //           onClick={() => setCount((count) => count + 1)}
// //         >
// //           Count is {count}
// //         </button>
// //       </section>

// //       <div className="ticks"></div>

// //       <section id="next-steps">
// //         <div id="docs">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#documentation-icon"></use>
// //           </svg>
// //           <h2>Documentation</h2>
// //           <p>Your questions, answered</p>
// //           <ul>
// //             <li>
// //               <a href="https://vite.dev/" target="_blank">
// //                 <img className="logo" src={viteLogo} alt="" />
// //                 Explore Vite
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://react.dev/" target="_blank">
// //                 <img className="button-icon" src={reactLogo} alt="" />
// //                 Learn more
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //         <div id="social">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#social-icon"></use>
// //           </svg>
// //           <h2>Connect with us</h2>
// //           <p>Join the Vite community</p>
// //           <ul>
// //             <li>
// //               <a href="https://github.com/vitejs/vite" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#github-icon"></use>
// //                 </svg>
// //                 GitHub
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://chat.vite.dev/" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#discord-icon"></use>
// //                 </svg>
// //                 Discord
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://x.com/vite_js" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#x-icon"></use>
// //                 </svg>
// //                 X.com
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#bluesky-icon"></use>
// //                 </svg>
// //                 Bluesky
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //       </section>

// //       <div className="ticks"></div>
// //       <section id="spacer"></section>
// //     </>
// //   )
// // }

// // export default App

// import './App.css';

// function App() {
//   const services = [
//     {
//       number: '01',
//       title: 'NetSuite Custom Development',
//       description: 'We design and develop custom NetSuite features tailored to your business processes, improving efficiency, scalability and user experience.',
//       icon: '⚙'
//     },
//     {
//       number: '02',
//       title: 'SuiteScript Programming',
//       description: 'Our experts create powerful automation, workflows and custom logic to extend NetSuite capabilities and eliminate manual tasks.',
//       icon: '⌘'
//     },
//     {
//       number: '03',
//       title: 'System Integrations',
//       description: 'We connect NetSuite with CRM systems, eCommerce platforms, payment gateways and other applications for seamless data flow.',
//       icon: '⛓'
//     },
//     {
//       number: '04',
//       title: 'NetSuite Optimization & Support',
//       description: 'We provide ongoing optimization, performance tuning, issue resolution and technical support as your business grows.',
//       icon: '↗'
//     },
//     {
//       number: '05',
//       title: 'Data Migration & Analytics',
//       description: 'We ensure secure data migration and transform business data into actionable insights through advanced analytics and reporting.',
//       icon: '▥'
//     }
//   ];

//   const process = [
//     ['01', 'Understanding Your Business', 'We understand your processes, challenges and goals to create solutions aligned with your business strategy.'],
//     ['02', 'Planning the Right Solution', 'Our team develops a clear strategy and roadmap based on your requirements.'],
//     ['03', 'Designing Tailored Solutions', 'We design solutions that fit your operational needs and business objectives.'],
//     ['04', 'Implementing with Precision', 'We ensure smooth implementation, seamless integration and minimal disruption.'],
//     ['05', 'Ensuring Data Security', 'We follow security best practices, access control and compliance standards.'],
//     ['06', 'Continuous Improvement', 'We monitor, optimize and enhance your system to support long-term growth.']
//   ];

//   const commitments = [
//     {
//       icon: '✦',
//       title: 'Future-Ready Solutions',
//       description: 'Delivering scalable solutions that grow with your business.'
//     },
//     {
//       icon: '◈',
//       title: 'Data Security',
//       description: 'Ensuring data accuracy, integrity and protection.'
//     },
//     {
//       icon: '◎',
//       title: 'Transparent Communication',
//       description: 'Offering clear communication and responsive support.'
//     },
//     {
//       icon: '♡',
//       title: 'Long-Term Partnerships',
//       description: 'Building lasting relationships, not one-time services.'
//     }
//   ];

//   const advantages = [
//     'Deep NetSuite Expertise',
//     'Tailored, Scalable Solutions',
//     'Proven Success Across Industries',
//     'High-Performance NetSuite Solutions',
//     'Support Beyond Implementation'
//   ];

//   return (
//     <div className="app">

//       {/* NAVBAR */}
//       <header className="navbar">
//         <a href="#home" className="logo">
//           APP<span>TEGRA</span>
//         </a>

//         <nav className="nav-links">
//           <a href="#home">Home</a>
//           <a href="#about" className="active">About Us</a>
//           <a href="#services">Services</a>
//           <a href="#process">Our Process</a>
//           <a href="#contact" className="nav-contact">Contact Us ↗</a>
//         </nav>
//       </header>

//       {/* HERO */}
//       <section className="hero" id="home">
//         <div className="hero-content">
//           <div className="eyebrow light">
//             <span></span> ABOUT APPTEGRA
//           </div>

//           <h1>
//             Boost Your Business
//             Performance with
//             <span> NetSuite Expertise.</span>
//           </h1>

//           <p>
//             Apptegra offers comprehensive, end-to-end NetSuite support
//             that covers every aspect of your system, from customized
//             development to ongoing system optimization.
//           </p>

//           <a href="#contact" className="primary-btn">
//             Schedule a Demo <span>↗</span>
//           </a>

//           <div className="hero-note">
//             <span>✦</span> Your Technology. Our Expertise. Shared Success.
//           </div>
//         </div>

//         <div className="hero-visual">
//           <div className="hero-image"></div>
//           <div className="floating-card">
//             <span className="floating-icon">↗</span>
//             <div>
//               <strong>Smarter Business</strong>
//               <small>Powered by technology</small>
//             </div>
//           </div>
//           <div className="hero-decoration"></div>
//         </div>
//       </section>

//       {/* ABOUT INTRO */}
//       <section className="intro section-padding" id="about">
//         <div className="intro-left">
//           <div className="eyebrow">
//             <span></span> WHO WE ARE
//           </div>
//           <h2>
//             Technology That
//             <span> Moves Business</span>
//             Forward.
//           </h2>
//         </div>

//         <div className="intro-right">
//           <p>
//             Apptegra is focused on helping businesses unlock the full
//             potential of NetSuite through customized development,
//             seamless integrations and continuous optimization.
//           </p>
//           <p>
//             We work closely with organizations to understand their
//             unique requirements and deliver reliable, scalable
//             technology solutions that support long-term success.
//           </p>
//           <a href="#services" className="text-link">
//             Explore Our Expertise <span>→</span>
//           </a>
//         </div>
//       </section>

//       {/* VISION AND MISSION */}
//       <section className="purpose section-padding">
//         <div className="section-heading centered">
//           <div className="eyebrow">
//             <span></span> OUR PURPOSE
//           </div>
//           <h2>The Purpose Behind Our <span>Progress</span></h2>
//           <p>
//             Empowering organizations with seamless integrations,
//             automation and transformative NetSuite solutions
//             that fuel long-term success.
//           </p>
//         </div>

//         <div className="purpose-grid">
//           <div className="purpose-card vision-card">
//             <div className="purpose-icon">◎</div>
//             <span className="card-label">01 / OUR VISION</span>
//             <h3>Our Vision</h3>
//             <p>
//               To become the most trusted NetSuite solutions partner
//               globally, empowering businesses to operate smarter,
//               faster and more efficiently through intelligent
//               automation and innovative enterprise tools.
//             </p>
//             <div className="card-number">01</div>
//           </div>

//           <div className="purpose-card mission-card">
//             <div className="purpose-icon">✧</div>
//             <span className="card-label">02 / OUR MISSION</span>
//             <h3>Our Mission</h3>
//             <p>
//               To deliver meaningful digital transformation by
//               providing businesses with the tools, technology
//               and expertise required to maximize their NetSuite
//               investment and scale confidently.
//             </p>
//             <div className="card-number">02</div>
//           </div>
//         </div>
//       </section>

//       {/* TECHNOLOGY STACK */}
//       <section className="services section-padding" id="services">
//         <div className="section-heading">
//           <div className="eyebrow">
//             <span></span> WHAT WE DO
//           </div>
//           <h2>Our Technology <span>Expertise</span></h2>
//           <p>
//             End-to-end NetSuite services designed to streamline
//             operations, improve performance and maximize
//             your technology investment.
//           </p>
//         </div>

//         <div className="services-grid">
//           {services.map((service) => (
//             <div className="service-card" key={service.number}>
//               <div className="service-top">
//                 <span className="service-icon">{service.icon}</span>
//                 <span className="service-number">{service.number}</span>
//               </div>
//               <h3>{service.title}</h3>
//               <p>{service.description}</p>
//               <a href="#contact" className="service-link">
//                 Learn More <span>↗</span>
//               </a>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* SECURITY */}
//       <section className="security section-padding">
//         <div className="security-image">
//           <img
//             src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900"
//             alt="Digital data security"
//           />
//           <div className="security-image-label">
//             <span>✦</span> SECURITY FIRST
//           </div>
//         </div>

//         <div className="security-content">
//           <div className="eyebrow">
//             <span></span> YOUR TRUST MATTERS
//           </div>
//           <h2>Our Commitment to <span>Data Security</span></h2>
//           <p>
//             At Apptegra, we safeguard your business data through
//             secure NetSuite solutions and industry best practices
//             for encryption, privacy and access control.
//           </p>

//           <div className="security-point">
//             <span>✓</span>
//             <div>
//               <h4>Designing Tailored Solutions</h4>
//               <p>Every feature and automation is designed around your operational requirements.</p>
//             </div>
//           </div>

//           <div className="security-point">
//             <span>✓</span>
//             <div>
//               <h4>Providing Continuous Support</h4>
//               <p>We guide, maintain and optimize your NetSuite environment beyond launch.</p>
//             </div>
//           </div>

//           <div className="security-point">
//             <span>✓</span>
//             <div>
//               <h4>Driving Ongoing Growth</h4>
//               <p>We continuously improve your systems to support changing business needs.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* PROCESS */}
//       <section className="process section-padding" id="process">
//         <div className="section-heading centered">
//           <div className="eyebrow">
//             <span></span> HOW WE WORK
//           </div>
//           <h2>A Process Built for <span>Success</span></h2>
//           <p>
//             A structured approach that transforms your business
//             requirements into reliable technology solutions.
//           </p>
//         </div>

//         <div className="process-grid">
//           {process.map((item) => (
//             <div className="process-card" key={item[0]}>
//               <span className="process-number">{item[0]}</span>
//               <div className="process-line"></div>
//               <h3>{item[1]}</h3>
//               <p>{item[2]}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* COMMITMENT */}
//       <section className="commitment section-padding">
//         <div className="commitment-header">
//           <div>
//             <div className="eyebrow light">
//               <span></span> OUR PROMISE
//             </div>
//             <h2>Our Commitment <span>to You</span></h2>
//           </div>
//           <p>
//             Great technology should make work easier, not more
//             complicated. We build partnerships around trust,
//             innovation and measurable results.
//           </p>
//         </div>

//         <div className="commitment-grid">
//           {commitments.map((item, index) => (
//             <div className="commitment-card" key={index}>
//               <div className="commitment-icon">{item.icon}</div>
//               <h3>{item.title}</h3>
//               <p>{item.description}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* WHY CHOOSE US */}
//       <section className="why-us section-padding">
//         <div className="why-content">
//           <div className="eyebrow">
//             <span></span> THE APPTEGRA ADVANTAGE
//           </div>
//           <h2>Why Choose <span>Apptegra?</span></h2>
//           <p>
//             We combine technical expertise with a customer-first
//             approach to deliver solutions that make a difference.
//           </p>

//           <div className="advantages">
//             {advantages.map((item, index) => (
//               <div className="advantage" key={index}>
//                 <span>✓</span>
//                 {item}
//               </div>
//             ))}
//           </div>

//           <a href="#contact" className="primary-btn">
//             Let's Connect <span>↗</span>
//           </a>
//         </div>

//         <div className="why-image">
//           <img
//             src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
//             alt="Business team collaborating"
//           />
//           <div className="why-image-caption">
//             <strong>Technology Meets Expertise</strong>
//             <span>Creating solutions for tomorrow.</span>
//           </div>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section className="contact section-padding" id="contact">
//         <div className="contact-info">
//           <div className="eyebrow light">
//             <span></span> LET'S TALK
//           </div>
//           <h2>Let's Build Smarter with <span>NetSuite</span></h2>
//           <p>
//             Have questions or ready to optimize your NetSuite?
//             Our experts are here to help. Reach out today and
//             start building a trusted, long-term partnership.
//           </p>

//           <div className="contact-detail">
//             <span>✉</span>
//             <div>
//               <small>Email us</small>
//               <strong>onboarding@apptegra.com</strong>
//             </div>
//           </div>

//           <div className="contact-detail">
//             <span>☎</span>
//             <div>
//               <small>Call us</small>
//               <strong>+1 512-695-6580</strong>
//             </div>
//           </div>
//         </div>

//         <form
//           className="contact-form"
//           onSubmit={(e) => {
//             e.preventDefault();
//             alert('Thank you! Your form has been submitted.');
//           }}
//         >
//           <h3>Get in Touch</h3>
//           <p>Tell us about your business requirements.</p>

//           <div className="form-row">
//             <div className="form-group">
//               <label>Full Name *</label>
//               <input type="text" placeholder="Enter your name" required />
//             </div>
//             <div className="form-group">
//               <label>Company Name</label>
//               <input type="text" placeholder="Company name" />
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group">
//               <label>Email Address *</label>
//               <input type="email" placeholder="Enter your email" required />
//             </div>
//             <div className="form-group">
//               <label>Phone Number</label>
//               <input type="tel" placeholder="Phone number" />
//             </div>
//           </div>

//           <div className="form-group">
//             <label>Preferred Service</label>
//             <select defaultValue="">
//               <option value="" disabled>Select a service</option>
//               <option>NetSuite Custom Development</option>
//               <option>SuiteScript Programming</option>
//               <option>System Integrations</option>
//               <option>Optimization & Support</option>
//               <option>Data Migration & Analytics</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Message *</label>
//             <textarea placeholder="Tell us about your requirements..." required></textarea>
//           </div>

//           <button type="submit" className="primary-btn submit-btn">
//             Submit Message <span>↗</span>
//           </button>
//         </form>
//       </section>

//       {/* FOOTER */}
//       <footer className="footer">
//         <div className="footer-main">
//           <div className="footer-brand">
//             <a href="#home" className="logo footer-logo">
//               APP<span>TEGRA</span>
//             </a>
//             <p>
//               Empowering businesses through innovative,
//               scalable NetSuite solutions that simplify
//               and strengthen business operations.
//             </p>
//             <a href="#contact" className="footer-cta">
//               Let's Work Together ↗
//             </a>
//           </div>

//           <div className="footer-column">
//             <h4>Quick Links</h4>
//             <a href="#home">Home</a>
//             <a href="#about">About Us</a>
//             <a href="#services">Services</a>
//             <a href="#process">Our Process</a>
//             <a href="#contact">Contact</a>
//           </div>

//           <div className="footer-column">
//             <h4>Our Expertise</h4>
//             <a href="#services">Custom Development</a>
//             <a href="#services">SuiteScript</a>
//             <a href="#services">System Integrations</a>
//             <a href="#services">Optimization & Support</a>
//             <a href="#services">Data Analytics</a>
//           </div>

//           <div className="footer-column">
//             <h4>Contact Us</h4>
//             <p>6501 Cliff Rose Dr.</p>
//             <p>Spicewood, Texas 78669</p>
//             <a href="mailto:onboarding@apptegra.com">
//               onboarding@apptegra.com
//             </a>
//             <a href="tel:+15126956580">+1 512-695-6580</a>
//           </div>
//         </div>

//         <div className="footer-bottom">
//           <p>© 2026 Apptegra Inc. All rights reserved.</p>
//           <div>
//             <a href="#contact">Privacy Policy</a>
//             <a href="#contact">Terms & Conditions</a>
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// }

// export default App;

import React from "react";
import "./App.css";

function App() {
  const focusAreas = [
    "Machine Learning",
    "Python Development",
    "Java Problem Solving",
    "Data Structures & Algorithms",
    "Flask Development",
  ];

  const infoCards = [
    {
      icon: "fa-user-graduate",
      title: "Student",
      description: "B.Tech IT undergraduate, always eager to learn.",
    },
    {
      icon: "fa-puzzle-piece",
      title: "Problem Solver",
      description: "I enjoy breaking down complex problems into solutions.",
    },
    {
      icon: "fa-robot",
      title: "ML Enthusiast",
      description: "Fascinated by intelligent, data-driven systems.",
    },
    {
      icon: "fa-bolt",
      title: "Quick Learner",
      description: "Adapting fast to new tools and technologies.",
    },
  ];

  const projects = [
    {
      icon: "fa-car-burst",
      title: "Intelligent Vehicle Insurance Claim Recommendation and Cost Estimator",
      description:
        "An AI-powered application that detects vehicle damage, predicts repair costs, and recommends insurance claim approval using Machine Learning and Flask.",
      technologies: [
        "Python", "Flask", "Machine Learning", "OpenCV",
        "Scikit-learn", "Pandas", "NumPy", "HTML", "CSS",
      ],
      link: "https://github.com/Devasena-6666/Intelligent-recommendation-system",
    },
    {
      icon: "fa-bus",
      title: "Smart Bus Crowd Prediction System",
      description:
        "A computer vision based smart transportation system that predicts passenger crowd levels using AI while tracking buses in real time.",
      technologies: [
        "Python", "YOLO", "OpenCV", "Flask", "Machine Learning",
      ],
      link: "https://github.com/Devasena-6666/Bus_Crowd_prediction",
    },
    {
      icon: "fa-users-gear",
      title: "Employee Management System",
      description:
        "A web application for managing employee information using CRUD operations with Flask and SQL.",
      technologies: ["Python", "Flask", "SQL", "HTML", "CSS"],
      link: "https://github.com/Devasena-6666/Employee-Management-System",
    },
  ];

  const skills = [
    {
      icon: "fa-code",
      title: "Programming",
      items: ["Python", "Java", "C", "HTML", "CSS"],
    },
    {
      icon: "fa-layer-group",
      title: "Frameworks",
      items: ["Flask", "Scikit-learn", "OpenCV"],
    },
    {
      icon: "fa-book",
      title: "Libraries",
      items: ["Pandas", "NumPy"],
    },
    {
      icon: "fa-brain",
      title: "Machine Learning",
      items: [
        "Supervised Learning",
        "Unsupervised Learning",
        "Data Preprocessing",
        "Model Training",
        "Model Evaluation",
        "Prediction Systems",
      ],
    },
    {
      icon: "fa-microchip",
      title: "Core CS",
      items: ["Data Structures", "OOP", "Operating Systems", "DBMS"],
    },
    {
      icon: "fa-toolbox",
      title: "Tools",
      items: ["VS Code", "Git", "GitHub", "Jupyter Notebook"],
    },
  ];

  const learningItems = [
    { icon: "fa-mug-hot", title: "Java Problem Solving", status: "Learning" },
    { icon: "fa-diagram-project", title: "Data Structures", status: "Practicing" },
    { icon: "fa-code-branch", title: "Algorithms", status: "Practicing" },
    { icon: "fa-brain", title: "Advanced Machine Learning", status: "Building Projects" },
    { icon: "fa-network-wired", title: "REST APIs", status: "Learning" },
    { icon: "fa-gears", title: "Software Engineering", status: "Learning" },
    { icon: "fa-git-alt", title: "Git Collaboration", status: "Practicing" },
    { icon: "fa-database", title: "SQL Optimization", status: "Learning" },
    { icon: "fa-object-group", title: "Object-Oriented Design", status: "Practicing" },
    { icon: "fa-sitemap", title: "System Design Basics", status: "Learning" },
  ];

  const workflow = [
    ["fa-database", "Dataset Collection"],
    ["fa-broom", "Data Cleaning"],
    ["fa-sliders", "Feature Engineering"],
    ["fa-scissors", "Train Test Split"],
    ["fa-dumbbell", "Model Training"],
    ["fa-chart-line", "Model Evaluation"],
    ["fa-wand-magic-sparkles", "Prediction"],
    ["fa-rocket", "Flask Deployment"],
  ];

  const socialLinks = {
    github: "https://github.com/Devasena-6666",
    linkedin: "https://www.linkedin.com/in/devasena-g-473b87331/",
  };

  return (
    <>
      {/* NAVIGATION */}
      <header className="navbar">
        <nav className="nav container">
          <a href="#home" className="logo">
            DG<span className="logo-dot">.</span>
          </a>

          <input
            type="checkbox"
            id="nav-toggle"
            className="nav-toggle"
            aria-label="Toggle navigation"
          />

          <label htmlFor="nav-toggle" className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </label>

          <ul className="nav-links">
            {["Home", "About", "Projects", "Skills", "Learning", "Contact"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className={item === "Contact" ? "nav-cta" : ""}
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="hero-eyebrow">
              <span className="pulse-dot"></span>
              Available for opportunities
            </p>

            <h1 className="hero-heading">
              Hi, I'm
              <br />
              <span className="gradient-text">Curious Learner</span>
            </h1>

            <h2 className="hero-subtitle">
              Information Technology Student
            </h2>

            <p className="hero-rotator">
              <span className="rotator-item item-1">
                Machine Learning Enthusiast
              </span>
              <span className="rotator-item item-2">
                Python Developer
              </span>
              <span className="rotator-item item-3">
                Flask Developer
              </span>
            </p>

            <p className="hero-desc">
              I build intelligent web applications using Machine Learning,
              Flask, Python, and modern web technologies while continuously
              learning software engineering and problem solving.
            </p>

            <div className="hero-buttons">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass"
              >
                <i className="fa-brands fa-github"></i> GitHub
              </a>

              <a href="#contact" className="btn btn-outline">
                <i className="fa-solid fa-paper-plane"></i> Contact
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit-ring ring-1"></div>
            <div className="orbit-ring ring-2"></div>

            <div className="avatar-frame">
              <svg
                viewBox="0 0 300 300"
                className="avatar-illustration"
                role="img"
                aria-label="Developer illustration"
              >
                <defs>
                  <linearGradient
                    id="skinGrad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>

                <circle cx="150" cy="150" r="150" fill="url(#skinGrad)" opacity="0.15" />
                <circle cx="150" cy="120" r="55" fill="#1E293B" stroke="#06B6D4" strokeWidth="3" />
                <path d="M70 260 Q150 170 230 260 Z" fill="#1E293B" stroke="#06B6D4" strokeWidth="3" />
                <rect x="118" y="150" width="64" height="18" rx="9" fill="#06B6D4" />
                <circle cx="130" cy="115" r="6" fill="#06B6D4" />
                <circle cx="170" cy="115" r="6" fill="#06B6D4" />
                <path d="M120 140 Q150 155 180 140" stroke="#06B6D4" strokeWidth="3" fill="none" strokeLinecap="round" />
                <text x="150" y="230" textAnchor="middle" fontFamily="monospace" fontSize="14" fill="#F8FAFC" opacity="0.7">
                  {"</>"}
                </text>
              </svg>
            </div>

            <div className="floating-badge badge-1">
              <i className="fa-brands fa-python"></i> Python
            </div>
            <div className="floating-badge badge-2">
              <i className="fa-solid fa-flask"></i> Flask
            </div>
            <div className="floating-badge badge-3">
              <i className="fa-solid fa-brain"></i> ML
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-indicator" aria-label="Scroll to About">
          <i className="fa-solid fa-chevron-down"></i>
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section about">
        <div className="container">
          <p className="section-eyebrow">Get to know me</p>
          <h2 className="section-title">About Me</h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I am currently pursuing B.Tech in Information Technology
                with a strong passion for Artificial Intelligence, Machine
                Learning, and Software Development. I enjoy transforming
                innovative ideas into practical applications through coding
                and continuously expanding my knowledge in emerging technologies.
              </p>

              <p>
                I am currently strengthening my skills in Java, Data
                Structures & Algorithms, Flask Development, and Machine
                Learning while building real-world projects.
              </p>

              <div className="focus-box">
                <h3>
                  <i className="fa-solid fa-bullseye"></i> Current Focus
                </h3>

                <ul className="focus-list">
                  {focusAreas.map((area) => (
                    <li key={area}>
                      <i className="fa-solid fa-check"></i> {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="info-cards">
              {infoCards.map((card) => (
                <div className="info-card" key={card.title}>
                  <div className="info-icon">
                    <i className={`fa-solid ${card.icon}`}></i>
                  </div>
                  <h4>{card.title}</h4>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <div className="container">
          <p className="section-eyebrow">My Work</p>
          <h2 className="section-title">Featured Projects</h2>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-icon">
                  <i className={`fa-solid ${project.icon}`}></i>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-project"
                >
                  <i className="fa-brands fa-github"></i> View on GitHub
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <div className="container">
          <p className="section-eyebrow">What I Work With</p>
          <h2 className="section-title">Technical Skills</h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.title}>
                <div className="skill-head">
                  <i className={`fa-solid ${skill.icon}`}></i>
                  <h3>{skill.title}</h3>
                </div>

                <div className="badge-list">
                  {skill.items.map((item) => (
                    <span className="badge" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section id="learning" className="section learning">
        <div className="container">
          <p className="section-eyebrow">Always Growing</p>
          <h2 className="section-title">Learning Journey</h2>

          <div className="learning-grid">
            {learningItems.map((item) => (
              <div className="learning-card" key={item.title}>
                <div
                  className={`status-tag status-${item.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {item.status}
                </div>

                <i className={`fa-solid ${item.icon} learning-icon`}></i>
                <h4>{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MACHINE LEARNING WORKFLOW */}
      <section className="section ml-workflow">
        <div className="container">
          <p className="section-eyebrow">How I Approach ML</p>
          <h2 className="section-title">Machine Learning Workflow</h2>

          <div className="workflow-track">
            {workflow.map(([icon, title], index) => (
              <React.Fragment key={title}>
                <div className="workflow-step">
                  <div className="workflow-num">{index + 1}</div>
                  <i className={`fa-solid ${icon}`}></i>
                  <p>{title}</p>
                </div>

                {index !== workflow.length - 1 && (
                  <div className="workflow-arrow">
                    <i className="fa-solid fa-arrow-right"></i>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER GOAL */}
      <section className="section career">
        <div className="container">
          <div className="career-box glass-card">
            <i className="fa-solid fa-flag-checkered career-icon"></i>
            <h2>Career Goal</h2>
            <p>
              I aim to become a skilled Software Engineer and Machine
              Learning Engineer by continuously learning modern technologies
              and developing impactful software solutions that solve
              real-world problems.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <div className="container">
          <p className="section-eyebrow">Let's Connect</p>
          <h2 className="section-title">Get In Touch</h2>

          <p className="contact-sub">
            I'm always open to discussing new projects, opportunities,
            or internships.
          </p>

          <div className="contact-grid">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <i className="fa-brands fa-github"></i>
              <h4>GitHub</h4>
              <p>Visit my GitHub profile</p>
            </a>

            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <i className="fa-brands fa-linkedin"></i>
              <h4>LinkedIn</h4>
              <p>Connect with me</p>
            </a>

            <div className="contact-card contact-card-static">
              <i className="fa-solid fa-location-dot"></i>
              <h4>Location</h4>
              <p>Tamil Nadu, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">
            DG<span className="logo-dot">.</span>
          </div>

          <p>Thank you for visiting my portfolio.</p>
          <p className="footer-made">
            Made with <i className="fa-solid fa-heart"></i> using React & CSS.
          </p>

          <div className="footer-socials">
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;