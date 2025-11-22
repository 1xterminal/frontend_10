"use client";
import { Container, Row, Col } from "react-bootstrap";

const services = [
    {
        title: "Web Development",
        description: "Building responsive and performant web applications using modern technologies.",
        icon: "🌐"
    },
    {
        title: "UI/UX Design",
        description: "Creating intuitive and visually stunning user interfaces.",
        icon: "🎨"
    },
    {
        title: "Backend Systems",
        description: "Developing robust server-side logic and database architectures.",
        icon: "⚙️"
    }
];

const ServiceSection = () => {
    return (
        <section id="services" className="section-padding">
            <Container>
                <Row className="mb-4 text-center">
                    <Col>
                        <h2 className="fw-bold" style={{ textShadow: "2px 2px 0px #c0c0c0" }}>System Services</h2>
                    </Col>
                </Row>
                <Row>
                    {services.map((service, index) => (
                        <Col md={4} key={index} className="mb-4">
                            <div className="win-window p-1">
                                <div className="win-content d-flex align-items-start">
                                    <div className="me-3" style={{ fontSize: "32px" }}>
                                        {index === 0 ? "⚠️" : index === 1 ? "ℹ️" : "❓"}
                                    </div>
                                    <div>
                                        <h5 className="fw-bold mb-2">{service.title}</h5>
                                        <p className="mb-0" style={{ fontSize: "12px" }}>{service.description}</p>
                                    </div>
                                </div>
                                <div className="d-flex justify-content-center p-2">
                                    <button className="win-button px-4">OK</button>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default ServiceSection;