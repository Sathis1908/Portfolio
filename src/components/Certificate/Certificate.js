import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./CertificateCards";
import Particle from "../Particle";
import FS from "../../Assets/Certificates/FS.png";
import python from "../../Assets/Certificates/pfds.png";
import java from "../../Assets/Certificates/pfj.png";
import pstc from "../../Assets/Certificates/pstc.jpg";
import top from "../../Assets/Certificates/Topcoders.png";
import idea from "../../Assets/Certificates/ideathon.png";
import iferp from "../../Assets/Certificates/iferp.png";
import pc from "../../Assets/Certificates/pc.png";
import psg from "../../Assets/Certificates/psg.png";
import bit from "../../Assets/Certificates/bit.png";
import heno from "../../Assets/Certificates/heno.png";


function Certificate() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Certificate of <strong className="purple">Course</strong> Completion
        </h1>
       
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={FS}
              title="Java Full Stack Development"
            />
          </Col>

          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={java}
              title="Programming in Java"
            />
          </Col>

          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={pstc}
              title="Problem Solving Through Programming in C"
            />
          </Col>

          

          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={python}
              title="Python For DataSciece"
            />
          </Col>

        <h1 className="project-heading">
       <strong className="purple">Extra-Curricular </strong>Achievement Certificate
        </h1>

         <Col md={6} className="project-card">
            <ProjectCard
              imgPath={top}
              title="Top Coders 21"
            />
          </Col>
          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={psg}
              title="itech Hackfest 2022 - National Level Hackathon"
            />
          </Col>
          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={heno}
              title="Henosis 2022- National Level Symposium"
            />
          </Col>
        <Col md={6} className="project-card">
            <ProjectCard
              imgPath={idea}
              title="Ideathon - 2021"
            />
          </Col>
        <Col md={6} className="project-card">
            <ProjectCard
              imgPath={bit}
              title="Ideathon - 2022"
            />
          </Col>

          <h1 className="project-heading">
        <strong className="purple">Prize of Excellence</strong> Certificate
        </h1>

        <Col md={5} className="project-card">
            <ProjectCard
              imgPath={iferp}
              title="IFERP Funding Proposal - Rs.20000 price"
            />
        </Col>
        <Col md={5} className="project-card">
            <ProjectCard
            imgPath={pc}
            title="Won Best Idea Award - Rs.1000 price"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Certificate;
