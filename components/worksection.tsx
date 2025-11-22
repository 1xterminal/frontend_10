"use client";
import { Container, Row, Col, Button } from "react-bootstrap";

const projects = [
    {
        title: "MonkeyPOS-next",
        description: "A modern Point of Sale system built with Next.js and TypeScript.",
        tags: ["Next.js", "TypeScript", "PostgreSQL"],
        icon: "💾"
    },
    {
        title: "Gainers",
        description: "All-In-One Health App built with Flutter & Supabase.",
        tags: ["Flutter", "Dart", "Supabase"],
        icon: "💊"
    },
    {
        title: "Breeze-next",
        description: "Full-Stack Modern Weather App providing real-time forecasts.",
        tags: ["Full-Stack", "API Integration", "Modern UI"],
        icon: "☁️"
    }
];

const WorkSection = () => {
    return (
        <section id="work" className="section-padding">
            <Container>
                <Row className="mb-4">
                    <Col>
                        <div className="win-window p-1 d-inline-block mb-2" style={{ background: "#000080", color: "white", fontWeight: "bold", padding: "2px 8px" }}>
                            My Computer
                        </div>
                        <h2 className="fw-bold" style={{ textShadow: "2px 2px 0px #c0c0c0" }}>Local Disk (C:) - Projects</h2>
                    </Col>
                </Row>
                <Row>
                    {projects.map((project, index) => (
                        <Col md={4} key={index} className="mb-4">
                            <div className="win-window h-100 d-flex flex-column">
                                <div className="win-title-bar">
                                    <span>{project.title}.exe</span>
                                    <button style={{ width: "16px", height: "16px", background: "#c0c0c0", border: "1px solid white", fontSize: "10px", lineHeight: "10px" }}>X</button>
                                </div>
                                <div className="win-content flex-grow-1 d-flex flex-column align-items-center text-center">
                                    <div style={{ fontSize: "48px", marginBottom: "16px" }}>{project.icon}</div>
                                    <h5 className="fw-bold mb-2">{project.title}</h5>
                                    <div className="win-inset p-2 mb-3 w-100 text-start" style={{ background: "white", fontSize: "12px", flexGrow: 1 }}>
                                        {project.description}
                                    </div>
                                    <div className="d-flex gap-1 flex-wrap justify-content-center mb-3">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} style={{ background: "#dfdfdf", border: "1px solid #808080", padding: "2px 6px", fontSize: "10px" }}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <Button className="win-button w-100">Run Program</Button>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default WorkSection;