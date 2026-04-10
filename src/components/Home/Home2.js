import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/hhhhhhhhh.png"; // You should replace this with your actual image path
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
} from "react-icons/ai";
import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";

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
              I'm a passionate developer and a student pursuing a Bachelor of Technology in ECE with a minor in AIML.
              <br />
              <br />I am fluent in languages like
              <i>
                <b className="purple"> C++, JavaScript and Python. </b>
              </i>
              <br />
              <br />
              My primary interests are building new &nbsp;
              <i>
                <b className="purple">Web and Machine Learning applications </b> and
                exploring areas related to{" "}
                <b className="purple">
                  user-centric design and development.
                </b>
              </i>
              <br />
              <br />
              Whenever possible, I also apply my passion for developing products
              with <b className="purple">React.js, Node.js</b> and
              <i>
                <b className="purple">
                  {" "}
                  Full-Stack Development and Machine Learning
                </b>
              </i>
              &nbsp; like
              <i>
                <b className="purple"> YOLOv8 and Computer Vision.</b>
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              {/* This image source should be updated to your own avatar */}
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={10} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/iridhigarg"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:iridhigarg@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaEnvelope />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://github.com/Ridhi1011"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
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
