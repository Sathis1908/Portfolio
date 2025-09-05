import React from "react";
import { Col, Row } from "react-bootstrap";
import { LeetCodeIcon, CodeChefIcon, HackerRankIcon, GFGIcon } from "./icons.jsx";
import {
  SiVisualstudiocode,
  SiEclipseide, SiGithub, SiMysql,
} from "react-icons/si";

function codingstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <a href="https://leetcode.com/yourprofile" target="_blank" rel="noopener noreferrer"><LeetCodeIcon /></a>
        <p className="skill-name">LeetCode</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <a href="https://www.codechef.com/users/yourprofile" target="_blank" rel="noopener noreferrer"><CodeChefIcon /></a>
        <p className="skill-name">CodeChef</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <a href="https://www.hackerrank.com/yourprofile" target="_blank" rel="noopener noreferrer"><HackerRankIcon /></a>
        <p className="skill-name">HackerRank</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <a href="https://auth.geeksforgeeks.org/user/yourprofile" target="_blank" rel="noopener noreferrer"><GFGIcon /></a>
        <p className="skill-name">Geeks For Geeks</p>
      </Col>
      
    </Row>
  );
}

export default codingstack;
