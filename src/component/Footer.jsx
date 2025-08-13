import React from 'react'
import { useNavigate } from "react-router-dom";
import LogoSvg from "../assets/images/svg/logo.svg"
import CircleTextPng from "../assets/images/home/circle-text-png.png"
import FooterArrow from "../assets/images/svg/footer-arrow.svg"
import FooterImgWoman from "../assets/images/home/footer-img-woman.png"
import FacebookSvg from "../assets/images/svg/facebook.svg"
import TwitterSvg from "../assets/images/svg/twitter.svg"
import LinkedinSvg from "../assets/images/svg/linkedin.svg"
import MediumSvg from "../assets/images/svg/medium.svg"

const Footer = () => {
    const navigate = useNavigate();
    return (
        <>
            {/* <!-- ====================================== Footer ===================================== --> */}
            <footer className="footer position-relative">
                <div className="footer-sub">
                    <div className="container">
                        <div className="row">
                            <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 footer-col1">
                                <h2 className="section-heading-text lets-work-together" data-aos="fade-up">Let’s Work
                                    <span> Together</span>
                                </h2>
                                <div className="footer-menu">
                                    <img onClick={() => navigate("/")} src={LogoSvg} alt="logo" />
                                    <ul className="top-navbar-title">
                                        <li className="current-active" onClick={() => navigate("/")}>Home</li>
                                        <li onClick={() => navigate("/Services1")}>Services</li>
                                        <li onClick={() => navigate("/Contact")}>Contact</li>
                                    </ul>
                                </div>
                                <p className="neque">We create exceptional content that connects with your audience. Our professional writing services help bring your vision to life with creativity and precision.</p>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 position-relative footer-col2">
                                <div className="view-work-circle">
                                    <div onClick={() => navigate("/Contact")} className="a1">
                                        <img className="circle-text-png" src={CircleTextPng} alt="circle-text-png" />
                                        <img className="footer-arrow" src={FooterArrow} alt="footer-arrow" />
                                    </div>
                                </div>
                                <img className="footer-img-woman" src={FooterImgWoman} alt="footer-img-woman" />
                            </div>
                        </div>
                    </div>
                    <div className="copyrights-footer-main">
                        <div className="container copyrights-container">
                            <h3 className="copy-right">© 2024 Creative Writer Portfolio - All Rights Reserved</h3>
                            <div className="home-media-icon-main-head">
                                <a href="https://www.facebook.com">
                                    <div className="home-media-icon-main social-button">
                                        <img src={FacebookSvg} alt="facebook" />
                                    </div>
                                </a>
                                <a href="https://x.com">
                                    <div className="home-media-icon-main social-button">
                                        <img src={TwitterSvg} alt="twitter" />
                                    </div>
                                </a>
                                <a href="https://www.instagram.com">
                                    <div className="home-media-icon-main social-button">
                                        <img src={LinkedinSvg} alt="linkedin" />
                                    </div>
                                </a>
                                <a href="https://medium.com">
                                    <div className="home-media-icon-main social-button">
                                        <img src={MediumSvg} alt="medium" />
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer