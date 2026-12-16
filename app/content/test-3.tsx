import { Column, ContainerRow } from "@/app/components/Sections";
import { Sidebar } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
import Carousel from "@/app/components/Carousel";
import Reveal from "@/app/components/Reveal";
export function Test3() {
  return (
    <>
      <section className="page-top page-header-2">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div>
                <h1 className="page-title">test 3</h1>
              </div>
              <nav aria-label="breadcrumb" className="breadcrumbs-wrap">
                <ul className="breadcrumb">
                  <li className="home">
                    <Link href="/" title="Go to Home Page">
                      <span>Home</span>
                    </Link>
                    <i className="delimiter"></i>
                  </li>
                  <li aria-current="page">test 3</li>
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
                <article className="post-21958 page type-page hentry">
                  <h2 className="entry-title" style={{ display: "none" }}>
                    test 3
                  </h2>
                  <span className="vcard" style={{ display: "none" }}>
                    <span className="fn">
                      <Link href="/author/heba-hni/" rel="author">
                        mohamed mabrouk
                      </Link>
                    </span>
                  </span>
                  <span className="updated" style={{ display: "none" }}>
                    2026-09-10T01:37:18+00:00
                  </span>
                  <div className="page-content">
                    <div className="sections">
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
                              <div className="section-row layout-row inner-row row hni-card-container">
                                <Column className="col-md-12">
                                  <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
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
                                  <div className="block-raw_code block-raw_html block-content_element">
                                    <div className="column-content"></div>
                                  </div>
                                </Column>
                              </div>
                              <div className="section-row layout-row inner-row row hni-card-container">
                                <Column className="col-md-12">
                                  <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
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
                                        Deliver flexible and scalable learning experiences through digital solutions
                                        that help employees develop skills anytime, anywhere, while supporting
                                        continuous organizational growth.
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
                                  <div className="block-raw_code block-raw_html block-content_element">
                                    <div className="column-content"></div>
                                  </div>
                                </Column>
                              </div>
                              <div className="section-row layout-row inner-row row hni-card-container">
                                <Column className="col-md-12">
                                  <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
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
                                        decisions through structured assessment methods designed around your
                                        organization’s goals.
                                      </p>
                                    </div>
                                    <div className="site-sicon-description">
                                      <Link
                                        className="btn btn-link btn-outline-primary font-weight-semibold"
                                        href="/service/assessment-centers/"
                                      >
                                        Learn More<i className="fas fa-angle-right ms-1"></i>
                                      </Link>
                                      <br />
                                    </div>
                                  </div>
                                  <div className="block-raw_code block-raw_html block-content_element">
                                    <div className="column-content"></div>
                                  </div>
                                </Column>
                              </div>
                              <div className="section-row layout-row inner-row row hni-card-container">
                                <Column className="col-md-12">
                                  <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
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
                                        Build long-term organizational capability through customized learning journeys
                                        that develop leaders, managers, and employees with skills aligned with your
                                        business strategy.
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
                                  <div className="block-raw_code block-raw_html block-content_element">
                                    <div className="column-content"></div>
                                  </div>
                                </Column>
                              </div>
                              <div className="section-row layout-row inner-row row hni-card-container">
                                <Column className="col-md-12">
                                  <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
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
                                          src="/media/2025/03/First-time-manager-1.svg"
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
                                  <div className="block-raw_code block-raw_html block-content_element">
                                    <div className="column-content"></div>
                                  </div>
                                </Column>
                              </div>
                              <div className="section-row layout-row inner-row row hni-card-container">
                                <Column className="col-md-12">
                                  <div className="site-sicon-box spacing-cd0ece4 svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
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
                                        businesses improve talent management, organizational effectiveness, and
                                        workforce capabilities.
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
                                  <div className="block-raw_code block-raw_html block-content_element">
                                    <div className="column-content"></div>
                                  </div>
                                </Column>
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
