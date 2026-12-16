import { Column, ContainerRow, InfoList, VideoBanner } from "@/app/components/Sections";
import { Sidebar } from "@/app/components/PageFrame";
import { ArticleCards } from "@/app/components/Catalog";
import Image from "next/image";
import Link from "next/link";
import Carousel from "@/app/components/Carousel";
import Reveal from "@/app/components/Reveal";
export function AlternateHome() {
  return (
    <>
      <section className="page-top page-header-2">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div>
                <h1 className="page-title">Home-7</h1>
              </div>
              <nav aria-label="breadcrumb" className="breadcrumbs-wrap">
                <ul className="breadcrumb">
                  <li className="home">
                    <Link href="/" title="Go to Home Page">
                      <span>Home</span>
                    </Link>
                    <i className="delimiter"></i>
                  </li>
                  <li aria-current="page">Home-7</li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <main id="main" className="column2 column2-right-sidebar wide clearfix">
        <div className="container-fluid">
          <div className="row main-content-wrap">
            <div className="main-content col-lg-9">
              <div id="content">
                <article className="post-2 page type-page hentry">
                  <h2 className="entry-title" style={{ display: "none" }}>
                    Home-7
                  </h2>
                  <span className="vcard" style={{ display: "none" }}>
                    <span className="fn">
                      <Link href="/author/imholdinguk/" rel="author">
                        imholdingUk
                      </Link>
                    </span>
                  </span>
                  <span className="updated" style={{ display: "none" }}>
                    2026-09-13T23:56:21+00:00
                  </span>
                  <div className="page-content">
                    <div className="sections">
                      <div className="section-row layout-row row top-row design-f46b441">
                        <Column className="col-md-12">
                          <p className="rs-p-site-fix"></p>
                          <VideoBanner />
                        </Column>
                      </div>
                      <div className="section-row layout-row top-row p-t-xl pb-5 site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-lg-12 spacing-3f37d67">
                            <Reveal
                              className="section-row layout-row inner-row row spacing-73fd76f"
                              data-appear-animation="fadeInUp"
                              as="div"
                            >
                              <Column className="col-md-12">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd text-uppercase heading-primary type-77a04ed"
                                  as="h2"
                                >
                                  HNI Learning
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-a077afb design-39713dd"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-main-heading">
                                    <h2 style={{ marginBottom: "24px" }}>Learning &amp; Development Architect</h2>
                                  </div>
                                </Reveal>
                                <div className="site-separator">
                                  <div
                                    className="divider spacing-cb10470 block-content_element block-animate_when_almost_visible block-fadeInUp fadeInUp align_center divider-icon-sm divider-solid divider6f69b9e2c221306db426eaf06d97d78b"
                                    style={{ backgroundColor: "#939393", height: "1px", width: "100%" }}
                                  >
                                    <i className="far fa-circle"></i>
                                  </div>
                                </div>
                                <Reveal
                                  className="site-u-heading design-f577d8a design-39713dd spacing-b09c450"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-sub-heading">
                                    <section className="elementor-section elementor-inner-section elementor-element elementor-element-14a0dfe2 elementor-section-boxed elementor-section-height-default">
                                      <div className="elementor-container elementor-column-gap-default">
                                        <div className="elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-7d8fc8a1">
                                          <div className="elementor-widget-wrap elementor-element-populated">
                                            <div className="elementor-element elementor-element-31fe9acb elementor-widget elementor-widget-text-editor">
                                              <div className="elementor-widget-container">
                                                <p>
                                                  HNI has made a name for itself as one of the leading training
                                                  companies in Dubai and the MENA region. To empower businesses and
                                                  organizations around the area, we offer top-notch corporate training
                                                  solutions and human capital development services that are provided in
                                                  both Arabic and English.
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </section>
                                    <p></p>
                                  </div>
                                </Reveal>
                              </Column>
                            </Reveal>
                            <div id="site-carousel-333011756b22b37337b34" className="site-carousel-wrapper IconServ">
                              <div className="site-ultimate-carousel site-carousel-646174186b22b37337b1d">
                                <div className="site-item-wrap">
                                  <div className="stats-block stats-top counterBox design-3565460 spacing-410cf2c">
                                    <div className="stats-desc">
                                      <Reveal
                                        className="stats-number"
                                        style={{ color: "var(--site-primary-color)" }}
                                        data-speed="3"
                                        data-counter-value="300"
                                        data-separator=","
                                        as="div"
                                      >
                                        0
                                      </Reveal>
                                      <div
                                        className="counter_suffix mycust"
                                        style={{ color: "var(--site-tertiary-color)" }}
                                      >
                                        K
                                      </div>
                                      <div className="stats-text" style={{ color: "var(--site-secondary-color)" }}>
                                        Professionals Trained
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="site-item-wrap">
                                  <div className="stats-block stats-top counterBox design-3565460 spacing-410cf2c">
                                    <div className="stats-desc">
                                      <Reveal
                                        className="stats-number"
                                        style={{ color: "var(--site-primary-color)" }}
                                        data-speed="3"
                                        data-counter-value="350"
                                        data-separator=","
                                        as="div"
                                      >
                                        0
                                      </Reveal>
                                      <div
                                        className="counter_suffix mycust"
                                        style={{ color: "var(--site-tertiary-color)" }}
                                      >
                                        +
                                      </div>
                                      <div className="stats-text" style={{ color: "var(--site-secondary-color)" }}>
                                        Satisfied Clients
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="site-item-wrap">
                                  <div className="stats-block stats-top counterBox design-3565460 spacing-410cf2c">
                                    <div className="stats-desc">
                                      <Reveal
                                        className="stats-number"
                                        style={{ color: "var(--site-primary-color)" }}
                                        data-speed="3"
                                        data-counter-value="16"
                                        data-separator=","
                                        as="div"
                                      >
                                        0
                                      </Reveal>
                                      <div className="stats-text" style={{ color: "var(--site-secondary-color)" }}>
                                        Years in Business
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="site-item-wrap">
                                  <div className="stats-block stats-top counterBox design-3565460 spacing-410cf2c">
                                    <div className="stats-desc">
                                      <Reveal
                                        className="stats-number"
                                        style={{ color: "var(--site-primary-color)" }}
                                        data-speed="3"
                                        data-counter-value="4"
                                        data-separator=","
                                        as="div"
                                      >
                                        0
                                      </Reveal>
                                      <div className="stats-text" style={{ color: "var(--site-secondary-color)" }}>
                                        Regional Offices
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="site-item-wrap">
                                  <div className="stats-block stats-top counterBox design-3565460 spacing-410cf2c">
                                    <div className="stats-desc">
                                      <Reveal
                                        className="stats-number"
                                        style={{ color: "var(--site-primary-color)" }}
                                        data-speed="3"
                                        data-counter-value="96"
                                        data-separator=","
                                        as="div"
                                      >
                                        0
                                      </Reveal>
                                      <div
                                        className="counter_suffix mycust"
                                        style={{ color: "var(--site-tertiary-color)" }}
                                      >
                                        %
                                      </div>
                                      <div className="stats-text" style={{ color: "var(--site-secondary-color)" }}>
                                        Returning Clients.
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Reveal
                              className="site-u-heading design-a077afb design-39713dd spacing-22a5d81"
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="400"
                              as="div"
                            >
                              <div className="site-u-main-heading">
                                <h2 style={{ marginBottom: "24px" }}>Trusted by 2000+ L&amp;D Professionals</h2>
                              </div>
                            </Reveal>
                            <Reveal
                              className="site-animation"
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="400"
                              as="div"
                            >
                              <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                                <Link
                                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative design-a896861 ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary"
                                  style={{ fontSize: "0.95em", fontWeight: "600", padding: "16.5px 49px" }}
                                  href="/get-in-touch/"
                                  title="Services"
                                >
                                  <span className="btn-text" data-text="Request a Proposal">
                                    Request a Proposal
                                  </span>
                                  <i className="ui-btn3-icon fas fa-arrow-right"></i>
                                </Link>
                              </div>
                            </Reveal>
                          </Column>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row top-row spacing-ee5f0d9 section-row-has-fill site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-md-12">
                            <Carousel
                              className="site-gallery has-ccols ccols-2 ccols-md-3 ccols-lg-4 design-fdb77e2 site-carousel owl-carousel align-items-center"
                              options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 2 }}
                            >
                              <figure>
                                <Image
                                  width="200"
                                  height="117"
                                  src="/media/2025/03/1.png"
                                  className="attachment-full size-full"
                                  alt=""
                                  unoptimized
                                />
                              </figure>
                              <figure>
                                <Image
                                  width="200"
                                  height="117"
                                  src="/media/2025/03/3.png"
                                  className="attachment-full size-full"
                                  alt=""
                                  unoptimized
                                />
                              </figure>
                              <figure>
                                <Image
                                  width="200"
                                  height="117"
                                  src="/media/2025/03/2.png"
                                  className="attachment-full size-full"
                                  alt=""
                                  unoptimized
                                />
                              </figure>
                              <figure>
                                <Image
                                  width="200"
                                  height="117"
                                  src="/media/2025/03/4-1.png"
                                  className="attachment-full size-full"
                                  alt=""
                                  unoptimized
                                />
                              </figure>
                            </Carousel>
                          </Column>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row top-row p-t-xxl pb-5 fixed_background overlay spacing-a8059fc section-row-has-fill site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-lg-12 spacing-3f37d67">
                            <Reveal
                              className="section-row layout-row inner-row row spacing-8fa8792"
                              data-appear-animation="fadeInUp"
                              as="div"
                            >
                              <Column className="col-md-12">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd text-uppercase type-d8ec9bf"
                                  as="h2"
                                >
                                  HNI Services
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-fe1cec7 design-39713dd"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-main-heading">
                                    <h2 style={{ color: "var(--site-light-color)", marginBottom: "24px" }}>
                                      Explore our Services
                                    </h2>
                                  </div>
                                </Reveal>
                                <div className="site-separator">
                                  <hr
                                    className="separator-line spacing-1ccfa90 block-content_element align_center solid"
                                    style={{ backgroundColor: "#bb2774", height: "1px", width: "10%" }}
                                  />
                                </div>
                                <Reveal
                                  className="site-u-heading ml-auto mr-auto m-b-xxl pb-2 design-a3021ed design-39713dd"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-sub-heading" style={{ color: "var(--site-light-color)" }}>
                                    HNI specializes in designing, developing, and delivering customized L&amp;D and
                                    corporate training solutions tailored to your organization’s specific needs. Through
                                    interactive, future-ready learning materials and practical approaches, we create
                                    engaging learning experiences that support meaningful development across your
                                    workforce.
                                  </div>
                                </Reveal>
                              </Column>
                            </Reveal>
                            <Carousel
                              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-3 ccols-lg-2 ccols-md-1 ccols-sm-1 ccols-1 IconServ stage-margin design-b1f81bd nav-pos-outside rounded-nav show-nav-hover"
                              options={{
                                stagePadding: 30,
                                margin: 10,
                                autoplayTimeout: 5000,
                                items: 3,
                                xl: 3,
                                lg: 2,
                                md: 1,
                                sm: 1,
                                xs: 1,
                                nav: true,
                                dots: true,
                              }}
                            >
                              <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                                <div className="site-sicon-top">
                                  <div
                                    className="site-just-icon-wrapper site-sicon-img site-icon-e6361d40f601a5dfd092c462392df217 site-u-circle"
                                    style={{
                                      background: "var(--site-tertiary-color)",
                                      fontSize: "48px",
                                      marginBottom: "26px",
                                    }}
                                  >
                                    <Image
                                      className="img-icon"
                                      alt="Leadership Development"
                                      src="/media/2025/03/Lead.svg"
                                      width="1"
                                      height="1"
                                      unoptimized
                                    />
                                  </div>
                                </div>
                                <div className="site-sicon-header">
                                  <h3 className="site-sicon-title" style={{ marginBottom: "9px" }}>
                                    Team Building
                                  </h3>
                                  <p>
                                    Strengthen collaboration, trust, and communication within your teams through
                                    immersive team-building experiences designed to improve engagement and workplace
                                    performance.
                                  </p>
                                </div>
                                <div className="site-sicon-description">
                                  <Link
                                    className="btn btn-link btn-outline-primary font-weight-semibold"
                                    href="/service/team-building-retreats/"
                                  >
                                    Learn More<i className="fas fa-angle-right ms-1"></i>
                                  </Link>
                                </div>
                              </div>
                              <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                                <div className="site-sicon-top">
                                  <div
                                    className="site-just-icon-wrapper site-sicon-img site-icon-e6361d40f601a5dfd092c462392df217 site-u-circle"
                                    style={{
                                      background: "var(--site-tertiary-color)",
                                      fontSize: "48px",
                                      marginBottom: "26px",
                                    }}
                                  >
                                    <Image
                                      className="img-icon"
                                      alt=""
                                      src="/media/2025/03/elearning.svg"
                                      width="1"
                                      height="1"
                                      unoptimized
                                    />
                                  </div>
                                </div>
                                <div className="site-sicon-header">
                                  <h3 className="site-sicon-title" style={{ marginBottom: "9px" }}>
                                    E-Learning
                                  </h3>
                                  <p>
                                    Deliver flexible and scalable learning experiences through digital solutions that
                                    help employees develop skills anytime, anywhere, while supporting continuous
                                    organizational growth.
                                  </p>
                                </div>
                                <div className="site-sicon-description">
                                  <Link
                                    className="btn btn-link btn-outline-primary font-weight-semibold"
                                    href="/service/e-learning/"
                                  >
                                    Learn More<i className="fas fa-angle-right ms-1"></i>
                                  </Link>
                                </div>
                              </div>
                              <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                                <div className="site-sicon-top">
                                  <div
                                    className="site-just-icon-wrapper site-sicon-img site-icon-e6361d40f601a5dfd092c462392df217 site-u-circle"
                                    style={{
                                      background: "var(--site-tertiary-color)",
                                      fontSize: "48px",
                                      marginBottom: "26px",
                                    }}
                                  >
                                    <Image
                                      className="img-icon"
                                      alt=""
                                      src="/media/2025/03/hr-3.svg"
                                      width="1"
                                      height="1"
                                      unoptimized
                                    />
                                  </div>
                                </div>
                                <div className="site-sicon-header">
                                  <h3 className="site-sicon-title" style={{ marginBottom: "9px" }}>
                                    Assessment Center
                                  </h3>
                                  <p>
                                    Identify leadership potential, evaluate capabilities, and make informed talent
                                    decisions through structured assessment methods designed around your organization’s
                                    goals.
                                  </p>
                                </div>
                                <div className="site-sicon-description">
                                  <Link
                                    className="btn btn-link btn-outline-primary font-weight-semibold"
                                    href="/service/assessment-centers/"
                                  >
                                    Learn More<i className="fas fa-angle-right ms-1"></i>
                                  </Link>
                                </div>
                              </div>
                              <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                                <div className="site-sicon-top">
                                  <div
                                    className="site-just-icon-wrapper site-sicon-img site-icon-e6361d40f601a5dfd092c462392df217 site-u-circle"
                                    style={{
                                      background: "var(--site-tertiary-color)",
                                      fontSize: "48px",
                                      marginBottom: "26px",
                                    }}
                                  >
                                    <Image
                                      className="img-icon"
                                      alt=""
                                      src="/media/2025/03/Business-essential-signature-programs-copy.png-Retail.png-Services.png-Training-Programs.svg"
                                      width="1"
                                      height="1"
                                      unoptimized
                                    />
                                  </div>
                                </div>
                                <div className="site-sicon-header">
                                  <h3 className="site-sicon-title" style={{ marginBottom: "9px" }}>
                                    L&amp;D Academy
                                  </h3>
                                  <p>
                                    Build long-term organizational capability through customized learning journeys that
                                    develop leaders, managers, and employees with skills aligned with your business
                                    strategy.
                                  </p>
                                </div>
                                <div className="site-sicon-description">
                                  <Link
                                    className="btn btn-link btn-outline-primary font-weight-semibold"
                                    href="/service/ld-academy/"
                                  >
                                    Learn More<i className="fas fa-angle-right ms-1"></i>
                                  </Link>
                                </div>
                              </div>
                              <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                                <div className="site-sicon-top">
                                  <div
                                    className="site-just-icon-wrapper site-sicon-img site-icon-e6361d40f601a5dfd092c462392df217 site-u-circle"
                                    style={{
                                      background: "var(--site-tertiary-color)",
                                      fontSize: "48px",
                                      marginBottom: "26px",
                                    }}
                                  >
                                    <Image
                                      className="img-icon"
                                      alt="Leadership Development"
                                      src="/media/2025/03/Lead.svg"
                                      width="1"
                                      height="1"
                                      unoptimized
                                    />
                                  </div>
                                </div>
                                <div className="site-sicon-header">
                                  <h3 className="site-sicon-title" style={{ marginBottom: "9px" }}>
                                    Coaching
                                  </h3>
                                  <p>
                                    Support leaders and professionals in reaching their full potential through
                                    personalized coaching that enhances self-awareness, decision-making, and
                                    performance.
                                  </p>
                                </div>
                                <div className="site-sicon-description">
                                  <Link
                                    className="btn btn-link btn-outline-primary font-weight-semibold"
                                    href="/service/coaching/"
                                  >
                                    Learn More<i className="fas fa-angle-right ms-1"></i>
                                  </Link>
                                </div>
                              </div>
                              <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                                <div className="site-sicon-top">
                                  <div
                                    className="site-just-icon-wrapper site-sicon-img site-icon-e6361d40f601a5dfd092c462392df217 site-u-circle"
                                    style={{
                                      background: "var(--site-tertiary-color)",
                                      fontSize: "48px",
                                      marginBottom: "26px",
                                    }}
                                  >
                                    <Image
                                      className="img-icon"
                                      alt=""
                                      src="/media/2025/03/hr.svg"
                                      width="1"
                                      height="1"
                                      unoptimized
                                    />
                                  </div>
                                </div>
                                <div className="site-sicon-header">
                                  <h3 className="site-sicon-title" style={{ marginBottom: "9px" }}>
                                    HR Consulting
                                  </h3>
                                  <p>
                                    Transform your people strategy with expert HR consulting solutions that help
                                    businesses improve talent management, organizational effectiveness, and workforce
                                    capabilities.
                                  </p>
                                </div>
                                <div className="site-sicon-description">
                                  <Link
                                    className="btn btn-link btn-outline-primary font-weight-semibold"
                                    href="/service/hr-consulting/"
                                  >
                                    Learn More<i className="fas fa-angle-right ms-1"></i>
                                  </Link>
                                </div>
                              </div>
                            </Carousel>
                            <Reveal
                              className="site-animation"
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="400"
                              as="div"
                            >
                              <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                                <Link
                                  data-appear-animation="fadeInUp"
                                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative design-a896861 ui-btn3-icon-right hover-icon-right btn btn-borders btn-xl btn-light"
                                  style={{ fontSize: "0.95em", fontWeight: "600", padding: "16.5px 49px" }}
                                  href="/service/"
                                  title="Services"
                                >
                                  <span className="btn-text" data-text="Learn More">
                                    Learn More
                                  </span>
                                  <i className="ui-btn3-icon fas fa-arrow-right"></i>
                                </Link>
                              </div>
                            </Reveal>
                          </Column>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row top-row spacing-80bf77c section-row-has-fill site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-md-12">
                            <div className="section-row layout-row inner-row row spacing-4b38440 section-row-o-content-middle section-row-flex">
                              <Column className="col-md-8">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd align-left text-uppercase type-a6019ab"
                                  as="h2"
                                >
                                  Where Should You Start with AI?
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-f148075 design-3ab3ada spacing-61b7639"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-sub-heading" style={{ color: "var(--site-light-color)" }}>
                                    Take our quick survey and find your starting point
                                  </div>
                                </Reveal>
                              </Column>
                              <Column className="col-md-4">
                                <div className="ui-btn3-container but-left ui-btn3-right spacing-54fbfdb ui-do_btn">
                                  <Link
                                    data-appear-animation="fadeInUp"
                                    className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative design-a896861 ui-btn3-icon-right hover-icon-right btn btn-borders btn-md btn-light"
                                    style={{ fontSize: "0.95em", fontWeight: "600", padding: "16.5px 49px" }}
                                    href="/get-in-touch/"
                                    title=""
                                  >
                                    <span className="btn-text" data-text="Start Now">
                                      Start Now
                                    </span>
                                    <i className="ui-btn3-icon fas fa-arrow-right"></i>
                                  </Link>
                                </div>
                              </Column>
                            </div>
                          </Column>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row row top-row design-f46b441">
                        <Column className="col-md-12">
                          <p className="rs-p-site-fix"></p>
                          <VideoBanner />
                        </Column>
                      </div>
                      <div className="section-row layout-row top-row spacing-4e7f4b7 section-row-has-fill site-inner-container design-f46b441">
                        <ContainerRow className="align-items-center">
                          <Column className="col-md-6">
                            <Reveal
                              className="section-row layout-row inner-row row"
                              data-appear-animation="fadeInUp"
                              as="div"
                            >
                              <Column className="col-md-12">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd align-left text-uppercase heading-primary type-cbe5c51"
                                  as="h2"
                                >
                                  HNI Solutions
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-a077afb design-3ab3ada"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-main-heading">
                                    <h2 style={{ marginBottom: "24px" }}>Most Popular Solutions</h2>
                                  </div>
                                </Reveal>
                                <div className="site-separator">
                                  <hr
                                    className="separator-line spacing-1ccfa90 block-content_element block-animate_when_almost_visible block-fadeInUp fadeInUp align_left solid"
                                    style={{
                                      backgroundColor: "var(--site-primary-color)",
                                      height: "2px",
                                      width: "15%",
                                    }}
                                  />
                                </div>
                              </Column>
                            </Reveal>
                            <InfoList
                              className="site-info-list list-91c7ccb design-e0ab2e6"
                              itemClass="site-info-list-item design-26e5de5"
                              icon="site-info-icon fas fa-angle-right"
                              items={["VR & Gamification", "Team Building", "Assessments", "Signature Programs"]}
                            />
                            <Reveal
                              className="site-animation"
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="400"
                              as="div"
                            >
                              <div className="ui-btn3-container ui-btn3-left spacing-b09c450 ui-do_btn">
                                <Link
                                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative design-a896861 ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary"
                                  style={{ fontSize: "0.95em", fontWeight: "600", padding: "16.5px 49px" }}
                                  href="/service/"
                                  title="Services"
                                >
                                  <span className="btn-text" data-text="Learn More">
                                    Learn More
                                  </span>
                                  <i className="ui-btn3-icon fas fa-arrow-right"></i>
                                </Link>
                              </div>
                            </Reveal>
                          </Column>
                          <Reveal
                            className="column col-md-6"
                            data-appear-animation="fadeIn"
                            data-appear-animation-delay="300"
                            data-appear-animation-duration="500"
                            as="div"
                          >
                            <div className="column-content column-inner">
                              <div className="site-modal-input-wrapper">
                                <Image
                                  src="/media/2025/03/KCWC-Building.jpg"
                                  alt=""
                                  data-trigger-id="https://www.youtube.com/watch?v=lFbUSuogaz4"
                                  className="site-modal-trigger img-responsive"
                                  role="button"
                                  tabIndex={0}
                                  aria-label="Play video"
                                  width="576"
                                  height="405"
                                  unoptimized
                                />
                              </div>
                              <div className="mfp-hide">
                                <div className="site-modal-content"></div>
                              </div>
                            </div>
                          </Reveal>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row top-row overlay-dark fixed_background spacing-c1083ed section section-default section-text-light mt-0 mb-0 section-no-borders section-row-has-fill site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-md-6"></Column>
                          <Column className="col-md-6">
                            <Reveal
                              className="section-row layout-row inner-row row"
                              data-appear-animation="fadeInUp"
                              as="div"
                            >
                              <Column className="col-md-12">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd align-left text-uppercase heading-light type-cbe5c51"
                                  as="h2"
                                >
                                  HNI Testimonials
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-a077afb design-3ab3ada"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-main-heading">
                                    <h2 style={{ marginBottom: "24px" }}>Success Stories</h2>
                                  </div>
                                </Reveal>
                              </Column>
                            </Reveal>
                            <Carousel
                              className="site-carousel owl-carousel has-ccols ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 testimonial-slider m-b-xlg design-62e5836"
                              options={{
                                autoplay: true,
                                autoplayTimeout: 5000,
                                items: 1,
                                xl: 1,
                                lg: 1,
                                md: 1,
                                sm: 1,
                                xs: 1,
                                dots: true,
                              }}
                            >
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      HNI’s collaborative and authentic leadership makes them a true partner, delivering
                                      on their promises.
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Hani Al-Ahdal</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>
                                        Organizational Transformation expert
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      HNI’s team is thorough, engaged, patient &amp; adaptive in identifying the right
                                      training solutions
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Damodar V Bhatkalkar</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>HR Director</span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      Highly Recommended..Outstanding L&amp;D experience, amazing use of simulations
                                      &amp; digital gadgets/games
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Ayman A. AL Ghamdi</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>VP HR</span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      Admirable high level of integrity and professionalism. Very flexible with
                                      innovative approach to learning
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Ahmed Basfar</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>L&amp;D Manager</span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      Highly engaging and enjoyable business experience with significant contributions
                                      &amp; amazing service
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Mostafa Emam</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>
                                        Group business Strategy Director
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      HNI delivers the best learning solutions to facilitate employee development. A
                                      true learning partner
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Suja Harish</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>HR Talent</span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      Trusted partner for learning journey, maximizing value with practical, engaging
                                      events
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Abdelhamid Bencheikh</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>Talent Management Manager</span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="site-testimonial block-content_element design-c61f7f9">
                                <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                                  <blockquote
                                    className="testimonial-carousel"
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                  >
                                    <p>
                                      Many successful projects from assessment to design to e-learning to leadership
                                      program delivery
                                    </p>
                                  </blockquote>
                                  <div className="testimonial-author">
                                    <p>
                                      <a aria-label="Author Page" href="#">
                                        <strong style={{ color: "#ffffff" }}>Bassam Arab</strong>
                                      </a>
                                      <span style={{ color: "rgba(255,255,255,0.9)" }}>Talent Management Manager</span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </Carousel>
                          </Column>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox spacing-7a9ecc1 section-row-has-fill site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-lg-12 spacing-3f37d67">
                            <Reveal
                              className="section-row layout-row inner-row row spacing-73fd76f"
                              data-appear-animation="fadeInUp"
                              as="div"
                            >
                              <Column className="col-md-12">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd text-uppercase heading-primary type-77a04ed"
                                  as="h2"
                                >
                                  HNI Clients
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-a077afb design-39713dd"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-main-heading">
                                    <h2 style={{ marginBottom: "24px" }}>Join 350+ Clients Who Trust HNI</h2>
                                  </div>
                                </Reveal>
                                <div className="site-separator">
                                  <div
                                    className="divider spacing-cb10470 block-content_element block-animate_when_almost_visible block-fadeInUp fadeInUp align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3"
                                    style={{ backgroundColor: "#939393", height: "1px", width: "100%" }}
                                  >
                                    <i className="far fa-circle"></i>
                                  </div>
                                </div>
                              </Column>
                            </Reveal>
                            <div className="section-row layout-row inner-row row spacing-4c4617b">
                              <Column className="col-md-12">
                                <div className="site-gallery has-ccols ccols-2 has-ccols-spacing ccols-md-3 ccols-lg-4 ccols-xl-5 design-cbd1ee2 site-gallery-grid align-items-center site-ig-effect-4">
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/1.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/2.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/3.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/5.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/6.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/7.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/8.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/9.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/10.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="200"
                                      height="200"
                                      src="/media/2025/03/11.jpg"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                </div>
                              </Column>
                            </div>
                            <Reveal
                              className="site-animation"
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="400"
                              as="div"
                            >
                              <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                                <Link
                                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative design-a896861 ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary"
                                  style={{ fontSize: "0.95em", fontWeight: "600", padding: "16.5px 49px" }}
                                  href="/our-clients/"
                                  title="Services"
                                >
                                  <span className="btn-text" data-text="Learn More">
                                    Learn More
                                  </span>
                                  <i className="ui-btn3-icon fas fa-arrow-right"></i>
                                </Link>
                              </div>
                            </Reveal>
                          </Column>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-lg-12 spacing-3f37d67">
                            <Reveal
                              className="section-row layout-row inner-row row spacing-73fd76f"
                              data-appear-animation="fadeInUp"
                              as="div"
                            >
                              <Column className="col-md-12">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd text-uppercase heading-primary type-77a04ed"
                                  as="h2"
                                >
                                  HNI News
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-a077afb design-39713dd"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-main-heading">
                                    <h2 style={{ marginBottom: "24px" }}>Latest Updates</h2>
                                  </div>
                                </Reveal>
                                <div className="site-separator">
                                  <div
                                    className="divider spacing-cb10470 block-content_element block-animate_when_almost_visible block-fadeInUp fadeInUp align_center divider-icon-sm divider-solid divider6f69b9e2c221306db426eaf06d97d78b"
                                    style={{ backgroundColor: "#939393", height: "1px", width: "100%" }}
                                  >
                                    <i className="far fa-circle"></i>
                                  </div>
                                </div>
                                <Reveal
                                  className="site-u-heading design-f577d8a design-39713dd spacing-b09c450"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-sub-heading">
                                    Stay ahead with expert insights, industry trends, and practical strategies from our
                                    corporate training specialists.
                                  </div>
                                </Reveal>
                              </Column>
                            </Reveal>
                            <div className="section-row layout-row inner-row row spacing-b09c450">
                              <Column className="col-md-12">
                                <div className="site-posts-grid site-posts-grid-bac60ef6c08134af498ebe01ddcc995a design-d3e922f site-blog6idm">
                                  <div className="posts-wrap posts-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 owl-carousel site-carousel dots-style-1 has-ccols-spacing">
                                    <ArticleCards
                                      links={[
                                        "/blog/strategic-thinking-in-uncertain-times-a-guide-for-decision-makers/",
                                        "/blog/how-great-leaders-build-high-performance-teams-that-last/",
                                        "/blog/the-future-of-leadership-7-skills-every-executive-must-master/",
                                      ]}
                                    />
                                  </div>
                                </div>
                              </Column>
                            </div>
                            <Reveal
                              className="site-animation"
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="400"
                              as="div"
                            >
                              <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                                <Link
                                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative design-a896861 ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary"
                                  style={{ fontSize: "0.95em", fontWeight: "600", padding: "16.5px 49px" }}
                                  href="/blog/"
                                  title=""
                                >
                                  <span className="btn-text" data-text="Learn More">
                                    Learn More
                                  </span>
                                  <i className="ui-btn3-icon fas fa-arrow-right"></i>
                                </Link>
                              </div>
                            </Reveal>
                          </Column>
                        </ContainerRow>
                      </div>
                      <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox spacing-7a9ecc1 section-row-has-fill site-inner-container design-f46b441">
                        <ContainerRow>
                          <Column className="col-lg-12 spacing-3f37d67">
                            <Reveal
                              className="section-row layout-row inner-row row spacing-73fd76f"
                              data-appear-animation="fadeInUp"
                              as="div"
                            >
                              <Column className="col-md-12">
                                <Reveal
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="100"
                                  className="ui-custom_heading ui-do_custom_heading spacing-ec8da12 design-43bb8bd text-uppercase heading-primary type-77a04ed"
                                  as="h2"
                                >
                                  HNI Partners
                                </Reveal>
                                <Reveal
                                  className="site-u-heading design-a077afb design-39713dd"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-main-heading">
                                    <h2 style={{ marginBottom: "24px" }}>Our Partners</h2>
                                  </div>
                                </Reveal>
                                <div className="site-separator">
                                  <div
                                    className="divider spacing-cb10470 block-content_element block-animate_when_almost_visible block-fadeInUp fadeInUp align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3"
                                    style={{ backgroundColor: "#939393", height: "1px", width: "100%" }}
                                  >
                                    <i className="far fa-circle"></i>
                                  </div>
                                </div>
                                <Reveal
                                  className="site-u-heading design-f577d8a design-39713dd spacing-b09c450"
                                  data-appear-animation="fadeInUp"
                                  data-appear-animation-delay="400"
                                  as="div"
                                >
                                  <div className="site-u-sub-heading">
                                    <section className="elementor-section elementor-inner-section elementor-element elementor-element-14a0dfe2 elementor-section-boxed elementor-section-height-default">
                                      <div className="elementor-container elementor-column-gap-default">
                                        <div className="elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-7d8fc8a1">
                                          <div className="elementor-widget-wrap elementor-element-populated">
                                            <div className="elementor-element elementor-element-31fe9acb elementor-widget elementor-widget-text-editor">
                                              <div className="elementor-widget-container">
                                                <p>
                                                  We are proud to collaborate with leading organizations that share our
                                                  commitment to excellence and growth.
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </section>
                                    <p></p>
                                  </div>
                                </Reveal>
                              </Column>
                            </Reveal>
                            <div className="section-row layout-row inner-row row spacing-4c4617b">
                              <Column className="col-md-12">
                                <Carousel
                                  className="site-gallery has-ccols ccols-2 has-ccols-spacing ccols-md-3 ccols-lg-4 design-e6ca499 site-carousel owl-carousel dots-style-1 align-items-center site-ig-effect-4"
                                  options={{
                                    autoplayTimeout: 5000,
                                    items: 4,
                                    xl: 4,
                                    lg: 4,
                                    md: 3,
                                    sm: 2,
                                    xs: 2,
                                    dots: true,
                                    margin: 15,
                                  }}
                                >
                                  <figure>
                                    <Image
                                      width="250"
                                      height="106"
                                      src="/media/2025/03/11.png"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="250"
                                      height="106"
                                      src="/media/2025/03/CIPD-logo-1.png"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="250"
                                      height="106"
                                      src="/media/2025/03/ISO-9001-1.png"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="250"
                                      height="106"
                                      src="/media/2025/03/Phoenix-2-1.png"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                  <figure>
                                    <Image
                                      width="250"
                                      height="106"
                                      src="/media/2025/03/Six-Seconds-Logo-1.png"
                                      className="attachment-full size-full"
                                      alt=""
                                      unoptimized
                                    />
                                  </figure>
                                </Carousel>
                              </Column>
                            </div>
                          </Column>
                        </ContainerRow>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <Sidebar section="category" />
          </div>
        </div>
      </main>
    </>
  );
}
