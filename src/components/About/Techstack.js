import React from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiPython,
  DiAndroid,
  DiHtml5, // Added HTML5 icon
  DiCss3,  // Added CSS3 icon
} from "react-icons/di";
import {
  SiFirebase,
  SiTailwindcss,
  SiKotlin,
  SiPostgresql,
  SiJetpackcompose, // Added Jetpack Compose icon
} from "react-icons/si";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {/* C++ Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <CgCPlusPlus />
      </Col>
      {/* JavaScript Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <DiJavascript1 />
      </Col>
      {/* Python Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <DiPython />
      </Col>
      {/* Kotlin Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <SiKotlin />
      </Col>
      {/* HTML5 Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <DiHtml5 />
      </Col>
      {/* CSS3 Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <DiCss3 />
      </Col>
      {/* React.js Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <DiReact />
      </Col>
      {/* Tailwind CSS Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <SiTailwindcss />
      </Col>
      {/* Firebase Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <SiFirebase />
      </Col>
      {/* SQL Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <SiPostgresql />
      </Col>
      {/* Android Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <DiAndroid />
      </Col>
      {/* Jetpack Compose Icon */}
      <Col xs={4} md={2} className="tech-icons">
        <SiJetpackcompose />
      </Col>
    </Row>
  );
}

export default Techstack;
