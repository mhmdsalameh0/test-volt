import Link from "next/link"

export default function Footer1() {
    return (
        <>

            <footer className="footer-section">
                <div className="footer-widgets-wrapper footer-bg">
                    <div className="shape-1">
                        <img src="/assets/img/footer-shape-1.png" alt="shape-img" />
                    </div>
                    <div className="shape-2">
                        <img src="/assets/img/footer-shape-2.png" alt="shape-img" />
                    </div>
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <Link onClick={(e) => e.preventDefault()} href="/">
                                            <img src="/assets/img/logo/Volt-logo.png" alt="logo-img" />
                                        </Link>
                                    </div>
                                    <div className="footer-content">
                                        <p>
                                         We provide complete power solutions complying with international specifications. Our team is dedicated to tailoring the ideal system for commercial and industrial applications.
                                        </p>
                                        <div className="social-icon d-flex align-items-center">
                                            <Link onClick={(e) => e.preventDefault()} href="#"><i className="fab fa-facebook-f" /></Link>
                                            <Link onClick={(e) => e.preventDefault()} href="#"><i className="fab fa-twitter" /></Link>
                                            <Link onClick={(e) => e.preventDefault()} href="#"><i className="fa-brands fa-linkedin-in" /></Link>
                                            <Link onClick={(e) => e.preventDefault()} href="#"><i className="fa-brands fa-youtube" /></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Quick Links</h3>
                                    </div>
                                    <ul className="list-area">
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/about"> 
                                                About Voltware
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/service">
                                                
                                                Our Solutions
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/news">
                                                
                                                Certifications
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/faq">
                                                
                                                Projects
                                            </Link>
                                        </li>
                                            <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/faq">
                                               Contact
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Services</h3>
                                    </div>
                                    <ul className="list-area">
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/service">
                                                
                                                Installation
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/service">
                                                
                                                Maintenance
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/service">
                                                
                                                MV Solutions
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/service">
                                                
                                                Microgrids
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={(e) => e.preventDefault()} href="/service">
                                                
                                                SCADA Systems
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".9s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Contact Us</h3>
                                    </div>
                                    <div className="footer-content">
                                        <ul className="contact-info">
                                            <li>
                                                
                                                Lebanon - Saida Ghazieh Costal 
                                            </li>
                                            <li>
                                                
                                                <Link onClick={(e) => e.preventDefault()} href="/tel:2086660112">+961 7 22 00 40</Link>
                                            </li>
                                            <li>
                                                
                                                <Link onClick={(e) => e.preventDefault()} href="/mailto:infotech@gmail.com">info@voltware.net</Link>
                                            </li>
                                        </ul>
                                        <Link onClick={(e) => e.preventDefault()} href="/contact" className="theme-btn hover-white mt-4">
                                            get A Quote
                                            <i className="fa-solid fa-arrow-right-long" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-wrapper d-flex align-items-center justify-content-between">
                            <p className="wow fadeInLeft color-2" data-wow-delay=".3s">
                                © All Copyright {new Date().getFullYear()} by{" "}
                                <Link onClick={(e) => e.preventDefault()} href="/">
                                    <span className="footer-brand-volt">Volt</span>
                                    <span className="footer-brand-ware">Ware</span>
                                </Link>
                            </p>
                            <ul className="footer-menu wow fadeInRight" data-wow-delay=".5s">
                                <li>
                                    <Link onClick={(e) => e.preventDefault()} href="/contact">
                                        Terms &amp; Condition
                                    </Link>
                                </li>
                                <li>
                                    <Link onClick={(e) => e.preventDefault()} href="/contact">
                                        Privacy Policy
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <Link
                        href="#top"
                        id="scrollUp"
                        className="scroll-icon"
                        onClick={(e) => {
                            e.preventDefault()
                            window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                    >
                        <i className="far fa-arrow-up" />
                    </Link>
                </div>
            </footer>

        </>
    )
}
