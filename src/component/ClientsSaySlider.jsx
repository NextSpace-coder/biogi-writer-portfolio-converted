import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import RatingStar from "../assets/images/svg/rating-star.svg"
import CottSvg from "../assets/images/svg/cott-svg.svg"

const ClientsSaySlider = () => {
    return (
        <>
            {/* <!-- ====================================== Section Nine ===================================== --> */}
            <section className="section-nine">
                <div className="container">
                    <div className="section-nine-bg position-relative">
                        <h2 className="section-heading-text latestProjects-heading" data-aos="fade-up">What My
                            <span> Clients</span> Say
                        </h2>
                        <p className="section-sub-text pharetra urna" data-aos="fade-up">Ac quis pretium consectetur urna dolor.
                            Cursus et amet neque ullamcorper. Cursus tempus accumsan eu nibh.</p>
                        <div className="swiper-wrapper  clientSaySwiper-wrapper">
                            <Swiper
                                className="clientSaySwiper"
                                slidesPerView={3}
                                spaceBetween={30}
                                loop={true}
                                speed={1600}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                }}
                                pagination={{
                                    el: '.swiper-pagination',
                                    clickable: true,
                                }}
                                breakpoints={{
                                    991: {
                                        slidesPerView: 3,
                                        spaceBetween: 20,
                                    },
                                    767: {
                                        slidesPerView: 2,
                                        spaceBetween: 20,
                                    },
                                    320: {
                                        slidesPerView: 1,
                                        spaceBetween: 12,
                                        centeredSlides: true,
                                    },
                                }}
                                modules={[Pagination, Autoplay]}
                            >
                                <SwiperSlide>
                                    <div className="swiper-slide clientSaySwiper-slide">
                                        <img src={RatingStar} alt="rating-star" />
                                        <h3 className="great">Great Content Service</h3>
                                        <p className="nisl">Amet a est nisi nisl blandit. Ullamcorper odio eu dui lectus tellus
                                            ultricies pellentesque. Tortor condimentum quam enim in amet habitant vulputate
                                            aliquet.</p>
                                        <div className="cotte-main">
                                            <div>
                                                <h4 className="great Tom">Tom Hedge</h4>
                                                <p className="nisl client-date">25 Dec 2025</p>
                                            </div>
                                            <img src={CottSvg} alt="cott-svg" />
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="swiper-slide clientSaySwiper-slide">
                                        <img src={RatingStar} alt="rating-star" />
                                        <h3 className="great">Love Content Strategy 😍</h3>
                                        <p className="nisl">Neque auctor arcu morbi a nunc magna ultricies tellus egestas. Cursus et
                                            sed dapibus tempor sollicitudin id eget mauris sed imperdiet morbi.</p>
                                        <div className="cotte-main">
                                            <div>
                                                <h4 className="great Tom">Jemmy Smith</h4>
                                                <p className="nisl client-date">20 Dec 2025</p>
                                            </div>
                                            <img src={CottSvg} alt="cott-svg" />
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="swiper-slide clientSaySwiper-slide">
                                        <img src={RatingStar} alt="rating-star" />
                                        <h3 className="great">Awesome Freelancer 👍</h3>
                                        <p className="nisl">Et scelerisque ornare arcu sit maecenas in scelerisque interdum id.
                                            Vitae mattis in ultrices quis nisi fermentum nullam. Mattis non sed feugiat proin
                                            amet.</p>
                                        <div className="cotte-main">
                                            <div>
                                                <h4 className="great Tom">Maria Anderson</h4>
                                                <p className="nisl client-date">18 Dec 2025</p>
                                            </div>
                                            <img src={CottSvg} alt="cott-svg" />
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="swiper-slide clientSaySwiper-slide">
                                        <img src={RatingStar} alt="rating-star" />
                                        <h3 className="great">Best Content Strategy 😍</h3>
                                        <p className="nisl">Neque auctor arcu morbi a nunc magna ultricies tellus egestas. Cursus et
                                            sed dapibus tempor sollicitudin id eget mauris sed imperdiet morbi.</p>
                                        <div className="cotte-main">
                                            <div>
                                                <h4 className="great Tom">Stock Hedge</h4>
                                                <p className="nisl client-date">20 Jan 2025</p>
                                            </div>
                                            <img src={CottSvg} alt="cott-svg" />
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                            <div className="swiper-pagination btn-pagination"></div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ClientsSaySlider