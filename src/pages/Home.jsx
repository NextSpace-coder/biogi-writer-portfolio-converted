import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import ClientsSaySlider from '../component/ClientsSaySlider';
import LatestBlog from '../component/LatestBlog';
import FixHeader from '../component/FixHeader'
import Footer from '../component/Footer';
import WomanImg1 from "../assets/images/home/woman-img1.png"
import Subtract2 from "../assets/images/home/Subtract2.png"
import Flower from "../assets/images/home/flower.png"
import Section2Img1 from "../assets/images/home/section2-img1.jpg"
import SeoServicesSvg1 from "../assets/images/svg/seo-services-svg1.svg"
import SeoServicesSvg2 from "../assets/images/svg/seo-services-svg2.svg"
import SeoServicesSvg3 from "../assets/images/svg/seo-services-svg3.svg"
import SeoServicesSvg4 from "../assets/images/svg/seo-services-svg4.svg"
import ClientLogo1 from "../assets/images/home/client-logo1.png"
import ClientLogo2 from "../assets/images/home/client-logo2.png"
import ClientLogo3 from "../assets/images/home/client-logo3.png"
import ClientLogo4 from "../assets/images/home/client-logo4.png"
import ClientLogo5 from "../assets/images/home/client-logo5.png"
import ClientLogo6 from "../assets/images/home/client-logo6.png"
import ClientLogo7 from "../assets/images/home/client-logo7.png"
import ClientLogo8 from "../assets/images/home/client-logo8.png"
import ClientLogo9 from "../assets/images/home/client-logo9.png"
import ClientLogo10 from "../assets/images/home/client-logo10.png"
import WebCopywriter1 from "../assets/images/svg/WebCopywriter1.svg"
import WebCopywriter2 from "../assets/images/svg/WebCopywriter2.svg"
import WebCopywriter3 from "../assets/images/svg/WebCopywriter3.svg"
import WebCopywriter4 from "../assets/images/svg/WebCopywriter4.svg"
import WebCopywriter5 from "../assets/images/svg/WebCopywriter5.svg"
import WebCopywriter6 from "../assets/images/svg/WebCopywriter6.svg"
import WebCopywriter7 from "../assets/images/svg/WebCopywriter7.svg"
import WebCopywriter8 from "../assets/images/svg/WebCopywriter8.svg"
import MoreServicesBtn from "../assets/images/svg/more-services-btn.svg"
import WorkingProcessSvg1 from "../assets/images/svg/working-process-svg1.svg"
import WorkingProcessSvg2 from "../assets/images/svg/working-process-svg2.svg"
import WorkingProcessSvg3 from "../assets/images/svg/working-process-svg3.svg"
import SubstractionSvg from "../assets/images/svg/substraction-svg.svg"
import AdditionSvg from "../assets/images/svg/addition-svg.svg"
import WorkingProcessWoman from "../assets/images/home/working-process-woman.png"
import WomanImg3 from "../assets/images/home/woman-img3.png"
import Union from "../assets/images/home/Union.png"
import ClientsImg1 from "../assets/images/home/clients-img1.jpg"
import ClientsImg2 from "../assets/images/home/clients-img2.jpg"
import ClientsImg3 from "../assets/images/home/clients-img3.jpg"
import ClientsImg4 from "../assets/images/home/clients-img4.jpg"
import SellsIcon1 from "../assets/images/svg/sells-icon1.svg"
import SellsIcon2 from "../assets/images/svg/sells-icon2.svg"
import SellsIcon3 from "../assets/images/svg/sells-icon3.svg"
import LatestProjectImg1 from "../assets/images/home/latest-project-img1.jpg"
import LatestProjectImg2 from "../assets/images/home/latest-project-img2.jpg"
import LatestProjectImg3 from "../assets/images/home/latest-project-img3.jpg"
import LatestProjectImg4 from "../assets/images/home/latest-project-img4.jpg"
import LatestProjectImg5 from "../assets/images/home/latest-project-img5.jpg"
import LatestProjectImg6 from "../assets/images/home/latest-project-img6.jpg"
import LatestProjectImg7 from "../assets/images/home/latest-project-img7.jpg"
import HomeVideo from "../assets/video/video.mp4"
import Loader from '../component/Loader';


