import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/Projects/photo.png";
import Tilt from "react-parallax-tilt";
import "./Home.css";
import {
  AiFillGithub,
  AiOutlineMail,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I have a strong interest in problem solving and continuously learning new technologies.
              <br />
              <br />My primary goal is to grow as a Software Developer and contribute to building impactful solutions.
              <br /><br />I have experience with &nbsp;
              <i>
                <b className="purple"> Java, MySQL, JDBC, JPA, and Perl </b>
              </i>&nbsp;along with web technologies such as &nbsp;
              <i>
                <b className="purple">HTML, CSS, and JavaScript</b>
              </i>.
              <br />
              <br />
              I am also skilled in working with modern libraries and frameworks like &nbsp;
              <i>
                <b className="purple">React.js</b>
              </i>
              , which allows me to create dynamic and user-friendly web applications.
              
              
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt tiltMaxAngleX={20} tiltMaxAngleY={20} scale={1.05}>
      <img src={myImg} className="avatar-img" alt="avatar" />
    </Tilt>

          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Sathis1908"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:sathismurugan1@gmail.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiOutlineMail />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/sathis-kumar-857875268/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/s_a_th_i_s_/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
