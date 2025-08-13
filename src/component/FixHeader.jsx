import React from 'react'
import { useState, useEffect } from "react";
import LogoSvg from "../assets/images/svg/logo.svg"
import LogoSvg2 from "../assets/images/svg/logo2.svg"
import CloseSquare from "../assets/images/svg/close-square.svg"
import { useLocation, useNavigate } from 'react-router-dom';



const FixHeader = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Function to check if a path is active
    const isActive = (path) => location.pathname === path;

    // Function to check if any child route is active for dropdowns
    const isDropdownActive = (paths) => paths.some(path => location.pathname === path);


    const [scrolled, setScrolled] = useState(false);
    // Fixed Header
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);




    const [isOverlayVisible, setOverlayVisible] = useState(false);

    useEffect(() => {
        const offcanvasElement = document.getElementById("offcanvasExample");

        if (offcanvasElement) {
            offcanvasElement.addEventListener("show.bs.offcanvas", () => setOverlayVisible(true));
            offcanvasElement.addEventListener("hide.bs.offcanvas", () => setOverlayVisible(false));
        }

        return () => {
            if (offcanvasElement) {
                offcanvasElement.removeEventListener("show.bs.offcanvas", () => setOverlayVisible(true));
                offcanvasElement.removeEventListener("hide.bs.offcanvas", () => setOverlayVisible(false));
            }
        };
    }, []);

    return (
        <>

            {/* <!-- ====================================== Header ===================================== --> */}
            <header id="top-navbar" className={`top-navbar ${scrolled ? 'active' : ''}`}>
                <div className="container">
                    <div className="wrapper">
                        <div onClick={() => navigate("/")} className="brand">
                            <img src={LogoSvg} alt="logo" />
                        </div>
                        <div className="burger" id="burger" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample">
                            <span className="burger-line"></span>
                            <span className="burger-line"></span>
                            <span className="burger-line"></span>
                        </div>
                        <nav className="navbar" id="navbar">
                            <div className="side-menu-logo">
                                <div onClick={() => navigate("/")} className="brand">
                                    <img src={LogoSvg2} alt="logo" />
                                </div>
                            </div>
                            <ul className="menu" id="menu">
                                <li className={`menu-item ${location.pathname === "/" ? "active" : ""}`}>
                                    <span className="menu-link menu-link-single-pg" onClick={() => navigate("/")}>Home</span>
                                </li>
                                <li className="menu-item menu-dropdown">
                                    <span className={`menu-link ${isDropdownActive(["/about", "/faq", "/ComingSoon", "*",]) ? "active" : ""}`} data-toggle="submenu">Pages</span>
                                    <ul className="submenu">
                                        <li className={`submenu-item ${location.pathname === "/about" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/about")}>About</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/faq" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/faq")}>FAQ</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/ComingSoon" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/ComingSoon")}>Coming Soon</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "*" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("*")}>Error 404</span>
                                        </li>
                                    </ul>
                                </li>
                                <li className="menu-item menu-dropdown">
                                    <span className={`menu-link ${isDropdownActive(["/Services1", "/Services2", "/Services3", "/ServicesDetails1", "/ServicesDetails2", "/ServicesDetails3"]) ? "active" : ""}`} data-toggle="submenu">Services</span>
                                    <ul className="submenu">
                                        <li className={`submenu-item ${location.pathname === "/Services1" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Services1")}>Services Page 1</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/Services2" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Services2")}>Services Page 2</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/Services3" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Services3")}>Services Page 3</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/ServicesDetails1" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/ServicesDetails1")}>Services Right Sidebar</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/ServicesDetails2" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/ServicesDetails2")}>Services Left Sidebar</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/ServicesDetails3" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/ServicesDetails3")}>Services Fullwidth</span>
                                        </li>
                                    </ul>
                                </li>
                                <li className="menu-item menu-dropdown">
                                    <span className={`menu-link ${isDropdownActive(["/Project1", "/Project2", "/Project3", "/ProjectDetails1", "/ProjectDetails2", "/ProjectDetails3"]) ? "active" : ""}`} data-toggle="submenu">Projects</span>
                                    <ul className="submenu">
                                        <li className={`submenu-item ${location.pathname === "/Project1" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Project1")}>Projects 1</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/Project2" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Project2")}>Projects 2</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/Project3" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Project3")}>Projects 3</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/ProjectDetails1" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/ProjectDetails1")}>Projects Details 1</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/ProjectDetails2" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/ProjectDetails2")}>Projects Details 2</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/ProjectDetails3" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/ProjectDetails3")}>Projects Details 3</span>
                                        </li>
                                    </ul>
                                </li>
                                <li className="menu-item menu-dropdown">
                                    <span className={`menu-link ${isDropdownActive(["/Blog1", "/Blog2", "/Blog3", "/BlogDetails1", "/BlogDetails2", "/BlogDetails3"]) ? "active" : ""}`} data-toggle="submenu">Blog</span>
                                    <ul className="submenu">
                                        <li className={`submenu-item ${location.pathname === "/Blog1" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Blog1")}>Blog Page 1</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/Blog2" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Blog2")}>Blog Page 2</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/Blog3" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/Blog3")}>Blog Page 3</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/BlogDetails1" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/BlogDetails1")}>Blog Details 1</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/BlogDetails2" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/BlogDetails2")}>Blog Details 2</span>
                                        </li>
                                        <li className={`submenu-item ${location.pathname === "/BlogDetails3" ? "active" : ""}`}>
                                            <span className="submenu-link" onClick={() => navigate("/BlogDetails3")}>Blog Details 3</span>
                                        </li>
                                    </ul>
                                </li>
                                <li className={`menu-item ${location.pathname === "/Contact" ? "active" : ""}`}>
                                    <span className="menu-link menu-link-single-pg" onClick={() => navigate("/Contact")}>Contact Us</span>
                                </li>
                            </ul>
                        </nav>
                        <div className="header-button">
                            <div className="button button1" data-text="Order Content">
                                <span>Order Content</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            {/* <!-- ====================================== Mobile Menu ===================================== --> */}
            {/* Overlay */}
            {isOverlayVisible && <div className="custom-overlay"></div>}
            <div className="offcanvas offcanvas-start side-menu-offcanvas-main" tabIndex="-1" id="offcanvasExample"
                aria-labelledby="offcanvasExampleLabel">
                <div className="offcanvas-header">
                    <div className="offcanvas-title" id="offcanvasExampleLabel">
                        <img src={LogoSvg} alt="logo" />
                    </div>
                    <img className="close-square" data-bs-dismiss="offcanvas" aria-label="Close"
                        src={CloseSquare} alt="close-square" />
                </div>
                <div className="offcanvas-body">
                    <div className="accordion" id="accordionExample">
                        <div className="accordion-item">
                            <div className="accordion-header side-menu-accordion-item" id="headingOne">
                                <span onClick={() => navigate("/")}>Home</span>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <div className="accordion-header side-menu-accordion-item" id="headingTwo">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#collapseTwo" aria-controls="collapseTwo">Pages
                                </button>
                            </div>
                            <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo"
                                data-bs-parent="#accordionExample">
                                <div className="accordion-body side-menu-accor-body">
                                    <div className="side-menu-sub-item" onClick={() => navigate("/about")}>About</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/faq")}>FAQ</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/ComingSoon")}>Coming Soon</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("*")}>Error 404</div>
                                </div>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <div className="accordion-header side-menu-accordion-item" id="headingThree">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#collapseThree" aria-controls="collapseThree">Services
                                </button>
                            </div>
                            <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree"
                                data-bs-parent="#accordionExample">
                                <div className="accordion-body side-menu-accor-body">
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Services1")}>Services Page 1</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Services2")}>Services Page 2</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Services3")}>Services Page 3</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/ServicesDetails1")}>Services Right Sidebar</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/ServicesDetails2")}>Services Left Sidebar</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/ServicesDetails3")}>Services Fullwidth</div>
                                </div>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <div className="accordion-header side-menu-accordion-item" id="headingFour">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#collapseFour" aria-controls="collapseFour">Projects
                                </button>
                            </div>
                            <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingThree"
                                data-bs-parent="#accordionExample">
                                <div className="accordion-body side-menu-accor-body">
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Project1")}>Project Page 1</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Project2")}>Project Page 2</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Project3")}>Project Page 3</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/ProjectDetails1")}>Project Details 1</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/ProjectDetails2")}>Project Details 2</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/ProjectDetails3")}>Project Details 3</div>
                                </div>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <div className="accordion-header side-menu-accordion-item" id="headingFive">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#collapseFive" aria-controls="collapseFive">Blog
                                </button>
                            </div>
                            <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive"
                                data-bs-parent="#accordionExample">
                                <div className="accordion-body side-menu-accor-body">
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Blog1")}>Blog Page 1</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Blog2")}>Blog Page 2</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/Blog3")}>Blog Page 3</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/BlogDetails1")}>Blog Details 1</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/BlogDetails2")}>Blog Details 2</div>
                                    <div className="side-menu-sub-item" onClick={() => navigate("/BlogDetails3")}>Blog Details 3</div>
                                </div>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <div className="accordion-header side-menu-accordion-item" id="headingSix">
                                <span onClick={() => navigate("/Contact")}>Contact Us</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FixHeader