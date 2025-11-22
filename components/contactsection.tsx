"use client";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const ContactSection = () => {
    return (
        <section id="contact" className="section-padding">
            <Container>
                <Row className="justify-content-center">
                    <Col md={8} lg={6}>
                        <div className="win-window">
                            <div className="win-title-bar">
                                <span>New Message - Outlook Express</span>
                                <div className="d-flex gap-1">
                                    <button style={{ width: "16px", height: "16px", background: "#c0c0c0", border: "1px solid white", fontSize: "10px", lineHeight: "10px" }}>_</button>
                                    <button style={{ width: "16px", height: "16px", background: "#c0c0c0", border: "1px solid white", fontSize: "10px", lineHeight: "10px" }}>□</button>
                                    <button style={{ width: "16px", height: "16px", background: "#c0c0c0", border: "1px solid white", fontSize: "10px", lineHeight: "10px", color: "red" }}>X</button>
                                </div>
                            </div>

                            {/* Menu Bar */}
                            <div className="d-flex px-2 py-1 border-bottom border-light bg-light text-black" style={{ fontSize: "12px" }}>
                                <span className="me-3">File</span>
                                <span className="me-3">Edit</span>
                                <span className="me-3">View</span>
                                <span className="me-3">Insert</span>
                                <span className="me-3">Format</span>
                                <span className="me-3">Tools</span>
                                <span className="me-3">Message</span>
                                <span className="me-3">Help</span>
                            </div>

                            <div className="win-content">
                                <Form>
                                    <div className="d-flex align-items-center mb-2">
                                        <Form.Label className="mb-0 me-2" style={{ width: "60px" }}>To:</Form.Label>
                                        <Form.Control type="text" value="Javier <javier@email.net>" readOnly className="win-inset border-0 rounded-0" style={{ fontSize: "14px" }} />
                                    </div>
                                    <div className="d-flex align-items-center mb-2">
                                        <Form.Label className="mb-0 me-2" style={{ width: "60px" }}>From:</Form.Label>
                                        <Form.Control type="email" placeholder="Your Email" className="win-inset border-0 rounded-0" style={{ fontSize: "14px" }} />
                                    </div>
                                    <div className="d-flex align-items-center mb-3">
                                        <Form.Label className="mb-0 me-2" style={{ width: "60px" }}>Subject:</Form.Label>
                                        <Form.Control type="text" placeholder="Project Inquiry" className="win-inset border-0 rounded-0" style={{ fontSize: "14px" }} />
                                    </div>

                                    <Form.Group className="mb-3" controlId="formMessage">
                                        <Form.Control as="textarea" rows={6} className="win-inset border-0 rounded-0" style={{ fontSize: "14px", fontFamily: "monospace" }} />
                                    </Form.Group>

                                    <div className="d-flex justify-content-end gap-2">
                                        <Button className="win-button">Send</Button>
                                        <Button className="win-button">Attach</Button>
                                    </div>
                                </Form>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ContactSection;