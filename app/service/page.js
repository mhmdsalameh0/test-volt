

import Accordion1 from "@/components/elements/Accordion1"
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function Service() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Services">
                <div>
                    <section className="service-section fix section-padding">
                        <div className="container">
                            <div className="section-title text-center">
                                <span className="wow fadeInUp">OUR SERVICES</span>
                                <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                    We Provide the Best Quality
                                </h2>
                            </div>
                            <div className="service-wrapper mb-0">
                                <div className="row">
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                        <div className="service-box-items box-shadow">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-1.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                        Design
                                                    </Link>
                                                </h4>
                                                <p>
                                                   Meticulous planning using the latest software to accommodate site restrictions and applications.
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    Microgrid Solutions
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                        <div className="service-box-items box-shadow active">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-2.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                       Microgrid Solutions
                                                    </Link>
                                                </h4>
                                                <p>
                                                    Operate within the utility grid or independently
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    read More
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                                        <div className="service-box-items box-shadow">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-3.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                        Installation & Commissioning
                                                    </Link>
                                                </h4>
                                                <p>
                                                  Full installation, testing, and monitoring services.
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    read More
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".9s">
                                        <div className="service-box-items box-shadow">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-4.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                        Maintenance
                                                    </Link>
                                                </h4>
                                                <p>
                                                   Complete maintenance programs and documentation
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    read More
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                        <div className="service-box-items box-shadow">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-10.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                        LV Solutions
                                                    </Link>
                                                </h4>
                                                <p>
                                                    Comprehensive Low Voltage systems and switchboards.
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    read More
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                        <div className="service-box-items box-shadow">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-11.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                       MV Solutions
                                                    </Link>
                                                </h4>
                                                <p>
                                                   Switchgears and transformers up to 36 KV.
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    read More
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                                        <div className="service-box-items box-shadow">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-12.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                      Power Management
                                                    </Link>
                                                </h4>
                                                <p>
                                                   Advanced SCADA and fuel management systems.
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    read More
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".9s">
                                        <div className="service-box-items box-shadow">
                                            <div className="icon">
                                                <img src="/assets/img/service/icon/s-icon-13.svg" alt="icon-img" />
                                            </div>
                                            <div className="content">
                                                <h4>
                                                    <Link href="/service-details">
                                                        Value Engineering
                                                    </Link>
                                                </h4>
                                                <p>
                                                    Optimizing designs to reduce operational costs.
                                                </p>
                                                <Link href="/service-details" className="theme-btn-2 mt-3">
                                                    read More
                                                    <i className="fa-solid fa-arrow-right-long" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/*<< Faq Section Start >>*/}
                    <section className="faq-section style-2 fix section-padding">
                        <div className="right-shape">
                            <img src="/assets/img/faq/right-shape.png" alt="shape-img" />
                        </div>
                        <div className="faq-shape-box">
                            <div className="faq-shape">
                                <img src="/assets/img/faq/shape.png" alt="shape-img" />
                            </div>
                        </div>
                        <div className="container">
                            <div className="faq-wrapper">
                                <div className="row g-4">
                                    <div className="col-lg-6 wow fadeInUp" data-wow-delay=".4s">
                                        <div className="faq-image">
                                            <img src="/assets/img/faq/faq.png" alt="faq-img" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="faq-content">
                                            <div className="section-title">
                                                <span className="wow fadeInUp">COMMON QUESTIONS</span>
                                                <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                                    Ensure Power Reliability  &amp; <br /> Operational Efficiency
                                                </h2>
                                            </div>
                                            <div className="faq-accordion mt-4 mt-md-0">
                                                <Accordion1 />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

            </Layout>
        </>
    )
}
