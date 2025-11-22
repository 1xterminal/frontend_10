"use client";
import { Container, Row, Col, Button } from "react-bootstrap";

const HeroSection = () => {
    return (
        <section id="home" className="d-flex align-items-center justify-content-center" style={{ minHeight: "90vh", paddingTop: "40px" }}>
            <Container>
                <Row className="justify-content-center">
                    <Col md={8} lg={6}>
                        <div className="win-window">
                            <div className="win-title-bar">
                                <span>Welcome to Javier's World</span>
                                <div className="d-flex gap-1">
                                    <button style={{ width: "16px", height: "16px", background: "#c0c0c0", border: "1px solid white", fontSize: "10px", lineHeight: "10px" }}>_</button>
                                    <button style={{ width: "16px", height: "16px", background: "#c0c0c0", border: "1px solid white", fontSize: "10px", lineHeight: "10px" }}>□</button>
                                    <button style={{ width: "16px", height: "16px", background: "#c0c0c0", border: "1px solid white", fontSize: "10px", lineHeight: "10px", color: "red" }}>X</button>
                                </div>
                            </div>
                            <div className="win-content">
                                <div className="d-flex align-items-start mb-4">
                                    <div className="me-3 p-2 win-inset" style={{ background: "white" }}>
                                        {/* Retro Avatar Placeholder */}
                                        <div style={{ width: "80px", height: "80px", background: "blue", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
                                            User
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="h4 fw-bold mb-2">Hello, I'm Javier</h1>
                                        <p className="mb-0" style={{ fontSize: "14px" }}>
                                            Welcome to my digital space. I am a Computer Science Student who loves the Old Web aesthetic.
                                            <br /><br />
                                            <i>"Surfing the web like it's 1999."</i>
                                        </p>
                                    </div>
                                </div>

                                <div className="win-inset p-2 mb-3" style={{ background: "white", height: "100px", overflowY: "auto", fontFamily: "monospace" }}>
                                    <p className="mb-0">&gt; Initializing portfolio...</p>
                                    <p className="mb-0">&gt; Loading skills...</p>
                                    <p className="mb-0">&gt; Ready.</p>
                                    <p className="mb-0 blink">&gt; _</p>
                                </div>

                                <div className="d-flex justify-content-end gap-2">
                                    <Button className="win-button" href="#work">My Projects</Button>
                                    <Button className="win-button" href="#contact">Contact Me</Button>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default HeroSection;