const Home = () => {
    const navigate = useNavigate()
    // Infinite Marquee
    useEffect(() => {
        const logosContainers = document.querySelectorAll(".logos");

        logosContainers.forEach((logosContainer) => {
            const slide = logosContainer.querySelector(".logos-slide");
            if (slide) {
                const copy = slide.cloneNode(true);
                logosContainer.appendChild(copy);
            }
        });
    }, []);

    // Increment Decrement
    const [number1, setNumber1] = useState(100);
    const [number2, setNumber2] = useState(10);

    const incrementValue1 = 100;
    const decrementValue1 = 100;
    const incrementValue2 = 10;
    const decrementValue2 = 10;

    const updateTotal = () => {
        return number1 * number2;
    };

    const handleIncrement1 = () => {
        setNumber1((prev) => prev + incrementValue1);
    };

    const handleDecrement1 = () => {
        setNumber1((prev) => (prev - decrementValue1 < 0 ? 0 : prev - decrementValue1));
    };

    const handleIncrement2 = () => {
        setNumber2((prev) => prev + incrementValue2);
    };

    const handleDecrement2 = () => {
        setNumber2((prev) => (prev - decrementValue2 < 0 ? 0 : prev - decrementValue2));
    };

    return (

        <div className="site_contain" id="section-one">
            <Loader />
            <FixHeader />
            {/* <!-- ====================================== Section-one ===================================== --> */}
            <section>
                <div className="container overflow-hidden">
                    <div className="row section-one-row">
                        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 ">
                            <img data-aos="fade-right" className="woman-img1" src={WomanImg1} alt="woman-img1" />
                        </div>
                        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 section-one-col">
                            <div>
                                <div className="welcome-header">
                                    <div className="welcome-main" data-aos="fade-left">
                                        <p className="welcome"><span className="wave">👋</span> Welcome to my portfolio</p>
                                    </div>
                                </div>
                                <h1 className="emily" data-aos="fade-left">Professional Writer</h1>
                                <h2 className="FreelanceCopyright" data-aos="fade-left">Creative Content Specialist</h2>
                                <div className="text-img-section-main-grid">
                                    <div data-aos="fade-up">
                                        <p className="Since">With years of experience, we specialize in creating compelling content for businesses and individuals worldwide.</p>
                                        <div className="hire-me-btn-main">
                                            <div className="button button1" data-text="Hire Me!" onClick={() => navigate("/Contact")}>
                                                <span>Hire Me!</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="video-container video-container1" data-aos="fade-up">
                                        <video autoPlay muted loop className="services-page-video">
                                            <source src={HomeVideo} type="video/mp4" />
                                        </video>
                                        <img className="Subtract" src={Subtract2} alt="Subtract" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="logos">
                    <div className="logos-slide">
                        <div className="marquee__content">
                            <div className="marquee-img-main">
                                <p>professional</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>review</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>content</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>creative</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>photography</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>professional</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>review</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>content</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>creative</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                            <div className="marquee-img-main">
                                <p>photography</p>
                                <img className="marquue-flower" src={Flower} alt="flower" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ====================================== Section Two ===================================== --> */}
            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 position-relative">
                            <div className="secton-two-col-bg-position">
                                <div className="secton-two-col-bg">
                                    <h2 className="section-heading-text" data-aos="fade-up"><span>Why Choose</span> Our Services
                                    </h2>
                                    <p className="section-sub-text libero" data-aos="fade-up">Consequat libero dui elit nulla fermentum nam cras proin facilisi. Vitae tempor odio arcu blandit in suspendisse massa. Habitant sollicitudin ut maecenas nunc sit dui morbi vitae leo. Quis pellentesque adipiscing.
                                    </p>
                                </div>
                                <div className="project-done-main-group">
                                    <h3 className="projectdone">150+ PROJECT DONE</h3>
                                    <img className="section2-img1" src={Section2Img1} alt="section2-img1" />
                                </div>
                                <div className="secton-two-col-bg secton-two-col-bg2">
                                    <p className="more-service-text" data-aos="fade-right">Find More Services!
                                        <span onClick={() => navigate("/Services1")}> Click Here</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 services-list-col-main">
                            <div className="home-page-services-header" data-aos="fade-up">
                                <div className="home-page-services-main">
                                    <img src={SeoServicesSvg1} alt="seo-services-svg1" />
                                    <div>
                                        <p className="content-text">get seo optimized content</p>
                                        <h3 className="seo-optimized">SEO Optimized</h3>
                                    </div>
                                </div>
                                <p className="non">Pretium non faucibus morbi diam felis bibendum in. Accumsan elit urna
                                    consequat morbi id semper lobortis vitae.</p>
                            </div>
                            <div className="home-page-services-header" data-aos="fade-up">
                                <div className="home-page-services-main">
                                    <img src={SeoServicesSvg2} alt="seo-services-svg2" />
                                    <div>
                                        <p className="content-text">fresh authentic content</p>
                                        <h3 className="seo-optimized">Original Content</h3>
                                    </div>
                                </div>
                                <p className="non">Commodo molestie sit etiam commodo nunc. Dolor quam mauris curabitur nam odio
                                    odio. In vitae feugiat tristique pulvinar dui.</p>
                            </div>
                            <div className="home-page-services-header" data-aos="fade-up">
                                <div className="home-page-services-main">
                                    <img src={SeoServicesSvg3} alt="seo-services-svg3" />
                                    <div>
                                        <p className="content-text">delivery within 7 days</p>
                                        <h3 className="seo-optimized">Quick Delivery Time</h3>
                                    </div>
                                </div>
                                <p className="non">Sed tortor et ultrices sit arcu. Cursus eu pulvinar nunc facilisis risus cras
                                    mattis. Pretium nec turpis volutpat nam mattis vulputate.</p>
                            </div>
                            <div className="home-page-services-header m-0" data-aos="fade-up">
                                <div className="home-page-services-main">
                                    <img src={SeoServicesSvg4} alt="seo-services-svg4" />
                                    <div>
                                        <p className="content-text">revision & customer support</p>
                                        <h3 className="seo-optimized">Unlimited Revisions</h3>
                                    </div>
                                </div>
                                <p className="non">Ipsum montes sit tortor sollicitudin tempus nulla turpis. Felis vitae blandit
                                    venenatis varius et vivamus laoreet morbi.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ====================================== Section Three ===================================== --> */}
            <section className="section-three">
                <div className="container">
                    <h2 className="section-heading-text clients-work" data-aos="fade-up">Clients I've <span>Worked With</span></h2>
                    <div className="clients-logos">
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo1} alt="client-logo1" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo1} alt="client-logo1" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo2} alt="client-logo2" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo2} alt="client-logo2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo3} alt="client-logo3" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo3} alt="client-logo3" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo4} alt="client-logo4" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo4} alt="client-logo4" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo5} alt="client-logo5" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo5} alt="client-logo5" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo6} alt="client-logo6" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo6} alt="client-logo6" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo7} alt="client-logo7" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo7} alt="client-logo7" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo8} alt="client-logo8" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo8} alt="client-logo8" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo9} alt="client-logo9" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo9} alt="client-logo9" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="client-logos-main" data-aos="fade-down">
                            <div className="client-style">
                                <div className="client-wrapper client-with-hover-img">
                                    <div className="client-hover-img">
                                        <img src={ClientLogo10} alt="client-logo10" />
                                    </div>
                                    <div className="featured-wrapper">
                                        <img src={ClientLogo10} alt="client-logo10" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ====================================== Section Four ===================================== --> */}
            <section className="section-four">
                <div className="container">
                    <div className="audience-documet-main">
                        <div>
                            <h2 className="section-heading-text audience" data-aos="fade-down">
                                <span>Content Reaches</span> your audience’s audience.
                            </h2>
                            <p className="section-sub-text passages" data-aos="fade-down">
                                There are many variations of passages of Lorem Ipsum available, but the majority have
                                suffered alteration in some form.</p>
                        </div>
                        <div>
                            <div data-aos="fade-down">
                                <div className="button button5" data-text="Upload Document">
                                    <span>Upload Document</span>
                                </div>
                            </div>
                            <div data-aos="fade-down">
                                <div className="button button6" data-text="Pricing List">
                                    <span>Pricing List</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ====================================== Section Five ===================================== --> */}
            <section className="section-five">
                <div className="container position-relative">
                    <div className="section-five-header-srvices" data-aos="fade-down">
                        <h2 className="section-heading-text our-servicestext-main" data-aos="fade-down">Our<span> Content Write</span> Services
                        </h2>
                        <p className="section-sub-text pharetra" data-aos="fade-down">Pharetra elementum risus quam et adipiscing ac tempor. Donec gravida sagittis elit ullamcorper sed phasellus tincidunt velit ultricies commodo.</p>
                    </div>
                    <div className="row section-five-row">
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-up">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter1} alt="WebCopywriter1" />
                                <h3 onClick={() => navigate("/ServicesDetails1")}>Web Copywriter</h3>
                                <p>Scelerisque lobortis cras et varius amet odio justo lectus ac. Faucibus eget nam tincidunt convallis.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails1")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-down">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter2} alt="WebCopywriter2" />
                                <h3 onClick={() => navigate("/ServicesDetails2")}>Brochure Copywriter</h3>
                                <p>Tincidunt enim nunc augue facilisis vulputate tortor pharetra orci. Commodo tortor.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails2")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-up">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter3} alt="WebCopywriter3" />
                                <h3 onClick={() => navigate("/ServicesDetails3")}>Digital Copywriting</h3>
                                <p>Enim habitasse pretium interdum fermentum et sagittis et. Ut nibh nulla sed a ante augue.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails3")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-down">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter4} alt="WebCopywriter4" />
                                <h3 onClick={() => navigate("/ServicesDetails1")}>Email Copywriting</h3>
                                <p>In sed eu sed nunc posuere aliquam at lectus amet. Lacus sapien lacus duis orci.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails1")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-up">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter5} alt="WebCopywriter5" />
                                <h3 onClick={() => navigate("/ServicesDetails2")}>Blog Content Writer</h3>
                                <p>Scelerisque lobortis cras et varius amet odio justo lectus ac. Faucibus eget nam tincidunt convallis.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails2")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-down">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter6} alt="WebCopywriter6" />
                                <h3 onClick={() => navigate("/ServicesDetails3")}>Press Release Writer</h3>
                                <p>Tincidunt enim nunc augue facilisis vulputate tortor pharetra orci. Commodo tortor.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails3")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-up">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter7} alt="WebCopywriter7" />
                                <h3 onClick={() => navigate("/ServicesDetails1")}>Video Script Writer</h3>
                                <p>Enim habitasse pretium interdum fermentum et sagittis et. Ut nibh nulla sed a ante augue.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails1")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-6" data-aos="fade-down">
                            <div className="contentWriter-Services-box">
                                <img className="WebCopywriter-svg" src={WebCopywriter8} alt="WebCopywriter8" />
                                <h3 onClick={() => navigate("/ServicesDetails2")}>Content Marketing</h3>
                                <p>In sed eu sed nunc posuere aliquam at lectus amet. Lacus sapien lacus duis orci.</p>
                                <div className="services-more-btn-main">
                                    <div onClick={() => navigate("/ServicesDetails2")} className="services-more-btn">
                                        <img src={MoreServicesBtn} alt="more-services-btn" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ====================================== Section Six ===================================== --> */}
            <section className="section-six overflow-hidden" id="orderNow">
                <div className="container">
                    <div className="row working-process-row">
                        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12">
                            <h2 className="section-heading-text" data-aos="fade-down"> Our <span>Working</span> Process</h2>
                            <p className="section-sub-text facilisi" data-aos="fade-down">Hendrerit facilisi habitasse arcu urna
                                bibendum. Cursus in mattis nunc pretium amet dignissim.</p>
                            <div className="working-process-svg-main working-process-svg-main1" data-aos="fade-up">
                                <div><img src={WorkingProcessSvg1} alt="working-process-svg1" /></div>
                                <div>
                                    <h3 className="seo-optimized get-started">Get Started</h3>
                                    <p className="content-text get-started-sub">Tempor ullamcorper id diam vestibulum suspendisse viverra ac proin et urna.</p>
                                </div>
                            </div>
                            <div className="working-process-svg-main working-process-svg-main-center" data-aos="fade-up">
                                <div>
                                    <img src={WorkingProcessSvg2} alt="working-process-svg2" />
                                </div>
                                <div>
                                    <h3 className="seo-optimized get-started">Requirement Gathering</h3>
                                    <p className="content-text get-started-sub">Gravida egestas sit nisi nulla laoreet non sit
                                        enim. Elementum enim ornare a ipsum scelerisque.</p>
                                </div>
                            </div>
                            <div className="working-process-svg-main" data-aos="fade-up">
                                <div>
                                    <img src={WorkingProcessSvg3} alt="working-process-svg3" />
                                </div>
                                <div>
                                    <h3 className="seo-optimized get-started">Final Approval</h3>
                                    <p className="content-text get-started-sub">Bibendum sit massa gravida justo id nulla enim
                                        pretium adipiscing fringilla suscipit.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 section-six-col2 overflow-hidden">
                            <div className="CustomizeOrderBox">
                                <h2 className="section-heading-text customize-order-text"><span>Customize</span> Order</h2>
                                <h3 className="word-count-text">Word Count:</h3>
                                <div className="button-increment-decrement-main">
                                    <button id="decrement" onClick={handleDecrement1} className="button-increment-decrement">
                                        <img src={SubstractionSvg} alt="substraction-svg" />
                                    </button>
                                    <span id="number" className="number">{number1}</span>
                                    <button id="increment" onClick={handleIncrement1} className="button-increment-decrement">
                                        <img src={AdditionSvg} alt="addition-svg" />
                                    </button>
                                </div>
                                <h3 className="word-count-text">Number of Pages:</h3>
                                <div className="button-increment-decrement-main">
                                    <button id="decrement2" onClick={handleDecrement2} className="button-increment-decrement">
                                        <img src={SubstractionSvg} alt="substraction-svg" />
                                    </button>
                                    <span id="number2" className="number">{number2}</span>
                                    <button id="increment2" onClick={handleIncrement2} className="button-increment-decrement">
                                        <img src={AdditionSvg} alt="addition-svg" />
                                    </button>
                                </div>
                                <h3 className="word-count-text">Your Email:</h3>
                                <div className="button-increment-decrement-main mb-0">
                                    <input type="text" placeholder="Email Address" name='EntEmail' />
                                </div>
                            </div>
                            <div className="order-total-box-main">
                                <div>
                                    <p>Order Total:</p>
                                    <p className="amount">${updateTotal()}</p>
                                </div>
                                <div>
                                    <div className="button" data-text="Order Now">
                                        <span>Order Now</span>
                                    </div>
                                </div>
                            </div>
                            <img className="working-process-woman" src={WorkingProcessWoman} alt="working-process-woman" data-aos="fade-left" />
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ====================================== Section Seven ===================================== --> */}
            <section className="section-seven">
                <div className="container">
                    <div className="row section-seven-row">
                        <div className="col-xxl-6 col-xl-6 col-lg-12">
                            <div className="woman-img3-main">
                                <img className="woman-img3" src={WomanImg3} alt="woman-img3"
                                    data-aos="fade-up" />
                                <img className="union" src={Union} alt="Union" data-aos="fade-up" />
                                <div className="worked-box">
                                    <p className="worked-more">Worked with more than 100 people</p>
                                    <div className="client-img-main position-relative">
                                        <img className="client-img client-img1" src={ClientsImg1} alt="clients-img1" />
                                        <img className="client-img client-img2" src={ClientsImg2} alt="clients-img2" />
                                        <img className="client-img client-img3" src={ClientsImg3} alt="clients-img3" />
                                        <img className="client-img client-img4" src={ClientsImg4} alt="clients-img4" />
                                        <p className="worked-more worked-more2"> 100+ Clients</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-6 col-xl-6 col-lg-12">
                            <h2 className="section-heading-text" data-aos="fade-up"> Content <span>That Walks,</span> Talks &
                                Sells For You.</h2>
                            <p className="section-sub-text arcu" data-aos="fade-up">Sed faucibus velit arcu in quis a. Sit
                                ornare et dignissim in sit enim. Cras eget vitae aenean dolor orci sagittis proin porttitor.
                                Tincidunt parturient viverra id turpis aliquam in massa.</p>
                            <ul className="why-choose-list" data-aos="fade-up">
                                <li>We Create High Quality Content.</li>
                                <li>We Focus on Quantity & Well Organize Content.</li>
                                <li>We Deliver On Time.</li>
                            </ul>
                            <div className="Sample-content-btn-main" data-aos="fade-up">
                                <div className="button" data-text="Get Your Free Sample Content">
                                    <span>Get Your Free Sample Content</span>
                                </div>
                            </div>
                            <div className="happyclient-main" data-aos="fade-up">
                                <div className="happyclient-sub">
                                    <img src={SellsIcon1} alt="sells-icon1" />
                                    <div>
                                        <h3>150</h3>
                                        <p>CLIENTS</p>
                                    </div>
                                </div>
                                <div className="happyclient-sub">
                                    <img src={SellsIcon2} alt="sells-icon2" />
                                    <div>
                                        <h3>64</h3>
                                        <p>COUNTRY</p>
                                    </div>
                                </div>
                                <div className="happyclient-sub">
                                    <img src={SellsIcon3} alt="sells-icon3" />
                                    <div>
                                        <h3>98%</h3>
                                        <p>SATISFACTION</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ====================================== Section Eight ===================================== --> */}
            <section className="section-eight">
                <div className="container">
                    <h2 className="section-heading-text latestProjects-heading" data-aos="fade-up">My <span>Latest</span>
                        Projects</h2>
                    <p className="section-sub-text pharetra urna" data-aos="fade-up">Hendrerit facilisi habitasse arcu urna
                        bibendum. Cursus in mattis nunc pretium amet dignissim.</p>
                </div>
                <div className="swiper-wrapper overflow-hidden">
                    <Swiper
                        className="projectSwiper"
                        spaceBetween={30}
                        loop={true}
                        speed={1600}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            991: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                            575: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                            320: {
                                slidesPerView: 2,
                                spaceBetween: 12,
                                centeredSlides: true,
                            },
                        }}
                        modules={[Autoplay]}
                    >
                        <SwiperSlide>
                            <div className="swiper-slide projectSwiper-slide" onClick={() => navigate("/ProjectDetails1")}>
                                <div className="pro-img-slider-main cs_card cs_style_1">
                                    <div className="cs_card_thumb overflow-hidden position-relative">
                                        <img src={LatestProjectImg1} alt="latest-project-img1" />
                                        <img src={LatestProjectImg1} alt="latest-project-img1" />
                                    </div>
                                    <h2>Homely Real Estate</h2>
                                    <h3>Web Copy Writer</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="swiper-slide projectSwiper-slide" onClick={() => navigate("/ProjectDetails2")}>
                                <div className="pro-img-slider-main cs_card cs_style_1">
                                    <div className="cs_card_thumb overflow-hidden position-relative">
                                        <img src={LatestProjectImg2} alt="latest-project-img2" />
                                        <img src={LatestProjectImg2} alt="latest-project-img2" />
                                    </div>
                                    <h2>Crypti App</h2>
                                    <h3>Video Script Writer</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="swiper-slide projectSwiper-slide" onClick={() => navigate("/ProjectDetails3")}>
                                <div className="pro-img-slider-main cs_card cs_style_1">
                                    <div className="cs_card_thumb overflow-hidden position-relative">
                                        <img src={LatestProjectImg3} alt="latest-project-img3" />
                                        <img src={LatestProjectImg3} alt="latest-project-img3" />
                                    </div>
                                    <h2>24Times News</h2>
                                    <h3>Blog Content Writer</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="swiper-slide projectSwiper-slide" onClick={() => navigate("/ProjectDetails1")}>
                                <div className="pro-img-slider-main cs_card cs_style_1">
                                    <div className="cs_card_thumb overflow-hidden position-relative">
                                        <img src={LatestProjectImg4} alt="latest-project-img4" />
                                        <img src={LatestProjectImg4} alt="latest-project-img4" />
                                    </div>
                                    <h2>Mobiza Mobile</h2>
                                    <h3>Digital Copy Writer</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="swiper-slide projectSwiper-slide" onClick={() => navigate("/ProjectDetails2")}>
                                <div className="pro-img-slider-main cs_card cs_style_1">
                                    <div className="cs_card_thumb overflow-hidden position-relative">
                                        <img src={LatestProjectImg5} alt="latest-project-img5" />
                                        <img src={LatestProjectImg5} alt="latest-project-img5" />
                                    </div>
                                    <h2>Jecky Grocery</h2>
                                    <h3>Brochure Copy Writer</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="swiper-slide projectSwiper-slide" onClick={() => navigate("/ProjectDetails3")}>
                                <div className="pro-img-slider-main cs_card cs_style_1">
                                    <div className="cs_card_thumb overflow-hidden position-relative">
                                        <img src={LatestProjectImg6} alt="latest-project-img6" />
                                        <img src={LatestProjectImg6} alt="latest-project-img6" />
                                    </div>
                                    <h2>Technical Writing</h2>
                                    <h3>Fluency</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="swiper-slide projectSwiper-slide" onClick={() => navigate("/ProjectDetails1")}>
                                <div className="pro-img-slider-main cs_card cs_style_1">
                                    <div className="cs_card_thumb overflow-hidden position-relative">
                                        <img src={LatestProjectImg7} alt="latest-project-img7" />
                                        <img src={LatestProjectImg7} alt="latest-project-img7" />
                                    </div>
                                    <h2>Blogging SEO</h2>
                                    <h3>Writer</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
            {/* <!-- ====================================== Section Nine ===================================== --> */}
            <ClientsSaySlider />
            {/* <!-- ====================================== Section Ten ===================================== --> */}
            <LatestBlog />
            <Footer />
        </div>
    )
}
export default Home