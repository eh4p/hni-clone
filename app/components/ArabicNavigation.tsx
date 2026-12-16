import { Column, ContainerRow, TextBlock } from "@/app/components/Sections";
import { ContactForm } from "@/app/components/Interactions";
import Image from "next/image";
import Link from "next/link";
export function ArabicHeader() {
  return (
    <>
      <div className="header-wrapper header-reveal">
        <header id="header" className="header-builder header-builder-p header-loaded">
          <div className="site-block">
            <div className="container-fluid">
              <div className="section-row layout-row top-row nav design-6f2e7cb no-padding section-row-has-fill site-inner-container design-f46b441">
                <ContainerRow className="align-items-center">
                  <Column className="flex-1">
                    <Link aria-label="+966551750906" className="site-sicon-box-link" href="tel:+966551750906">
                      <div className="site-sicon-box design-6b47780 custom-icon-weight mb-0 design-4bca9d1 style_1 default-icon">
                        <div className="site-sicon-default">
                          <div
                            className="site-just-icon-wrapper site-icon none"
                            style={{ color: "#ffffff", fontSize: "16.8px", marginLeft: "8px" }}
                          >
                            <i className="site-icon-callin"></i>
                          </div>
                        </div>
                        <div className="site-sicon-header">
                          <h6 className="site-sicon-title">+966551750906</h6>
                        </div>
                      </div>
                    </Link>
                    <span
                      className="separator d-none d-sm-block"
                      style={{ borderLeftWidth: "1px", height: "16px", borderLeftColor: "rgba(255,255,255,0.25)" }}
                    ></span>
                    <Link aria-label="cr@hni.com.sa" className="site-sicon-box-link" href="mailto:cr@hni.com.sa">
                      <div className="site-sicon-box design-a5fd961 custom-icon-weight mb-0 design-4bca9d1 style_1 default-icon">
                        <div className="site-sicon-default">
                          <div
                            className="site-just-icon-wrapper site-icon none"
                            style={{ color: "#ffffff", fontSize: "16.8px", marginLeft: "8px" }}
                          >
                            <i className="site-icon-envolope"></i>
                          </div>
                        </div>
                        <div className="site-sicon-header">
                          <h6 className="site-sicon-title">cr@hni.com.sa</h6>
                        </div>
                      </div>
                    </Link>
                    <span
                      className="separator d-none d-sm-block"
                      style={{ borderLeftWidth: "1px", height: "16px", borderLeftColor: "rgba(255,255,255,0.25)" }}
                    ></span>
                    <div className="share-links design-c637547 m-r-n-sm">
                      <Link
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="share-youtube"
                        href="https://www.youtube.com/@HNI-Learning"
                        aria-label="Youtube"
                        title="Youtube"
                      ></Link>
                      <Link
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="share-instagram"
                        href="https://www.instagram.com/human_network_international/"
                        aria-label="Instagram"
                        title="Instagram"
                      ></Link>
                      <Link
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="share-linkedin"
                        href="http://www.linkedin.com/company/hni-training-&amp;-coaching"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                      ></Link>
                    </div>
                  </Column>
                  <Column className="flex-auto d-none d-md-block">
                    <ul
                      id="menu-quick-links"
                      className="design-5c2e8da secondary-menu main-menu mega-menu menu-hover-line menu-hover-underline show-arrow"
                    >
                      <li className="menu-item narrow">
                        <Link href="/media/">Studio</Link>
                      </li>
                      <li className="menu-item narrow">
                        <Link href="/join-us/">Join Us</Link>
                      </li>
                    </ul>
                  </Column>
                </ContainerRow>
              </div>
              <div className="section-row layout-row top-row header-main design-6239f40 no-padding section-row-has-fill site-inner-container design-f46b441">
                <ContainerRow className="align-items-center">
                  <Column className="flex-auto design-afcf430">
                    <div className="logo logo-transition design-d93a0a8">
                      <Link
                        aria-label="Site Logo"
                        href="/ar/"
                        title="HNI Saudi Arabia - HNI Learning Learning &amp; Development Architect"
                        rel="home"
                      >
                        <Image
                          className="img-responsive standard-logo retina-logo"
                          width="1024"
                          height="327"
                          src="/media/2025/03/Chosen-logo-ai-1-e1678902838330-1024x327-1.png"
                          alt="HNI Saudi Arabia"
                          unoptimized
                        />
                      </Link>
                    </div>
                  </Column>
                  <Column className="flex-1">
                    <ul
                      id="menu-main-menu"
                      className="design-66cd1d7 main-menu mega-menu menu-hover-line menu-hover-underline show-arrow"
                    >
                      <li className="menu-item menu-item-has-children has-sub narrow">
                        <a href="#">About Us</a>
                        <div className="popup">
                          <div className="inner">
                            <ul className="sub-menu site-narrow-sub-menu">
                              <li className="menu-item" data-cols="1">
                                <Link href="/ar/%d8%ad%d9%88%d9%84-hni/">
                                  <i className="fas fa-angle-right"></i>حول HNI
                                </Link>
                              </li>
                              <li className="menu-item" data-cols="1">
                                <Link href="/ar/%d9%85%d9%82%d8%b1%d9%91%d8%a7%d8%aa%d9%86%d8%a7/">
                                  <i className="fas fa-angle-right"></i>مقرّاتنا
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </li>
                      <li className="menu-item menu-item-has-children has-sub wide pos-fullwidth col-6">
                        <a href="#">Our Solutions</a>
                        <div className="popup">
                          <div className="inner">
                            <ul className="sub-menu site-wide-sub-menu">
                              <li className="menu-item menu-block-item" data-cols="2">
                                <div className="menu-block menu-block-after">
                                  <div className="site-block">
                                    <div className="section-row layout-row row top-row design-3361243 design-f46b441">
                                      <Column className="col-md-12 design-f2b9f94">
                                        <div
                                          className="site-ibanner interactive-banner-wrap-8dae9317ccf3038c12079dfe0642847b site-ibe-effect-2 design-906128b navImgTop"
                                          style={{ background: "var(--site-secondary-color)", minHeight: "150px" }}
                                        >
                                          <div className="banner-effect-wrapper">
                                            <div
                                              className="banner-effect kenBurnsToLeftTop"
                                              style={{
                                                backgroundImage: 'url("/media/2025/05/All-Services.png")',
                                                backgroundSize: "cover",
                                                backgroundPosition: "center",
                                                animationDuration: "30s",
                                              }}
                                            ></div>
                                          </div>
                                          <Image
                                            alt="All Services"
                                            width="1600"
                                            height="1600"
                                            className="site-ibanner-img"
                                            src="/media/2025/05/All-Services.png"
                                            unoptimized
                                          />
                                          <div className="site-ibanner-desc no-padding d-flex">
                                            <div
                                              className="site-ibanner-layer banrTopNav design-c9817af banner-pos-f6356757d4f73384a3f5bc65723ae83a"
                                              style={{ width: "80%" }}
                                            >
                                              <div className="ui-btn3-container custom-btn-link-type ui-btn3-center design-0686f6a ui-do_btn">
                                                <Link
                                                  className="ui-btn3 ui-btn3-shape-default btn-hover-text-effect hover-text-marquee-up text-uppercase design-a896861 btn btn-md btn-light"
                                                  style={{
                                                    backgroundColor: "rgba(255,255,255,0.01)",
                                                    color: "var(--site-light-color)",
                                                    fontSize: "12px",
                                                    fontWeight: "500",
                                                    letterSpacing: "0.1em",
                                                    padding: "0px 0px",
                                                  }}
                                                  href="/service/"
                                                  title="service"
                                                >
                                                  <span className="btn-text" data-text="Go to all">
                                                    Go to all
                                                  </span>
                                                </Link>
                                              </div>
                                              <h2 className="ui-custom_heading ui-do_custom_heading text-uppercase design-4c6df0d design-43bb8bd heading-light type-b689cc7">
                                                HNI Solutions
                                              </h2>
                                            </div>
                                          </div>
                                          <Link
                                            aria-label="Banner &amp; Featured Image"
                                            className="site-ibanner-link"
                                            href="/service/"
                                          ></Link>
                                        </div>
                                      </Column>
                                    </div>
                                  </div>
                                </div>
                              </li>
                              <li className="menu-item menu-item-has-children sub" data-cols="2">
                                <ul className="sub-menu">
                                  <li className="menu-item">
                                    <a href="#">
                                      <i className="fas fa-angle-right"></i>Leadership Academies​
                                      <span className="tip">new</span>
                                    </a>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/team-building/">
                                      <i className="fas fa-angle-right"></i>Team Building
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/coaching/">
                                      <i className="fas fa-angle-right"></i>Coaching
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/content-design-and-gamifications/">
                                      <i className="fas fa-angle-right"></i>Content Design and Gamifications​
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/onboarding-programs/">
                                      <i className="fas fa-angle-right"></i>Onboarding
                                    </Link>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item menu-item-has-children sub" data-cols="2">
                                <ul className="sub-menu">
                                  <li className="menu-item">
                                    <Link href="/service/youth-camps/">
                                      <i className="fas fa-angle-right"></i>Youth Camps​
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/training-needs-analysis/">
                                      <i className="fas fa-angle-right"></i>Training Needs Analysis (TNA)
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/e-learning/">
                                      <i className="fas fa-angle-right"></i>E-Learning
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/hr-consulting/">
                                      <i className="fas fa-angle-right"></i>HR Consultancy​
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <a href="#">
                                      <i className="fas fa-angle-right"></i>Project Management &amp; Operations​
                                      <span className="tip">new</span>
                                    </a>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/service/ld-academy/">
                                      <i className="fas fa-angle-right"></i>Marketing Services for L&amp;D projects​
                                    </Link>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item" data-cols="2"></li>
                            </ul>
                          </div>
                        </div>
                      </li>
                      <li className="menu-item menu-item-has-children has-sub wide pos-fullwidth col-4">
                        <a className="nolink" href="#">
                          Training Programs
                        </a>
                        <div className="popup">
                          <div className="inner">
                            <ul className="sub-menu site-wide-sub-menu">
                              <li className="menu-item menu-item-has-children sub" data-cols="1">
                                <a className="nolink" href="#">
                                  Management &amp; Leadership
                                </a>
                                <ul className="sub-menu">
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/human-resource/">
                                      <i className="fas fa-angle-right"></i>Human Resources
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/leadership-management/">
                                      <i className="fas fa-angle-right"></i>Leadership &amp; Management
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/operational-excellence-list/">
                                      <i className="fas fa-angle-right"></i>Operational Excellence
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/procurement-management/">
                                      <i className="fas fa-angle-right"></i>Procurement Management
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/project-management/">
                                      <i className="fas fa-angle-right"></i>Project Management
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/team-collaboration/">
                                      <i className="fas fa-angle-right"></i>Team &amp; Collaboration
                                    </Link>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item menu-item-has-children sub" data-cols="1">
                                <ul className="sub-menu">
                                  <li className="titleNav menu-item menu-item-has-children">
                                    <a className="nolink" href="#">
                                      Professional Development
                                    </a>
                                    <ul className="sub-menu">
                                      <li className="menu-item">
                                        <Link href="/trainingprograms/digital-awareness/">
                                          <i className="fas fa-angle-right"></i>Digital Awareness
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/trainingprograms/interpersonal-skills/">
                                          <i className="fas fa-angle-right"></i>Interpersonal Skills
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/trainingprograms/quality-management/">
                                          <i className="fas fa-angle-right"></i>Quality Management
                                        </Link>
                                      </li>
                                    </ul>
                                  </li>
                                  <li className="titleNav menu-item menu-item-has-children">
                                    <a className="nolink" href="#">
                                      Workshops
                                    </a>
                                    <ul className="sub-menu">
                                      <li className="menu-item">
                                        <Link href="/trainingprograms/hni-ai-programs/">AI Programs</Link>
                                      </li>
                                    </ul>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item menu-item-has-children sub" data-cols="1">
                                <a className="nolink" href="#">
                                  Business Skills
                                </a>
                                <ul className="sub-menu">
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/administration-skills/">
                                      <i className="fas fa-angle-right"></i>Administration Skills
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/business-skills/">
                                      <i className="fas fa-angle-right"></i>Business Skills
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/sales-marketing/">
                                      <i className="fas fa-angle-right"></i>Sales &amp; Marketing
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/trainingprograms/ms-office/">
                                      <i className="fas fa-angle-right"></i>Microsoft Office
                                    </Link>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item menu-block-item" data-cols="1">
                                <div className="menu-block menu-block-after">
                                  <div className="site-block">
                                    <div className="section-row layout-row row top-row design-3361243 design-f46b441">
                                      <Column className="col-md-12 design-f2b9f94">
                                        <div
                                          className="site-ibanner interactive-banner-wrap-8dae9317ccf3038c12079dfe0642847b site-ibe-effect-2 design-22cba1e"
                                          style={{ background: "var(--site-secondary-color)" }}
                                        >
                                          <div className="banner-effect-wrapper">
                                            <div
                                              className="banner-effect kenBurnsToLeftTop"
                                              style={{
                                                backgroundImage: 'url("/media/2025/05/All-Training.png")',
                                                backgroundSize: "cover",
                                                backgroundPosition: "center",
                                                animationDuration: "30s",
                                              }}
                                            ></div>
                                          </div>
                                          <Image
                                            alt=""
                                            width="1392"
                                            height="1696"
                                            className="site-ibanner-img"
                                            src="/media/2025/05/All-Training.png"
                                            unoptimized
                                          />
                                          <div className="site-ibanner-desc no-padding d-flex">
                                            <div
                                              className="site-ibanner-layer design-c9817af banner-pos-f6356757d4f73384a3f5bc65723ae83a"
                                              style={{ width: "80%" }}
                                            >
                                              <div className="ui-btn3-container custom-btn-link-type ui-btn3-center design-6d24744 ui-do_btn">
                                                <Link
                                                  className="ui-btn3 ui-btn3-shape-default btn-hover-text-effect hover-text-marquee-up design-a896861 btn btn-md btn-light"
                                                  style={{
                                                    backgroundColor: "rgba(255,255,255,0.01)",
                                                    color: "var(--site-light-color)",
                                                    fontSize: "12px",
                                                    fontWeight: "500",
                                                    letterSpacing: "0.1em",
                                                    padding: "0px 0px",
                                                  }}
                                                  href="/service/"
                                                  title="service"
                                                >
                                                  <span className="btn-text" data-text="Go to all">
                                                    Go to all
                                                  </span>
                                                </Link>
                                              </div>
                                              <h2 className="ui-custom_heading ui-do_custom_heading design-f17bd53 design-43bb8bd heading-light type-766cfcf">
                                                Training Programs
                                              </h2>
                                            </div>
                                          </div>
                                          <Link
                                            aria-label="Banner &amp; Featured Image"
                                            className="site-ibanner-link"
                                            href="/trainingprograms//"
                                          ></Link>
                                        </div>
                                      </Column>
                                    </div>
                                  </div>
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </li>
                      <li className="menu-item menu-item-has-children has-sub wide pos-fullwidth col-4">
                        <a href="#">HNI Signature Tracks</a>
                        <div className="popup">
                          <div className="inner">
                            <ul className="sub-menu site-wide-sub-menu">
                              <li className="menu-item menu-item-has-children sub" data-cols="1">
                                <ul className="sub-menu">
                                  <li className="titleNav menu-item menu-item-has-children">
                                    <a className="nolink" href="#">
                                      Transformational Leadership
                                    </a>
                                    <ul className="sub-menu">
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/leadership-development/">
                                          <i className="fas fa-angle-right"></i>Leadership Development
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/emerging-leaders-program/">
                                          <i className="fas fa-angle-right"></i>Emerging Leaders
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/first-time-managers/">
                                          <i className="fas fa-angle-right"></i>First Time Managers
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/leadership-with-ai/">
                                          <i className="fas fa-angle-right"></i>Leadership with AI
                                        </Link>
                                      </li>
                                    </ul>
                                  </li>
                                  <li className="titleNav menu-item menu-item-has-children">
                                    <a href="#">Career Development</a>
                                    <ul className="sub-menu">
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/fresh-graduates-development/">
                                          <i className="fas fa-angle-right"></i>Fresh Graduates Development
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/first-line-supervisors/">
                                          <i className="fas fa-angle-right"></i>First Line Supervisors
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/first-time-supervisors/">
                                          <i className="fas fa-angle-right"></i>First Time Supervisors
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/job-readiness-program/">
                                          <i className="fas fa-angle-right"></i>Job Readiness Program
                                        </Link>
                                      </li>
                                    </ul>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item menu-item-has-children sub" data-cols="1">
                                <ul className="sub-menu">
                                  <li className="titleNav menu-item menu-item-has-children">
                                    <a href="#">signature programs</a>
                                    <ul className="sub-menu">
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/hni-connect-communication-skills/">
                                          <i className="fas fa-angle-right"></i>HNI Connect
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/emotion-in-motion-emotional-intelligence/">
                                          <i className="fas fa-angle-right"></i>Emotion in Motion
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/voice-up-presentation-skills/">
                                          <i className="fas fa-angle-right"></i>Voice Up
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/the-spark-creativity-innovation/">
                                          <i className="fas fa-angle-right"></i>The Spark
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/the-solutionist-problem-solving-decision-making/">
                                          <i className="fas fa-angle-right"></i>The Solutionist
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/time-wise-time-management/">
                                          <i className="fas fa-angle-right"></i>Time Wise
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/?post_type=signatureprograms&amp;p=21024&amp;preview=true">
                                          <i className="fas fa-angle-right"></i>The Shift
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/the-power-of-we-teamwork/">
                                          <i className="fas fa-angle-right"></i>The Power of We
                                        </Link>
                                      </li>
                                      <li className="menu-item">
                                        <Link href="/signatureprograms/the-leaderverse-leadership-skills/">
                                          <i className="fas fa-angle-right"></i>The Leaderverse
                                        </Link>
                                      </li>
                                    </ul>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item menu-item-has-children sub" data-cols="1">
                                <ul className="sub-menu">
                                  <li className="StrNavTop menu-item">
                                    <Link href="/signatureprograms/strategix-strategic-planning/">
                                      <i className="fas fa-angle-right"></i>Strategix
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/the-coach-craft-coaching-skills/">
                                      <i className="fas fa-angle-right"></i>The Coach Craft
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/performance-management-masterclass/">
                                      <i className="fas fa-angle-right"></i>Performance Management
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/the-service-code-customer-service-skills/">
                                      <i className="fas fa-angle-right"></i>The Service Code
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/sell-smart-sales-skills/">
                                      <i className="fas fa-angle-right"></i>Sell Smart
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/the-deal-makers-negotiation-skills/">
                                      <i className="fas fa-angle-right"></i>The Deal Makers
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/project-management-masterclass/">
                                      <i className="fas fa-angle-right"></i>Project Management
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/finance-simplified-finance-for-non-financials/">
                                      <i className="fas fa-angle-right"></i>Finance Simplified
                                    </Link>
                                  </li>
                                  <li className="menu-item">
                                    <Link href="/signatureprograms/masterclass-train-the-trainer/">
                                      <i className="fas fa-angle-right"></i>HNI TOT Masterclass
                                    </Link>
                                  </li>
                                </ul>
                              </li>
                              <li className="menu-item menu-block-item" data-cols="1">
                                <div className="menu-block menu-block-after">
                                  <div className="site-block">
                                    <div className="section-row layout-row row top-row design-3361243 design-f46b441">
                                      <Column className="col-md-12 design-f2b9f94">
                                        <div
                                          className="site-ibanner interactive-banner-wrap-8dae9317ccf3038c12079dfe0642847b site-ibe-effect-2 design-c2ceb83"
                                          style={{ background: "var(--site-secondary-color)", minHeight: "400px" }}
                                        >
                                          <div className="banner-effect-wrapper">
                                            <div
                                              className="banner-effect kenBurnsToLeftTop"
                                              style={{
                                                backgroundImage: 'url("/media/2025/05/All-Tracks.png")',
                                                backgroundSize: "cover",
                                                backgroundPosition: "center",
                                                animationDuration: "30s",
                                              }}
                                            ></div>
                                          </div>
                                          <Image
                                            alt=""
                                            width="928"
                                            height="1152"
                                            className="site-ibanner-img"
                                            src="/media/2025/05/All-Tracks.png"
                                            unoptimized
                                          />
                                          <div className="site-ibanner-desc no-padding d-flex">
                                            <div
                                              className="site-ibanner-layer design-c9817af banner-pos-f6356757d4f73384a3f5bc65723ae83a"
                                              style={{ width: "100%" }}
                                            >
                                              <div className="ui-btn3-container custom-btn-link-type ui-btn3-center design-fdbb6e4 ui-do_btn">
                                                <Link
                                                  className="ui-btn3 ui-btn3-shape-default btn-hover-text-effect hover-text-marquee-up design-a896861 btn btn-md btn-light"
                                                  style={{
                                                    backgroundColor: "rgba(255,255,255,0.01)",
                                                    color: "var(--site-light-color)",
                                                    fontSize: "12px",
                                                    fontWeight: "500",
                                                    letterSpacing: "0.1em",
                                                    padding: "0px 0px",
                                                  }}
                                                  href="/service/"
                                                  title="service"
                                                >
                                                  <span className="btn-text" data-text="Go To All">
                                                    Go To All
                                                  </span>
                                                </Link>
                                              </div>
                                              <h2 className="ui-custom_heading ui-do_custom_heading design-972e15d design-43bb8bd heading-light type-766cfcf">
                                                Signature Tracks
                                              </h2>
                                            </div>
                                          </div>
                                          <Link
                                            aria-label="Banner &amp; Featured Image"
                                            className="site-ibanner-link"
                                            href="/signatureprograms/"
                                          ></Link>
                                        </div>
                                      </Column>
                                    </div>
                                  </div>
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </li>
                      <li className="menu-item menu-item-has-children has-sub narrow">
                        <a href="#">Insights</a>
                        <div className="popup">
                          <div className="inner">
                            <ul className="sub-menu site-narrow-sub-menu">
                              <li className="menu-item" data-cols="1">
                                <Link href="/media/">
                                  <i className="fas fa-angle-right"></i>Studio
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </li>
                    </ul>
                    <div className="ui-btn3-container butGetQuote ui-btn3-left design-3a4ffa1 ui-do_btn">
                      <Link
                        className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up design-a896861 btn btn-md btn-primary"
                        href="/get-in-touch/"
                        title="Get in touch"
                      >
                        <span className="btn-text" data-text="Get in touch">
                          Get in touch
                        </span>
                      </Link>
                    </div>
                    <div className="searchform-popup search-popup design-d5cd24b mt-1 me-1 me-sm-3 simple-popup simple-search-layout search-dropdown search-rounded">
                      <a className="search-toggle" aria-label="Search Toggle" href="#">
                        <i className="site-icon-magnifier"></i>
                        <span className="search-text">Search</span>
                      </a>
                      <form method="get" className="searchform search-layout-simple">
                        <div className="searchform-fields">
                          <span className="text">
                            <input name="s" type="text" defaultValue="" placeholder="Search…" autoComplete="off" />
                          </span>
                          <span className="button-wrap">
                            <button className="btn btn-special" aria-label="Search" type="submit">
                              <i className="site-icon-magnifier"></i>
                            </button>
                          </span>
                        </div>
                        <div className="search-lists"></div>
                        <div className="live-search-list"></div>
                      </form>
                    </div>
                    <a aria-label="Mobile Menu" href="#" className="mobile-toggle design-b3aff91">
                      <i className="fas fa-bars"></i>
                    </a>
                  </Column>
                </ContainerRow>
              </div>
            </div>
          </div>
        </header>
      </div>
    </>
  );
}
export function ArabicFooter() {
  return (
    <>
      <div className="footer-wrapper">
        <footer id="footer" className="footer footer-builder">
          <div className="site-block">
            <div className="container-fluid">
              <div className="section-row layout-row top-row overlay-dark fixed_background design-eb1613c section-row-has-fill site-inner-container design-f46b441">
                <ContainerRow className="">
                  <Column className="col-md-4 design-6f3c216">
                    <div className="block-single_image block-content_element ui-align_center design-aa2546a logo-foot design-dece1ea">
                      <div className="column-content">
                        <div className="ui-single_image-wrapper">
                          <Image
                            className="ui-single_image-img"
                            src="/media/2022/04/logo-hni-4224x1392-1-scaled-250x82.png"
                            width="250"
                            height="82"
                            alt="logo-hni-4224x1392"
                            title="logo-hni-4224x1392"
                            unoptimized
                          />
                        </div>
                      </div>
                    </div>
                    <div className="share-links design-4d22c62">
                      <Link
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="share-youtube"
                        href="https://www.youtube.com/@HNI-Learning"
                        aria-label="Youtube"
                        title="Youtube"
                      ></Link>
                      <Link
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="share-instagram"
                        href="https://www.instagram.com/human_network_international/"
                        aria-label="Instagram"
                        title="Instagram"
                      ></Link>
                      <Link
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="share-linkedin"
                        href="http://www.linkedin.com/company/hni-training-&amp;-coaching"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                      ></Link>
                    </div>
                    <div className="ui-empty_space" style={{ height: "32px" }}>
                      <span className="ui-empty_space_inner"></span>
                    </div>
                  </Column>
                  <Column className="col-md-8">
                    <div className="section-row layout-row inner-row row">
                      <Column className="col-md-7">
                        <h2 className="ui-custom_heading ui-do_custom_heading design-18f5507 design-43bb8bd align-left text-capitalize type-90c1913">
                          Quick links
                        </h2>
                        <div className="ui-site-custommenu block-content_element navFooter">
                          <div className="widget widget_nav_menu">
                            <div className="menu-quick-links-footer-container">
                              <ul id="menu-quick-links-footer" className="menu">
                                <li id="menu-item-23668" className="menu-item menu-item-23668">
                                  <Link href="/service/">Our Solutions</Link>
                                </li>
                                <li id="menu-item-21105" className="menu-item menu-item-21105">
                                  <Link href="/ar/%d8%ad%d9%88%d9%84-hni/">حول HNI</Link>
                                </li>
                                <li id="menu-item-23669" className="menu-item menu-item-23669">
                                  <Link href="/trainingprograms/">Training Programs</Link>
                                </li>
                                <li id="menu-item-23670" className="menu-item menu-item-23670">
                                  <Link href="/signatureprograms/">Signature Tracks</Link>
                                </li>
                                <li id="menu-item-23901" className="menu-item menu-item-23901">
                                  <Link href="/join-us/">Join Us</Link>
                                </li>
                                <li id="menu-item-23672" className="menu-item menu-item-23672">
                                  <Link href="/awards/">Awards</Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </Column>
                      <Column className="col-md-5">
                        <h2 className="ui-custom_heading ui-do_custom_heading design-47d7321 design-43bb8bd align-left text-capitalize type-90c1913">
                          Sign up for our Newsletter !
                        </h2>
                        <h2 className="ui-custom_heading ui-do_custom_heading mb-0 design-43bb8bd align-left type-587273e">
                          Get all the latest information About HNI
                        </h2>
                        <h2 className="ui-custom_heading ui-do_custom_heading mb-0 design-e1d1960 design-43bb8bd align-left type-326f3f7">
                          Sign up for newsletter today.
                        </h2>
                        <div className="design-f28f741 cs-footer-form mt-4 mt-lg-0">
                          <div className="contact-form no-js">
                            <div className="screen-reader-response">
                              <p></p>
                              <ul></ul>
                            </div>
                            <ContactForm method="post" className="contact-form-form init" aria-label="Contact form">
                              <fieldset className="hidden-fields-container"></fieldset>
                              <div className="widget_wysija_cont widget_wysija">
                                <div className="wysija-paragraph">
                                  <span className="contact-form-form-control-wrap">
                                    <input
                                      required
                                      maxLength={400}
                                      className="contact-form-form-control contact-form-email contact-form-validates-as-required contact-form-text contact-form-validates-as-email form-control wysija-input"
                                      aria-label="Email address"
                                      placeholder="Email address"
                                      defaultValue=""
                                      type="email"
                                      name="your-email"
                                    />
                                  </span>
                                </div>
                                <div className="d-table-cell">
                                  <input
                                    className="contact-form-form-control contact-form-submit has-spinner btn btn-modern wysija-submit"
                                    type="submit"
                                    value="Subscribe"
                                  />
                                </div>
                              </div>
                              <div className="contact-form-response-output" aria-hidden="true"></div>
                            </ContactForm>
                          </div>
                        </div>
                      </Column>
                    </div>
                  </Column>
                </ContainerRow>
              </div>
              <div className="section-row layout-row top-row overlay-dark fixed_background copyright design-d325b78 no-padding site-inner-container design-f46b441">
                <ContainerRow className="align-items-center">
                  <Column className="col-md-12 design-d0a001d">
                    <TextBlock className="design-31c9290">
                      <p style={{ color: "#eeeeee", fontSize: "11px", textAlign: "center" }}>
                        © 2026 <strong>HNI</strong> | All Rights Reserved | Powered by{" "}
                        <Link
                          style={{ color: "#eeeeee" }}
                          href="https://imsolutionz.com/"
                          target="_blank"
                          rel="noopener"
                        >
                          IM Solutions
                        </Link>
                      </p>
                    </TextBlock>
                  </Column>
                </ContainerRow>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
export function ArabicMenu() {
  return (
    <>
      <div className="panel-overlay" />
      <div id="side-nav-panel" className="panel-right">
        <div className="mobile-tabs">
          <ul className="mobile-tab-items nav nav-fill nav-tabs">
            <li className="mobile-tab-item nav-item active" data-pane="menu-sidebar">
              <a href="#" rel="nofollow noopener">
                Main Menu
              </a>
            </li>
            <li className="mobile-tab-item nav-item" data-pane="menu-secondary">
              <a href="#" rel="nofollow noopener">
                Top Menu
              </a>
            </li>
          </ul>
          <div className="mobile-tab-content">
            <div className="menu-wrap tab-pane active" data-tab="menu-sidebar">
              <ul id="menu-main-menu-mobile-1" className="mobile-menu accordion-menu">
                <li className="menu-item menu-item-has-children has-sub">
                  <a href="#">About Us</a>
                  <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                  <ul className="sub-menu">
                    <li className="menu-item">
                      <Link href="/ar/%d8%ad%d9%88%d9%84-hni/">
                        <i className="fas fa-angle-right"></i>حول HNI
                      </Link>
                    </li>
                    <li className="menu-item">
                      <Link href="/ar/%d9%85%d9%82%d8%b1%d9%91%d8%a7%d8%aa%d9%86%d8%a7/">
                        <i className="fas fa-angle-right"></i>مقرّاتنا
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <a href="#">Our Solutions</a>
                  <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                  <ul className="sub-menu">
                    <li className="menu-item">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Leadership Academies​
                      </a>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/assessment-centers/">
                        <i className="fas fa-angle-right"></i>Assessment &amp; Assessment Centers
                      </Link>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/team-building/">
                        <i className="fas fa-angle-right"></i>Team Building
                      </Link>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/coaching/">
                        <i className="fas fa-angle-right"></i>Coaching
                      </Link>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/content-design-and-gamifications/">
                        <i className="fas fa-angle-right"></i>Content Design and Gamifications​
                      </Link>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/onboarding-programs/">
                        <i className="fas fa-angle-right"></i>Onboarding
                      </Link>
                    </li>
                    <li className="menu-item">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Youth Camps​
                      </a>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/training-needs-analysis/">
                        <i className="fas fa-angle-right"></i>Training Needs Analysis (TNA)
                      </Link>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/e-learning/">
                        <i className="fas fa-angle-right"></i>E-Learning
                      </Link>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/hr-consulting/">
                        <i className="fas fa-angle-right"></i>HR Consultancy​
                      </Link>
                    </li>
                    <li className="menu-item">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Project Management &amp; Operations​
                      </a>
                    </li>
                    <li className="menu-item">
                      <Link href="/service/ld-academy/">
                        <i className="fas fa-angle-right"></i>Marketing Services for L&amp;D projects​
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <a href="#">Training Programs</a>
                  <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                  <ul className="sub-menu">
                    <li className="menu-item menu-item-has-children has-sub">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Management &amp; Leadership
                      </a>
                      <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/trainingprograms/human-resource/">Human Resources</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/leadership-management/">Leadership &amp; Management</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/operational-excellence-list/">Operational Excellence</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/procurement-management/">Procurement Management</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/project-management/">Project Management</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/team-collaboration/">Team &amp; Collaboration</Link>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Professional Development
                      </a>
                      <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/trainingprograms/digital-awareness/">Digital Awareness</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/interpersonal-skills/">Interpersonal Skills</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/quality-management/">Quality Management</Link>
                        </li>
                        <li className="menu-item">
                          <a href="#">Retail &amp;FMCG</a>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Workshops
                      </a>
                      <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/trainingprograms/hni-ai-programs/">AI Programs</Link>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Business Skills
                      </a>
                      <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/trainingprograms/administration-skills/">Administration Skills</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/business-skills/">Business Skills</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/sales-marketing/">Sales &amp; Marketing</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/trainingprograms/ms-office/">Microsoft Office</Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <a href="#">HNI Signature Tracks</a>
                  <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                  <ul className="sub-menu">
                    <li className="menu-item menu-item-has-children has-sub">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Transformational Leadership
                      </a>
                      <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/signatureprograms/leadership-development/">Leadership Development</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/emerging-leaders-program/">Emerging Leaders</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/first-time-managers/">First Time Managers</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/leadership-with-ai/">Leadership with AI</Link>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>Career Development
                      </a>
                      <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/signatureprograms/fresh-graduates-development/">
                            Fresh Graduates Development
                          </Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/first-line-supervisors/">First Line Supervisors</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/first-time-supervisors/">First Time Supervisors</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/job-readiness-program/">Job Readiness Program</Link>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <a href="#">
                        <i className="fas fa-angle-right"></i>signature programs
                      </a>
                      <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/signatureprograms/hni-connect-communication-skills/">HNI Connect</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/emotion-in-motion-emotional-intelligence/">
                            Emotion in Motion
                          </Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/voice-up-presentation-skills/">Voice Up</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-spark-creativity-innovation/">The Spark</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-solutionist-problem-solving-decision-making/">
                            The Solutionist
                          </Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/time-wise-time-management/">Time Wise</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-shift-change-management-leading-change/">The Shift</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-power-of-we-teamwork/">The Power of We</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-leaderverse-leadership-skills/">The Leaderverse</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/strategix-strategic-planning/">Strategix</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-coach-craft-coaching-skills/">The Coach Craft</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/performance-management-masterclass/">
                            Performance Management
                          </Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-service-code-customer-service-skills/">
                            The Service Code
                          </Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/sell-smart-sales-skills/">Sell Smart</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/the-deal-makers-negotiation-skills/">The Deal Makers</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/project-management-masterclass/">Project Management</Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/finance-simplified-finance-for-non-financials/">
                            Finance Simplified
                          </Link>
                        </li>
                        <li className="menu-item">
                          <Link href="/signatureprograms/masterclass-train-the-trainer/">HNI TOT Masterclass</Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <a href="#">Insights</a>
                  <span aria-label="Open Submenu" className="arrow" tabIndex={0}></span>
                  <ul className="sub-menu">
                    <li className="menu-item">
                      <Link href="/media/">
                        <i className="fas fa-angle-right"></i>Studio
                      </Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
            <div className="menu-wrap tab-pane" data-tab="menu-secondary">
              <ul id="menu-quick-links-1" className="mobile-menu accordion-menu">
                <li className="menu-item">
                  <Link href="/media/">Studio</Link>
                </li>
                <li className="menu-item">
                  <Link href="/join-us/">Join Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="share-links">
          <Link
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="share-youtube"
            href="https://www.youtube.com/@HNI-Learning"
            aria-label="Youtube"
            title="Youtube"
          ></Link>
          <Link
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="share-instagram"
            href="https://www.instagram.com/human_network_international/"
            aria-label="Instagram"
            title="Instagram"
          ></Link>
          <Link
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="share-linkedin"
            href="http://www.linkedin.com/company/hni-training-&amp;-coaching"
            aria-label="LinkedIn"
            title="LinkedIn"
          ></Link>
        </div>
      </div>
    </>
  );
}
