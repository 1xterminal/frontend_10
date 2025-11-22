"use client";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
    return (
        <footer className="py-2" style={{ background: "#c0c0c0", borderTop: "2px solid white", fontSize: "12px" }}>
            <Container>
                <Row className="align-items-center">
                    <Col md={6} className="text-center text-md-start mb-1 mb-md-0">
                        <p className="mb-0 text-black">
                            &copy; 2025 Javier. All rights reserved. | Best viewed in Netscape Navigator 4.0
                        </p>
                    </Col>
                    <Col md={6} className="text-center text-md-end">
                        <div className="d-flex gap-3 justify-content-center justify-content-md-end">
                            <a href="https://github.com/1xterminal" target="_blank" rel="noopener noreferrer" className="text-primary text-decoration-underline">GitHub</a>
                            <a href="#" className="text-primary text-decoration-underline">LinkedIn</a>
                            <a href="#" className="text-primary text-decoration-underline">Twitter</a>
                        </div>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;