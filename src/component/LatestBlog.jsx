import React from 'react'
import BlogImg1 from "../assets/images/home/blog-img1.jpg"
import BlogImg2 from "../assets/images/home/blog-img2.jpg"
import BlogImg3 from "../assets/images/home/blog-img3.jpg"
import { useNavigate } from 'react-router-dom'

const LatestBlog = () => {
    const navigate = useNavigate()
    return (
        <>
            {/* <!-- ====================================== Section Ten ===================================== --> */}
            <section className="section-ten-blog">
                <div className="container">
                    <h2 className="section-heading-text latestProjects-heading p-0" data-aos="fade-up">Latest <span>News &
                        Blogs</span></h2>
                    <div className="row home-blog-row">
                        <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6 blog-col" data-aos="fade-up" onClick={() => navigate("/BlogDetails1")}>
                            <div className="img-blog-content-mix position-relative">
                                <h2 className="tips">Content Tips</h2>
                                <img className="blog-img" src={BlogImg1} alt="blog-img1" />
                            </div>
                            <h3 className="blog-text">How do you improve your content writing skills?</h3>
                            <p className="blog-sub-text">Amet a est nisi nisl blandit. Ullamcorper odio eu dui lectus tellus
                                ultricies pellentesque.
                            </p>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6 blog-col" data-aos="fade-up" onClick={() => navigate("/BlogDetails2")}>
                            <div className="img-blog-content-mix position-relative">
                                <h2 className="tips">Content Tips</h2>
                                <img className="blog-img" src={BlogImg2} alt="blog-img2" />
                            </div>
                            <h3 className="blog-text">Do you want to become an professional writer?</h3>
                            <p className="blog-sub-text">Lacinia justo nulla id elit. Vel mi tellus vitae nulla viverra
                                tellus a nulla nam sit tincidunt.
                            </p>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6 blog-col" data-aos="fade-up" onClick={() => navigate("/BlogDetails3")}>
                            <div className="img-blog-content-mix position-relative">
                                <h2 className="tips">Content Tips</h2>
                                <img className="blog-img" src={BlogImg3} alt="blog-img3" />
                            </div>
                            <h3 className="blog-text">Strengthen the foundations to scale to your skills</h3>
                            <p className="blog-sub-text">Euismod suspendisse elit eu iaculis tincidunt aliquam in rutrum
                                arcu et faucibus.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default LatestBlog