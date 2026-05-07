function App() {

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    marginLeft: "25px",
    fontSize: "18px",
    fontWeight: "bold"
  };

  const cardStyle = {
    background: "#1e293b",
    padding: "30px",
    borderRadius: "20px",
    marginTop: "25px",
    boxShadow: "0 0 20px rgba(56,189,248,0.3)"
  };

  const buttonStyle = {
    padding: "14px 28px",
    border: "none",
    borderRadius: "10px",
    background: "#38bdf8",
    color: "black",
    fontSize: "18px",
    cursor: "pointer",
    marginRight: "15px",
    marginTop: "25px",
    fontWeight: "bold"
  };

  return (
    <div style={{
      background: "linear-gradient(to right, #020617, #0f172a, #1e293b)",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Arial",
      padding: "50px"
    }}>

      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "70px",
        flexWrap: "wrap"
      }}>

        <h1 style={{
          color: "#38bdf8",
          fontSize: "35px"
        }}>
          Hemavathi Tippineni
        </h1>

        <div>
          <a href="#about" style={linkStyle}>About</a>
          <a href="#skills" style={linkStyle}>Skills</a>
          <a href="#projects" style={linkStyle}>Projects</a>
          <a href="#education" style={linkStyle}>Education</a>
          <a href="#resume" style={linkStyle}>Resume</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </div>

      </nav>

      {/* Hero Section */}
      <section style={{
        textAlign: "center",
        padding: "100px 20px"
      }}>

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          style={{
            width: "220px",
            borderRadius: "50%",
            border: "6px solid #38bdf8",
            boxShadow: "0 0 25px rgba(56,189,248,0.5)"
          }}
        />

        <h1 style={{
          fontSize: "75px",
          marginTop: "35px"
        }}>
          Hi, I'm <span style={{ color: "#38bdf8" }}>Hemavathi</span>
        </h1>

        <p style={{
          fontSize: "30px",
          marginTop: "20px",
          color: "#cbd5e1"
        }}>
          Computer Science & Engineering Student
        </p>

        <p style={{
          marginTop: "25px",
          fontSize: "20px",
          maxWidth: "900px",
          marginInline: "auto",
          lineHeight: "1.9",
          color: "#d1d5db"
        }}>
          Passionate about software development, artificial intelligence,
          and creating innovative real-world applications using modern technologies.
        </p>

        <button style={buttonStyle}>
          View Projects
        </button>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button style={buttonStyle}>
            Resume
          </button>
        </a>

      </section>

      {/* About */}
      <section id="about" style={{ marginTop: "80px" }}>

        <h2 style={{
          color: "#38bdf8",
          fontSize: "45px"
        }}>
          About Me
        </h2>

        <div style={cardStyle}>
          <p style={{
            lineHeight: "2",
            fontSize: "22px"
          }}>
            I am a Computer Science and Engineering student passionate about
            software development, problem solving, and building impactful
            applications. I enjoy learning emerging technologies and
            continuously improving my technical skills through projects
            and practical implementation.
          </p>
        </div>

      </section>

      {/* Skills */}
      <section id="skills" style={{ marginTop: "90px" }}>

        <h2 style={{
          color: "#38bdf8",
          fontSize: "45px"
        }}>
          Skills
        </h2>

        <div style={{
          marginTop: "30px",
          display: "flex",
          flexWrap: "wrap",
          gap: "20px"
        }}>

          {[
            "Python",
            "Java",
            "C",
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "OpenCV",
            "Data Structures",
            "Machine Learning",
            "Problem Solving"
          ].map((skill, index) => (

            <div
              key={index}
              style={{
                background: "#334155",
                padding: "15px 28px",
                borderRadius: "30px",
                fontSize: "20px",
                boxShadow: "0 0 10px rgba(56,189,248,0.2)"
              }}
            >
              {skill}
            </div>

          ))}

        </div>

      </section>

      {/* Projects */}
      <section id="projects" style={{ marginTop: "90px" }}>

        <h2 style={{
          color: "#38bdf8",
          fontSize: "45px"
        }}>
          Projects
        </h2>

        <div style={cardStyle}>

          <h3 style={{ fontSize: "30px" }}>
            Track and Find Object
          </h3>

          <p style={{
            marginTop: "20px",
            lineHeight: "2",
            fontSize: "20px"
          }}>
            Developed a real-time object tracking system using Python and
            OpenCV to detect and track moving objects efficiently from
            video streams using computer vision techniques.
          </p>

          <p style={{
            marginTop: "15px",
            fontSize: "18px"
          }}>
            <strong>Tech Used:</strong> Python, OpenCV
          </p>

        </div>

        <div style={cardStyle}>

          <h3 style={{ fontSize: "30px" }}>
            Student Management System
          </h3>

          <p style={{
            marginTop: "20px",
            lineHeight: "2",
            fontSize: "20px"
          }}>
            Developed an application to manage student records with features
            such as adding, updating, deleting, and retrieving student
            information efficiently.
          </p>

          <p style={{
            marginTop: "15px",
            fontSize: "18px"
          }}>
            <strong>Tech Used:</strong> Java
          </p>

        </div>

      </section>

      {/* Education */}
      <section id="education" style={{ marginTop: "90px" }}>

        <h2 style={{
          color: "#38bdf8",
          fontSize: "45px"
        }}>
          Education
        </h2>

        <div style={cardStyle}>

          <h3 style={{ fontSize: "28px" }}>
            B.Tech - Computer Science & Engineering
          </h3>

          <p style={{
            marginTop: "15px",
            fontSize: "20px"
          }}>
            Mohan Babu University
          </p>

          <p style={{
            marginTop: "10px",
            fontSize: "18px"
          }}>
            Expected Graduation: 2027
          </p>

        </div>

      </section>

      {/* Resume */}
      <section id="resume" style={{ marginTop: "90px" }}>

        <h2 style={{
          color: "#38bdf8",
          fontSize: "45px"
        }}>
          Resume
        </h2>

        <div style={cardStyle}>

          <p style={{
            fontSize: "20px",
            lineHeight: "1.8"
          }}>
            Click below to view or download my professional resume.
          </p>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <button style={buttonStyle}>
              View Resume
            </button>
          </a>

          <a
            href="/resume.pdf"
            download
            style={{ textDecoration: "none" }}
          >
            <button style={buttonStyle}>
              Download Resume
            </button>
          </a>

        </div>

      </section>

      {/* Contact */}
      <section id="contact" style={{ marginTop: "90px" }}>

        <h2 style={{
          color: "#38bdf8",
          fontSize: "45px"
        }}>
          Contact Me
        </h2>

        <div style={cardStyle}>

          <p style={{ fontSize: "20px" }}>
            📧 Email: hematippineni@gmail.com
          </p>

          <p style={{
            marginTop: "18px",
            fontSize: "20px"
          }}>
            💼 LinkedIn: linkedin.com/in/yourprofile
          </p>

          <p style={{
            marginTop: "18px",
            fontSize: "20px"
          }}>
            💻 GitHub: github.com/yourgithub
          </p>

          <p style={{
            marginTop: "18px",
            fontSize: "20px"
          }}>
            📍 Andhra Pradesh, India
          </p>

        </div>

      </section>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        marginTop: "100px",
        padding: "30px",
        color: "#94a3b8",
        fontSize: "18px"
      }}>
        © 2026 Hemavathi Tippineni | All Rights Reserved
      </footer>

    </div>
  );
}

export default App;