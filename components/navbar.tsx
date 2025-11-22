"use client";
import { Navbar, Container, Nav } from "react-bootstrap";

const NavbarComponent = () => {
    return (
        <Navbar fixed="bottom" className="p-0" style={{
            background: "#c0c0c0",
            borderTop: "2px solid #dfdfdf",
            boxShadow: "0 -2px 5px rgba(0,0,0,0.2)",
            height: "40px",
            zIndex: 1000
        }}>
            <Container fluid>
                <div className="d-flex align-items-center h-100">
                    {/* Start Button */}
                    <div className="d-flex align-items-center justify-content-center me-2"
                        style={{
                            background: "linear-gradient(180deg, #3c9d42 0%, #267e2b 100%)",
                            color: "white",
                            fontStyle: "italic",
                            fontWeight: "bold",
                            padding: "2px 10px 2px 5px",
                            borderRadius: "0 10px 10px 0",
                            boxShadow: "inset 1px 1px 0px rgba(255,255,255,0.3), 1px 1px 2px rgba(0,0,0,0.5)",
                            cursor: "pointer",
                            height: "32px"
                        }}>
                        <span style={{
                            background: "white",
                            borderRadius: "50%",
                            width: "16px",
                            height: "16px",
                            display: "inline-block",
                            marginRight: "5px",
                            boxShadow: "1px 1px 2px rgba(0,0,0,0.3)"
                        }}></span>
                        Start
                    </div>

                    {/* Divider */}
                    <div style={{ width: "2px", height: "28px", background: "rgba(0,0,0,0.1)", marginRight: "10px" }}></div>

                    {/* Taskbar Items */}
                    <Nav className="flex-row">
                        <Nav.Link href="#home" className="win-button mx-1 d-flex align-items-center" style={{ height: "28px", minWidth: "100px" }}>
                            <span className="text-truncate">Welcome</span>
                        </Nav.Link>
                        <Nav.Link href="#work" className="win-button mx-1 d-flex align-items-center" style={{ height: "28px", minWidth: "100px" }}>
                            <span className="text-truncate">My Projects</span>
                        </Nav.Link>
                        <Nav.Link href="#services" className="win-button mx-1 d-flex align-items-center" style={{ height: "28px", minWidth: "100px" }}>
                            <span className="text-truncate">Services.exe</span>
                        </Nav.Link>
                        <Nav.Link href="#contact" className="win-button mx-1 d-flex align-items-center" style={{ height: "28px", minWidth: "100px" }}>
                            <span className="text-truncate">Mail</span>
                        </Nav.Link>
                    </Nav>
                </div>

                {/* Time Tray */}
                <div className="d-flex align-items-center px-3" style={{
                    background: "#1290e3",
                    borderLeft: "1px solid rgba(0,0,0,0.2)",
                    height: "40px",
                    color: "white",
                    fontSize: "12px"
                }}>
                    <span>12:00 PM</span>
                </div>
            </Container>
        </Navbar>
    );
};

export default NavbarComponent;