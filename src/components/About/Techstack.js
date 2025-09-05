import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiReact,
  DiNodejs,
  DiJava,
} from "react-icons/di";
import {
  
  SiPostgresql,
  SiMysql,
  SiHtml5,
  SiCss3,
  SiHibernate,
  SiSpringboot,
} from "react-icons/si";


function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <DiJava />
        <p className="skill-name">Java</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiMysql />
        <p className="skill-name">DB</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiNodejs />
        <p className="skill-name">NodeJS</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiReact />
        <p className="skill-name">ReactJS</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiSpringboot />
        <p className="skill-name">SpringBoot</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiHibernate />
        <p className="skill-name">Hibernate</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiHtml5 />
        <p className="skill-name">HTML</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiCss3 />
        <p className="skill-name">CSS</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
      <p></p>
      <p>JS</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <p></p>
        <p>Perl</p>
      </Col>
      
    </Row>
  );
}

export default Techstack;
