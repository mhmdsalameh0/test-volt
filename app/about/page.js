
import CounterUp from "@/components/elements/CounterUp"
import Layout from "@/components/layout/Layout"
import BrandSlider1 from "@/components/slider/BrandSlider1"
import Project1 from "@/components/sections/Project1"
import Marque2 from "@/components/sections/Marque2"
import Link from "next/link"
export default function About() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="About Us">
                <div>
                    <section className="about-section section-padding fix bg-cover" style={{ backgroundImage: 'url("assets/img/service/service-bg-2.jpg")' }}>
                        <div className="container">
                            <div className="about-wrapper style-2">
                                <div className="row">
                                    <div className="col-lg-6">
                                        <div className="about-image-items">
                                            <div className="circle-shape">
                                                <img src="/assets/img/about/circle.png" alt="shape-img" />
                                            </div>
                                            <div className="counter-shape float-bob-y">
                                                <div className="icon">
                                                    <img src="/assets/img/about/icon-1.svg" alt="icon-img" />
                                                </div>
                                                <div className="content">
                                                    <h3><CounterUp count={25} />Years</h3>
                                                    <p>Of Experience</p>
                                                </div>
                                            </div>
                                            <div className="about-image-1 bg-cover wow fadeInLeft" data-wow-delay=".3s" style={{ backgroundImage: 'url("assets/img/about/03.png")' }}>
                                                <div className="about-image-2 wow fadeInUp" data-wow-delay=".5s">
                                                    <img src="/assets/img/about/04.jpg" alt="about-img" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mt-4 mt-lg-0">
                                        <div className="about-content">
                                            <div className="section-title">
                                                <span className="wow fadeInUp">ABOUT VOLTWARE</span>
                                                <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                                    We Provide Complete Power Solutions Complying with<span>International Standards</span>
                                                </h2>
                                            </div>
                                            <p className="mt-3 mt-md-0 wow fadeInUp" data-wow-delay=".5s">
                                                Our team tailors the ideal solution to your application within commercial and industrial sectors We invest our technical knowledge to ensure high-quality, safe  systems and competitive budgets.
                                            </p>
                                            <div className="about-icon-items">
                                                <div className="icon-items wow fadeInUp" data-wow-delay=".7s">
                                                    <div className="icon">
                                                        <img src="/assets/img/about/icon-4.svg" alt="icon-img" />
                                                    </div>
                                                    <div className="content">
                                                        <h4>Value Engineering</h4>
                                                        <p>
                                                            Optimizing designs to reduce construction costs and increase system lifecycle.
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="icon-items wow fadeInUp" data-wow-delay=".9s">
                                                    <div className="icon">
                                                        <img src="/assets/img/about/icon-5.svg" alt="icon-img" />
                                                    </div>
                                                    <div className="content">
                                                        <h4>System &amp; Setup</h4>
                                                        <p>
                                                           Meeting tight deadlines with full testing, monitoring, and minimal disruption.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="about-author">
                                                <div className="about-button wow fadeInUp" data-wow-delay=".5s">
                                                    <Link href="/about" className="theme-btn">
                                                        Explore More
                                                        <i className="fa-solid fa-arrow-right-long" />
                                                    </Link>
                                                </div>
                                                <div className="author-image wow fadeInUp" data-wow-delay=".7s">
                                                    <img src="/assets/img/about/author.png" alt="author-img" />
                                                    <div className="content">
                                                        <h6>Ashraf Yehia</h6>
                                                        <p>Managing Director</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Offer Section Start */}
                    <section className="offer-section fix section-bg-2 section-padding">
                        <div className="line-shape">
                            <img src="/assets/img/team/line-shape.png" alt="shape-img" />
                        </div>
                        <div className="mask-shape">
                            <img src="/assets/img/team/mask-shape.png" alt="shape-img" />
                        </div>
                        <div className="container">
                            <div className="section-title text-center">
                                <span className="wow fadeInUp">OUR SOLUTIONS</span>
                                <h2 className="text-white wow fadeInUp" data-wow-delay=".3s">
                                    Ingenious Power Solutions Complying <br /> International Standards
                                </h2>
                            </div>
                            <div className="row">
                                <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6 wow fadeInUp" data-wow-delay=".2s">
                                    <div className="offer-items">
                                        <div className="shape-top">
                                            <img src="/assets/img/shape/offer-top.png" alt="shape-img" />
                                        </div>
                                        <div className="shape-bottom">
                                            <img src="/assets/img/shape/offer-bottom.png" alt="shape-img" />
                                        </div>
                                        <div className="icon">
                                            <i className="fa-solid fa-bolt" />
                                        </div>
                                        <div className="content">
                                            <h5>LV Solutions</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6 wow fadeInUp" data-wow-delay=".4s">
                                    <div className="offer-items">
                                        <div className="shape-top">
                                            <img src="/assets/img/shape/offer-top.png" alt="shape-img" />
                                        </div>
                                        <div className="shape-bottom">
                                            <img src="/assets/img/shape/offer-bottom.png" alt="shape-img" />
                                        </div>
                                        <div className="icon">
                                            <i className="fa-solid fa-plug" />
                                        </div>
                                        <div className="content">
                                            <h5>MV Solutions</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6 wow fadeInUp" data-wow-delay=".6s">
                                    <div className="offer-items active">
                                        <div className="shape-top">
                                            <img src="/assets/img/shape/offer-top.png" alt="shape-img" />
                                        </div>
                                        <div className="shape-bottom">
                                            <img src="/assets/img/shape/offer-bottom.png" alt="shape-img" />
                                        </div>
                                        <div className="icon">
                                            <i className="fa-solid fa-solar-panel" />
                                        </div>
                                        <div className="content">
                                            <h5>Microgrid</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6 wow fadeInUp" data-wow-delay=".8s">
                                    <div className="offer-items">
                                        <div className="shape-top">
                                            <img src="/assets/img/shape/offer-top.png" alt="shape-img" />
                                        </div>
                                        <div className="shape-bottom">
                                            <img src="/assets/img/shape/offer-bottom.png" alt="shape-img" />
                                        </div>
                                        <div className="icon">
                                            <i className="fa-solid fa-network-wired" />
                                        </div>
                                        <div className="content">
                                            <h5>Power Management</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6 wow fadeInUp" data-wow-delay=".9s">
                                    <div className="offer-items">
                                        <div className="shape-top">
                                            <img src="/assets/img/shape/offer-top.png" alt="shape-img" />
                                        </div>
                                        <div className="shape-bottom">
                                            <img src="/assets/img/shape/offer-bottom.png" alt="shape-img" />
                                        </div>
                                        <div className="icon">
                                            <i className="fa-solid fa-gas-pump" />
                                        </div>
                                        <div className="content">
                                            <h5>Fuel Systems</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6 wow fadeInUp" data-wow-delay=".9s">
                                    <div className="offer-items">
                                        <div className="shape-top">
                                            <img src="/assets/img/shape/offer-top.png" alt="shape-img" />
                                        </div>
                                        <div className="shape-bottom">
                                            <img src="/assets/img/shape/offer-bottom.png" alt="shape-img" />
                                        </div>
                                        <div className="icon">
                                            <i className="fa-solid fa-gear" />
                                        </div>
                                        <div className="content">
                                            <h5>Services</h5>
                                            
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Project Section Start */}
                    <Project1 />
                    {/*<< Marque Section Start >>*/}
                    <Marque2 />
                    {/* Brand Section Start */}
                    <div className="brand-section fix section-padding pt-0 about-brand-section">
                        <div className="container">
                            <div className="brand-wrapper">
                                <h6 className="text-center wow fadeInUp" data-wow-delay=".3s">50+ Brands Trust Us</h6>
                                <BrandSlider1 />
                            </div>
                        </div>
                    </div>
                </div>

            </Layout>
        </>
    )
}

