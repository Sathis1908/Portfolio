import React, { useState } from "react";
import { Card, Modal } from "react-bootstrap";

function CertificateCards(props) {
  const [show, setShow] = useState(false);

  return (
    <>
      <Card className="project-card-view">
        <Card.Img
          variant="top"
          src={props.imgPath}
          alt="card-img"
          onClick={() => setShow(true)}
          style={{ cursor: "pointer" }}
        />
        <Card.Body>
          <Card.Title>{props.title}</Card.Title>
          <Card.Text style={{ textAlign: "justify" }}>{props.description}</Card.Text>
          <Card.Text style={{ textAlign: "justify" }}>{props.tools}</Card.Text>
        </Card.Body>
      </Card>

      {/* Modal for Full Image */}
      <Modal show={show} onHide={() => setShow(false)} centered size="lg">
        <Modal.Body className="text-center">
          <img
            src={props.imgPath}
            alt="full-certificate"
            className="img-fluid rounded"
          />
        </Modal.Body>
      </Modal>
    </>
  );
}

export default CertificateCards;
