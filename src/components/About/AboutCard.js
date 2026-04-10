import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">RIDHI GARG </span>
            from <span className="purple"> New Delhi, India.</span>
            <br />
            <br />
            I am a student pursuing a Bachelor of Technology in ECE with a minor in AIML at Maharaja Agrasen Institute of Technology (MAIT).
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Leading Tech Communities
            </li>
            <li className="about-activity">
              <ImPointRight /> Problem Solving
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring New Technologies
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Striving to build things that make a difference."{" "}
          </p>
          <footer className="blockquote-footer">Ridhi</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
