import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import spotstar from "../../Assets/Projects/spotstart.png";
import Zomato from "../../Assets/Projects/zomato.png";
import instagram from "../../Assets/Projects/instagram.png";
import hrs from "../../Assets/Projects/HRS.png";
import game from "../../Assets/Projects/gamified.jpg";
import portfolio from "../../Assets/Projects/portfolio.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={spotstar}
              isBlog={false}
              title="SpotStar"
              description="It is an all-in-one entertainment platform that combines both music and movies in a single place.
Users can seamlessly stream, explore, and enjoy their favorite tracks and films.
The project is designed to deliver a smooth and engaging multimedia experience."
              tools="Tools : HTML, CSS, JavaScript"
              ghLink="https://sathis-spotstar.netlify.app/html/home"
              demoLink="https://sathis-spotstar.netlify.app/html/home"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Zomato}
              isBlog={false}
              title="Zomoto Clone"
              tools="Tools : HTML, CSS"
              description="I developed a Zomato clone website using only HTML and CSS, replicating the core layout and design of the popular food delivery platform. This project focuses on building responsive web pages with clean structure, semantic HTML, and modern styling techniques. It helped me strengthen my front-end skills by recreating real-world UI components like navigation bars, search sections, restaurant cards, and responsive layouts."
              ghLink="https://github.com/Sathis1908/Zomato_clone"
              demoLink="https://app.netlify.com/projects/lustrous-zabaione-6fcd2d/"
            />
          </Col>

          

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={portfolio}
              isBlog={false}
              title="Portfolio"
              tools="Tools : React JS, Node JS, CSS"
              description="This project showcases my skills, projects, and achievements in an interactive and responsive way. It highlights my ability to work with modern web technologies, implement reusable components, and design a clean user interface for better user experience."
              ghLink="https://github.com/Sathis1908/Gamified-E-Learning"
              // demoLink="https://blogs.soumya-jit.tech/"      <--------Please include a demo link here 
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={instagram}
              isBlog={false}
              title="Instagram_clone"
              tools="Tools : HTML, CSS"
              description="I created an Instagram login and signup clone using only HTML and CSS. This project replicates the core design of Instagram’s authentication pages, focusing on building a pixel-perfect UI without using any backend or frameworks. It helped me strengthen my skills in responsive design, form styling, and modern layout techniques while recreating a real-world application interface."
              ghLink="https://github.com/Sathis1908/Instagram_clone"
              demoLink="https://app.netlify.com/projects/exquisite-arithmetic-9cf624/" 
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hrs}
              isBlog={false}
              title="Hotel Reservation System"
              tools="Tools : Java, JDBC"
              description="I developed a Hotel Reservation System using Java, JDBC, and MySQL Workbench. This project allows users to book rooms, check availability, and manage customer details efficiently. It demonstrates my skills in database connectivity, SQL query handling, and Java programming for building real-time applications."
              ghLink="https://github.com/Sathis1908/Hotel_reservation_system"
              // demoLink="https://editor.soumya-jit.tech/"              
            />
          </Col>


          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={game}
              isBlog={false}
              title="Gamified E-Learning Web Application"
              tools="Tools : HTML, CSS, JavaScript, Java"
              description="I developed a Gamified E-Learning Web Application as a mini project using HTML, CSS, JavaScript, and Java. The platform is designed to make learning more interactive and engaging by integrating gamification elements such as points and levels. Although the project is not fully completed."
              ghLink="https://github.com/Sathis1908/Gamified-E-Learning"
              // demoLink="https://blogs.soumya-jit.tech/"      <--------Please include a demo link here 
            />
          </Col>

          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
