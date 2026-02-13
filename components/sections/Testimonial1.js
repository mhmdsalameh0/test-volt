'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    speed: 1500,
    loop: true,
    autoplay: {
        delay: 1500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".dot-2",
        clickable: true,
    },
}

export default function Testimonial1() {
    return (
        <>
            <section className="testimonial-section section-padding fix">
                <div className="container">
                    <div className="testimonial-wrapper">
                        <div className="swiper testimonial-slider">
                            <Swiper {...swiperOptions} className="swiper-wrapper">
                                <SwiperSlide>
                                    <div className="testimonial-items">
                                        
                                        <div className="testimonial-content">
                                            <div className="section-title">
                                                <span>Testimonials</span>
                                                <h2>What’s Clients Say </h2>
                                            </div>
                                            <p className="mt-3 mt-md-0">
                                              Handling a 4000A main bus bar installation is a massive technical challenge. Voltware delivered our synchronization panels flawlessly and on schedule. It’s rare to find this level of engineering precision in the region
                                            </p>
                                            <div className="author-details">
                                                <h5>Project Director</h5>
                                                <span>PETCO (Kab Elias)</span>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="testimonial-items">
                                        
                                        <div className="testimonial-content">
                                            <div className="section-title">
                                                <span>Testimonials</span>
                                                <h2>What’s Clients Say </h2>
                                            </div>
                                            <p className="mt-3 mt-md-0">
                                               We needed a partner who could bring international safety standards to our refinery in Cameroon. Voltware’s certified Eaton panels gave us the exact quality assurance and reliability we demanded
                                            </p>
                                            <div className="author-details">
                                                <h5>Operations Manager</h5>
                                                <span>SRM - Maya & Cie (Cameroon)</span>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="testimonial-items">
                                        
                                        <div className="testimonial-content">
                                            <div className="section-title">
                                                <span>Testimonials</span>
                                                <h2>What’s Clients Say </h2>
                                            </div>
                                            <p className="mt-3 mt-md-0">
                                               For the Red Cross, power resilience isn't a luxury; it's a necessity. The team installed our ATS units with zero disruption to our operations. Their professionalism gives us total peace of mind</p>
                                            <div className="author-details">
                                                <h5>Logistics Coordinator</h5>
                                                <span>Lebanese Red Cross</span>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="testimonial-items">
                                        
                                        <div className="testimonial-content">
                                            <div className="section-title">
                                                <span>Testimonials</span>
                                                <h2>What’s Clients Say </h2>
                                            </div>
                                            <p className="mt-3 mt-md-0">
                                                Upgrading power systems for a central bank requires absolute trust and competence. Voltware executed the project meticulously, proving they truly understand high-stakes power management
                                            </p>
                                            <div className="author-details">
                                                <h5>Head of Maintenance</h5>
                                                <span>Banque Du Liban</span>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                        <div className="swiper-dot-2">
                            <div className="dot-2" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

