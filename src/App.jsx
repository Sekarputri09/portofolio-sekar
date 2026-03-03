import { motion } from "framer-motion";
import "./App.css";

function App() {
  const projectVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
      },
    }),
  };

  const projects = [
    {
      img: "/project1.png",
      title: "NutriPlanner – AI Nutrition App",
      desc: "Flutter + Firebase + AI-based personalized meal recommendation system.",
      link: "https://www.figma.com/design/okwBDOWrKSb3LzTavlWWnE/MealMate",
    },
    {
      img: "/project2.png",
      title: "MealMate – Healthy Planner",
      desc: "Meal planning and calorie tracking application with daily health monitoring.",
      link: "https://www.figma.com/design/96QqtcKErGQxYEuNAH7r3l/PCD",
    },
    {
      img: "/project3.png",
      title: "Web Dkaosan – E-commerce",
      desc: "React-based e-commerce platform with filtering and cart management.",
      link: "https://www.figma.com/design/UfRege1ySxzNR3Yl8jrx5Z/RPL-DIKAOSAN",
    },
    {
      img: "/project4.png",
      title: "CNN Brain Tumor Detection",
      desc: "Deep learning CNN model using TensorFlow for MRI tumor classification.",
      link: "https://drive.google.com/",
    },
    
  ];

  return (
    <>
      {/* ================= HERO ================= */}
      <motion.section
        className="hero"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hi, I’m Sekar</h1>
            <p>Informatics Graduate | AI & Data Enthusiast</p>
            <a href="#projects" className="btn">
              View My Work
            </a>
          </div>
        </div>
      </motion.section>

      {/* ================= ABOUT ================= */}
      <section className="about-section">
  <h2>About Me</h2>

  <motion.div
    className="card about-card"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <img src="/your-photo.png" alt="Sekar" className="about-img" />

    <p>
      Hi, I’m Sekar Dewi Harnum Saputri, a Bachelor of Informatics Engineering 
      graduate with a strong interest in Artificial Intelligence development 
      and network-based systems. I have hands-on experience working on 
      Python-based AI projects, a solid understanding of Cisco networking 
      concepts, and experience in both technical implementation and team 
      coordination. I am highly motivated to tackle complex problems and 
      develop practical, impactful technological solutions.
    </p>
  </motion.div>
</section>

      {/* ================= EXPERIENCE ================= */}
      <section>
        <h2>Experience</h2>

        <motion.div
          className="card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <ul className="experience-list">
            <li>Hardware & Embedded Systems Laboratory Contributor</li>
            <li>Data Science & AI Engineering - Kampus Merdeka</li>
            <li>IT Internship - Yayasan Pendidikan Telkom</li>
            <li>Intern & Team Leader - PT Global Jaya Indonesia</li>
            <li>Data Entry - Beautyy.Mart</li>
            <li>Administrative Assistant - Kanala Agency</li>
          </ul>
        </motion.div>
      </section>

      {/* ================= SKILLS ================= */}
      <section>
        <h2>Skills</h2>

        <motion.div
          className="card skills"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SkillBar title="Python for AI & ML" width="85%" />
          <SkillBar title="SQL & Database" width="80%" />
          <SkillBar title="Power BI & Data Visualization" width="85%" />
          <SkillBar title="System Flowchart & Process Design" width="85%" />
          <SkillBar title="Cisco Networking" width="75%" />
          <SkillBar title="Flutter & Dart" width="70%" />
          <SkillBar title="Java" width="75%" />
          <SkillBar title="Figma & UI/UX Design" width="85%" />
          <SkillBar title="Data Entry & Administration" width="90%" />
        </motion.div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects">
        <h2>Selected Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={index}
              variants={projectVariants}
              initial="hidden"
              whileInView="visible"
              custom={index}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              <img src={project.img} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.desc}</p>

              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn"
                whileHover={{ scale: 1.08 }}
              >
                View Project →
              </motion.a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="contact">
        <h2>Let’s work together!</h2>
        <p>Let’s talk and see how I can help you!</p>

        <div className="contact-buttons">
          <a
            href="mailto:sekardewihs02@gmail.com"
            className="contact-btn"
          >
            📧 Email Me
          </a>

          <a
            href="https://wa.me/6282125071938"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn"
          >
            🟢 WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

function SkillBar({ title, width }) {
  return (
    <div className="skill-bar">
      <span>{title}</span>
      <div className="bar">
        <motion.div
          className="bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: width }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  );
}

export default App;