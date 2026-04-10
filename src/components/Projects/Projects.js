import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/enari.png";
import emotion from "../../Assets/Projects/h.png";
import editor from "../../Assets/Projects/myntra.png";
import chatify from "../../Assets/Projects/sangrakshanpic.png";
import suicide from "../../Assets/Projects/promt.png";
import bitsOfCode from "../../Assets/Projects/vidyalapic.jpeg";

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
              imgPath={chatify}
              isBlog={false}
              title="StylCop – Fashion Tech Startup"
              description="Fashion discovery platform providing smart outfit recommendations and personalized styling experience. "
              ghLink="https://github.com/Ridhi1011"
              demoLink="https://www.stylcop.com/"
            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Shopify – E-Commerce Platform"
              description="A full-stack e-commerce application featuring product browsing, cart management, authentication, and a streamlined checkout flow. Includes admin functionalities for managing products and orders, replicating real-world online shopping systems with a focus on performance and usability."
              ghLink="https://github.com/Ridhi1011"
              //demoLink="https://youtu.be/YUE5cIWV5oM"
              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Atharya – Blockchain-Based Herbal Traceability"
              description="Atharya is a blockchain-based platform for tracking Ayurvedic herbs from source to final product. It combines Hyperledger smart contracts, AI crop classification, and IoT sensors to ensure real-time monitoring and transparent data across the supply chain.

The system also features a digital twin and QR-based verification, enabling secure traceability, reducing fraud, and improving trust among farmers, manufacturers, and consumers."
              ghLink="https://github.com/Ridhi1011"
             // demoLink="https://youtu.be/tTKaSBeTy4U"
                      
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="PortfolioX – Personal Portfolio"
              description="A responsive personal portfolio built to showcase my projects, technical skills, and development journey. Designed with a modern UI and smooth interactions, it serves as a central platform for recruiters and collaborators to explore my work and experience."
              ghLink="https://github.com/Ridhi1011"
              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="ReactJobs – Job Portal"
              description="ReactJobs is a job portal built with React, featuring job listings, user authentication, and a streamlined application process. Employers can post jobs, and candidates can apply with ease."
              // ghLink="https://github.com/soumyajit4419/AI_For_Social_Good"
              // demoLink="https://www.youtube.com/watch?v=dQw4w9WgXcQ&ab_channel=RickAstley" <--------Please include a demo link here
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Sheet Metal Defect Detection"
              description="Developed a computer vision system using YOLOv8 and PyTorch to detect surface defects such as scratches, dents, and wrinkles. Trained on 2K+ annotated images and achieved high accuracy in real-world industrial scenarios using instance segmentation.
Developed during internship at IITD-AIA Foundation, IIT Delhi."
              //ghLink="https://github.com/Ridhi1011"
              // demoLink="https://blogs.soumya-jit.tech/"      <--------Please include a demo link here 
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
