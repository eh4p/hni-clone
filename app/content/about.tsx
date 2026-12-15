import { Column, ContainerRow, TextBlock, Divider, BrandShape } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import { CourseHero, ProgramBreadcrumb } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function About() {
  return (
    <PageFrame title="About HNI" subtitle="Human Network International" article="post-2004 page type-page hentry">
      <AboutContent />
    </PageFrame>
  );
}

export function ProjectManagement() {
  return (
    <PageFrame
      title="Project Management Fundamentals"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8130 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-767a9d5"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Project Management Fundamentals"}
          description={
            "Build the fundamentals to plan, run, and control a project from start to finish, delivering on time, on budget, and to the standard expected."
          }
        />
        <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
          <Column className="col-md-3">
            <div className="site-sicon-box design-9a6a3e5 style_1 default-icon">
              <div className="site-sicon-default">
                <Reveal
                  as="div"
                  className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-light-color)]! tw:[background:var(--site-primary-light-5)]! tw:text-[32px]!"
                  data-appear-animation="fadeInDown"
                >
                  <i className="fas fa-desktop" />
                </Reveal>
              </div>
              <div className="site-sicon-header">
                <h3 className="site-sicon-title">In-Person/Online</h3>
              </div>
            </div>
            <div className="site-sicon-box design-9a6a3e5 style_1 default-icon">
              <div className="site-sicon-default">
                <Reveal
                  as="div"
                  className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-light-color)]! tw:[background:var(--site-primary-light-5)]! tw:text-[32px]!"
                  data-appear-animation="fadeInDown"
                >
                  <i className="site-icon-clock" />
                </Reveal>
              </div>
              <div className="site-sicon-header">
                <h3 className="site-sicon-title">2 Days</h3>
              </div>
            </div>
            <div className="site-sicon-box design-9a6a3e5 style_1 default-icon">
              <div className="site-sicon-default">
                <Reveal
                  as="div"
                  className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-light-color)]! tw:[background:var(--site-primary-light-5)]! tw:text-[32px]!"
                  data-appear-animation="fadeInDown"
                >
                  <i className="far fa-comments" />
                </Reveal>
              </div>
              <div className="site-sicon-header">
                <h3 className="site-sicon-title">English/Arabic</h3>
              </div>
            </div>
          </Column>
          <Column className="col-md-9 tw:pr-[50px]! tw:pl-[50px]!">
            <div className="site-u-heading design-ca5e1a9 design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]!">Learning Objectives</h2>
              </div>
            </div>
            <ul className="site-info-list design-a7eb36a">
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Manage a project from start to finish effectively using a proven methodology.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Associate how to use the proven methodology to deliver projects on time, to budget, and to the quality
                  standards expected in an internal or external project
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Recognize the importance of a structure for projects, especially the essential steps to successful
                  planning.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Identify how to track and control your project effectively.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Develop risk management and change control skills and techniques.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  {" "}
                  Master tools to help you manage your projects more effectively and efficiently.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Master communication skills, and how to prepare a communication plan.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Identify how to gain time to plan and prepare more effectively.
                </div>
              </li>
            </ul>
          </Column>
        </div>
        <div className="section-row layout-row row top-row design-c214d64 site_stretch_css stretch_row_content_css section-row-has-fill design-f46b441">
          <Column>
            <div className="site-u-heading design-6a6736f design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-light-color)]!">Modules</h2>
              </div>
            </div>
            <div
              className="accordion custom panel-group-lg accordion93a4d10dfc77ceddf2c852d87aed261f"
              id="accordion843801164"
              data-collapsible=""
              data-active-tab="1"
            >
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse49426494"
                    >
                      <i className="fas fa-angle-right" />
                      Module 1: Planning &amp; Preparation
                    </Link>
                  </h4>
                </div>
                <div id="collapse49426494" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Definition and planning</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Phases and processes</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Project directing</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Setting milestones</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Establishing realistic SMART goals &amp; objectives</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse431203883"
                    >
                      <i className="fas fa-angle-right" />
                      Module 2: Tracking &amp; Control
                    </Link>
                  </h4>
                </div>
                <div id="collapse431203883" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Preparing project plans &amp; statement of works</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Progress monitoring &amp; reporting</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">How to tell if a project is out of control</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Change management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Managing meetings</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Milestone reviews</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Post implementation reviews</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Closing projects effectively</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Earned value management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Introduction to MS Project</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse443151088"
                    >
                      <i className="fas fa-angle-right" />
                      Module 3: Risk Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse443151088" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Risk assessment</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Managing the risks</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Identification of risks</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Testing &amp; pilots</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Preventative maintenance</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Stakeholder management</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1711771595"
                    >
                      <i className="fas fa-angle-right" />
                      Module 4: Preparation of Action Plan, to Introduce Skills and Techniques Gained, to Increase
                      Effectiveness and Efficiency in Their Role.
                    </Link>
                  </h4>
                </div>
                <div id="collapse1711771595" className="collapse">
                  <div className="card-body">
                    <TextBlock />
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[50px]! tw:pb-[50px]! design-f46b441">
          <Column>
            <div className="site-u-heading design-2183b4f design-39713dd">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Our Partners</h2>
              </div>
            </div>
            <div className="site-separator">
              <Reveal
                as="hr"
                data-appear-animation="fadeInUp"
                className="separator-line tw:mt-[25px]! tw:mr-[20px]! tw:mb-[25px]! tw:ml-[20px]! block-content_element align_center tw:[background-image:linear-gradient(to_right,_transparent,_var(--site-primary-color),_transparent)]! tw:h-[1px]! tw:w-[100%]!"
              />
            </div>
            <Carousel
              className="site-gallery has-ccols ccols-1 has-ccols-spacing ccols-sm-2 ccols-md-3 ccols-lg-4 design-e6ca499 site-carousel owl-carousel dots-style-1 align-items-center site-ig-effect-4"
              options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 1, dots: true, margin: 15 }}
            >
              <figure>
                <Image
                  decoding="async"
                  width={250}
                  height={106}
                  src="/media/2025/03/Six-Seconds-Logo-1.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
              <figure>
                <Image
                  decoding="async"
                  width={250}
                  height={106}
                  src="/media/2025/03/Phoenix-2-1.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
              <figure>
                <Image
                  decoding="async"
                  width={250}
                  height={106}
                  src="/media/2025/03/ISO-9001-1.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
              <figure>
                <Image
                  loading="lazy"
                  decoding="async"
                  width={250}
                  height={106}
                  src="/media/2025/03/CIPD-logo-1.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
              <figure>
                <Image
                  loading="lazy"
                  decoding="async"
                  width={250}
                  height={106}
                  src="/media/2025/03/11.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
            </Carousel>
          </Column>
        </div>
      </div>
    </PageFrame>
  );
}

function AboutContent() {
  return (
    <div className="sections">
      <div className="section-row layout-row top-row bgCover HeaderServ overlays design-301e4c6 section-row-has-fill site-inner-container design-f46b441">
        <ContainerRow>
          <Column className="col-lg-12">
            <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
              <Column className="col-lg-6">
                <Reveal
                  as="div"
                  className="site-u-heading mb-0 design-3ab3ada design-5b99dcc"
                  data-appear-animation="fadeIn"
                >
                  <div className="site-u-main-heading">
                    <h1 className="tw:text-white!">About HNI</h1>
                  </div>
                </Reveal>
                <Reveal
                  as="p"
                  data-appear-animation="fadeInDown"
                  data-appear-animation-delay="500"
                  className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                >
                  Human network international
                </Reveal>
              </Column>
              <Column className="col-md-6" />
            </div>
          </Column>
        </ContainerRow>
      </div>
      <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
        <ContainerRow className="align-items-center">
          <div className="maskAbtimg column offset-lg-0 col-lg-6 offset-md-1 tw:pt-[3.85rem]! tw:pb-[6.6rem]!">
            <div className="column-content column-inner">
              <BrandShape />
              <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                <div className="column-content">
                  <div className="ui-single_image-wrapper tw:w-[100%]!">
                    <Image
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      width={500}
                      height={600}
                      src="/media/2026/09/2.jpg"
                      className="ui-single_image-img attachment-full"
                      alt=""
                      sizes="(max-width: 500px) 100vw, 500px"
                    />
                  </div>
                </div>
              </div>
              <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                <div className="column-content">
                  <div className="ui-single_image-wrapper">
                    <Image
                      decoding="async"
                      width={1888}
                      height={2272}
                      src="/media/2026/11/2-4.jpg.jpeg"
                      className="ui-single_image-img attachment-full"
                      alt=""
                      sizes="(max-width: 1888px) 100vw, 1888px"
                    />
                  </div>
                </div>
              </div>
              <div className="site-sicon-box tw:mb-0! tw:pt-[0.9rem]! tw:pr-[1rem]! tw:pb-[0.85rem]! tw:pl-[1rem]! tw:bg-[var(--site-light-color)]! tw:rounded-[10px]! join design-70e51e8 style_1 default-icon">
                <div className="site-sicon-default">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,26px)]!">
                    <Image
                      decoding="async"
                      className="img-icon"
                      alt=""
                      src="/media/2026/09/accounting-icon-4-1-1.svg"
                      width={26}
                      height={26}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[4px]!">
                    <strong>HNI </strong> | +100 Team Members of Various Nationalities
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <Column className="offset-lg-0 col-lg-6 offset-md-1 design-7cbfcdf">
            <Reveal
              as="div"
              className="site-u-heading design-a077afb design-3ab3ada"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="400"
            >
              <div className="site-u-main-heading">
                <h2 className="tw:mb-[24px]!">Our Story</h2>
              </div>
            </Reveal>
            <Divider className="tw:mb-[40px]!" />
            <Reveal
              as="div"
              className="site-sicon-box mb-4 pb-2 aboutList design-17e4f10 style_1 left-icon"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="100"
            >
              <div className="site-sicon-left">
                <div className="site-just-icon-wrapper site-icon circle tw:[background:#e2e2e2]! tw:text-[32px]!">
                  <i className="Simple-Line-Icons-location-pin" />
                </div>
              </div>
              <div className="site-sicon-body">
                <div className="site-sicon-description">
                  <div className="tw:text-black!">
                    Headquartered in
                    <strong>Riyadh</strong>,<strong>Saudi Arabia</strong>, with offices in the
                    <strong>UAE</strong>,<strong>Qatar</strong>, and
                    <strong>Egypt</strong>,<strong>HNI</strong>
                    has been empowering organizations through innovative corporate learning and development solutions
                    for over
                    <strong>16</strong>
                    years.
                  </div>
                  <p />
                </div>
              </div>
            </Reveal>
            <Reveal
              as="div"
              className="site-sicon-box mb-4 pb-2 aboutList design-3fccbf7 style_1 left-icon"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="200"
            >
              <div className="site-sicon-left">
                <div className="site-just-icon-wrapper site-icon circle tw:[background:#c2c2c2]! tw:text-[32px]!">
                  <i className="Simple-Line-Icons-badge" />
                </div>
              </div>
              <div className="site-sicon-body">
                <div className="site-sicon-description">
                  <div className="tw:text-black!">
                    Since
                    <strong>2010</strong>,<strong>HNI</strong>
                    has grown from a single office with four employees into a regional organization of
                    <strong>100+</strong>
                    professionals and presence across four offices. We deliver tailored learning and development
                    solutions that address organizations’ unique challenges, strengthen workforce capabilities, and
                    drive sustainable business performance.
                  </div>
                  <p />
                </div>
              </div>
            </Reveal>
            <Reveal
              as="div"
              className="site-sicon-box mb-4 pb-2 aboutList design-17e4f10 style_1 left-icon"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="300"
            >
              <div className="site-sicon-left">
                <div className="site-just-icon-wrapper site-icon circle tw:[background:#c2c2c2]! tw:text-[32px]!">
                  <i className="Simple-Line-Icons-graduation" />
                </div>
              </div>
              <div className="site-sicon-body">
                <div className="site-sicon-description">
                  <div className="tw:text-black!">
                    <strong>HNI</strong>
                    is redefining the future of Learning &amp; Development through its Innovation Hub, integrating
                    immersive technologies, Virtual Reality (VR), and end to end digital learning solutions to create
                    engaging, impactful learning experiences.
                  </div>
                  <p />
                </div>
              </div>
            </Reveal>
            <Reveal
              as="div"
              className="site-sicon-box mb-4 pb-2 aboutList design-17e4f10 style_1 left-icon"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="400"
            >
              <div className="site-sicon-left">
                <div className="site-just-icon-wrapper site-icon circle tw:[background:#c2c2c2]! tw:text-[32px]!">
                  <i className="Simple-Line-Icons-globe-alt" />
                </div>
              </div>
              <div className="site-sicon-body">
                <div className="site-sicon-description">
                  <div className="tw:text-black!">
                    For over
                    <strong>16</strong>
                    years,
                    <strong>HNI</strong>
                    has partnered with leading organizations across the
                    <strong>USA</strong>
                    and
                    <strong>MENA</strong>, developing human capital capabilities, nurturing future ready talent, and
                    driving meaningful organizational transformation.
                  </div>
                  <p />
                </div>
              </div>
            </Reveal>
          </Column>
        </ContainerRow>
      </div>
      <div className="section-row layout-row top-row p-t-xxl pb-5 fixed_background overlay design-138ebfb section-row-has-fill site-inner-container design-f46b441">
        <ContainerRow>
          <Column className="col-lg-12 design-b8c2c28">
            <Reveal
              as="div"
              className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
              data-appear-animation="fadeInUp"
            >
              <Column className="col-lg-12 design-3baf7fb">
                <Reveal
                  as="div"
                  className="site-u-heading design-fe1cec7 design-39713dd"
                  data-appear-animation="fadeInUp"
                  data-appear-animation-delay="400"
                >
                  <div className="site-u-main-heading">
                    <h2 className="tw:[color:var(--site-light-color)]! tw:mb-[24px]!">Our Culture</h2>
                  </div>
                </Reveal>
                <div className="site-separator">
                  <hr className="separator-line design-6034422 block-content_element align_center solid tw:bg-[#bb2774]! tw:h-[1px]! tw:w-[10%]!" />
                </div>
              </Column>
            </Reveal>
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-3 ccols-lg-2 ccols-md-1 ccols-sm-1 ccols-1 IconServ stage-margin design-2980315"
              options={{
                stagePadding: 40,
                margin: 20,
                autoplay: true,
                autoplayTimeout: 5000,
                items: 3,
                xl: 3,
                lg: 2,
                md: 1,
                sm: 1,
                xs: 1,
                dots: true,
              }}
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-ad43d3e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-icon circle tw:text-white! tw:[background:var(--site-tertiary-color)]! tw:text-[32px]! tw:mb-[26px]!">
                    <i className="Simple-Line-Icons-trophy" />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Mission</h3>
                  <p>
                    To provide a remarkable customer experience for our client’s HR and learning needs, by offering the
                    highest level of quality and customisation.
                  </p>
                </div>
              </div>
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-icon circle tw:[background:var(--site-tertiary-color)]! tw:text-[32px]! tw:mb-[26px]!">
                    <i className="Simple-Line-Icons-eye" />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Vision</h3>
                  <p>
                    To be a trusted client partner in transforming businesses through effective HR consultancy and
                    best-of-breed learning solutions.
                  </p>
                </div>
              </div>
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-icon circle tw:[background:var(--site-tertiary-color)]! tw:text-[32px]! tw:mb-[26px]!">
                    <i className="Simple-Line-Icons-diamond" />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Values</h3>
                  <p>Quality - Ethics - Passion - Customer Centricity - Innovation</p>
                </div>
              </div>
            </Carousel>
          </Column>
        </ContainerRow>
      </div>
      <div className="section-row layout-row top-row img-cen-sec design-55bebb5 site-inner-container design-f46b441">
        <ContainerRow>
          <Column>
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 stage-margin design-1f457e2 nav-pos-outside show-nav-hover"
              options={{
                stagePadding: 40,
                margin: 10,
                autoplay: true,
                autoplayTimeout: 5000,
                items: 1,
                xl: 1,
                lg: 1,
                md: 1,
                sm: 1,
                xs: 1,
                nav: true,
                loop: true,
              }}
            >
              <div className="dis">
                <div className="section-row layout-row inner-row row wid no-padding">
                  <Column>
                    <div
                      className="site-ultimate-content-box-container w-auto d-inline-block gsap-content-marker"
                      data-marker-content="World-b"
                    >
                      <div className="site-ultimate-content-box">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! design-3451965">
                          <div className="column-content">
                            <Link href="/member/hanan-nagi/" aria-label="Zoom the image">
                              <div className="ui-single_image-wrapper">
                                <Image
                                  loading="lazy"
                                  decoding="async"
                                  width={1336}
                                  height={1512}
                                  src="/media/2025/07/447.jpg"
                                  className="ui-single_image-img attachment-full"
                                  alt=""
                                  sizes="auto, (max-width: 1336px) 100vw, 1336px"
                                />
                              </div>
                            </Link>
                          </div>
                        </div>
                        <h4 className="ui-custom_heading ui-do_custom_heading text-uppercase rotated-text rotated-text-2 design-75d0700 tw:text-[1.35rem]! tw:[color:var(--site-primary-color)]! tw:leading-[1em]! tw:text-center! tw:font-semibold! tw:tracking-[0.1em]!">
                          Meet our CEO
                        </h4>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row wid design-3aafdfd no-padding section-row-o-content-middle section-row-flex">
                  <Column>
                    <Link aria-label="Hanan Nagi" className="site-sicon-box-link" href="/member/hanan-nagi/">
                      <div className="site-sicon-box tw:mb-[20px]! design-5f0aaf3 style_1 default-icon">
                        <div className="site-sicon-header">
                          <h3 className="site-sicon-title">Hanan Nagi</h3>
                          <p>CEO HNI</p>
                        </div>
                      </div>
                    </Link>
                    <div className="site-u-heading design-19de290 design-3ab3ada tw:mb-[1.55rem]!">
                      <div className="site-u-sub-heading">
                        Hanan Nagi, CEO of HNI, is a renowned expert in the human resources and learning and development
                        field with over 20 years of experience
                      </div>
                    </div>
                  </Column>
                </div>
              </div>
              <div className="dis">
                <div className="section-row layout-row inner-row row wid no-padding">
                  <Column>
                    <div
                      className="site-ultimate-content-box-container w-auto d-inline-block gsap-content-marker"
                      data-marker-content="World-c"
                    >
                      <div className="site-ultimate-content-box">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! design-3451965">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1336}
                                height={1512}
                                src="/media/2022/04/Laye121212r-0.jpg"
                                className="ui-single_image-img attachment-full"
                                alt=""
                                sizes="auto, (max-width: 1336px) 100vw, 1336px"
                              />
                            </div>
                          </div>
                        </div>
                        <h4 className="ui-custom_heading ui-do_custom_heading text-uppercase rotated-text rotated-text-2 design-f2add6a tw:text-[1.35rem]! tw:[color:var(--site-primary-color)]! tw:leading-[1em]! tw:text-center! tw:font-semibold! tw:tracking-[0.1em]!">
                          Meet our Advisors
                        </h4>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row wid design-90acd85 no-padding section-row-o-content-middle section-row-flex">
                  <Column>
                    <Link aria-label="Andrew Mayo" className="site-sicon-box-link" href="/member/andrew-mayo/">
                      <div className="site-sicon-box tw:mb-[20px]! design-5f0aaf3 style_1 default-icon">
                        <div className="site-sicon-header">
                          <h3 className="site-sicon-title">Andrew Mayo</h3>
                          <p>Board Advisor</p>
                        </div>
                      </div>
                    </Link>
                    <div className="site-u-heading design-19de290 design-3ab3ada tw:mb-[1.55rem]!">
                      <div className="site-u-sub-heading">
                        Has many years of experience in developing people and organizations, both as a Leader of
                        Learning in an international company and through twenty years of consultancy.
                      </div>
                    </div>
                  </Column>
                </div>
              </div>
            </Carousel>
          </Column>
        </ContainerRow>
      </div>
      <div className="section-row layout-row top-row tw:pt-[50px]! tw:pb-[50px]! site-inner-container design-f46b441">
        <ContainerRow>
          <Column>
            <Reveal
              as="div"
              className="site-u-heading design-a077afb design-39713dd"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="400"
            >
              <div className="site-u-main-heading">
                <h2 className="tw:mb-[24px]!">Industries</h2>
              </div>
            </Reveal>
            <div className="site-separator">
              <hr className="separator-line tw:mb-[40px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[2px]! tw:w-[15%]!" />
            </div>
            <div className="section-row layout-row inner-row row">
              <Column>
                <Carousel
                  className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-4 ccols-lg-4 ccols-md-3 ccols-sm-2 ccols-1 stage-margin design-14e0964"
                  options={{
                    stagePadding: 40,
                    margin: 10,
                    autoplay: true,
                    autoplayTimeout: 3000,
                    items: 4,
                    xl: 4,
                    lg: 4,
                    md: 3,
                    sm: 2,
                    xs: 1,
                    dots: true,
                  }}
                >
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-landmark" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Government
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-university" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Banking &amp; Finance
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-industry" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Petrochemicals
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-plane-departure" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Aviation
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-gas-pump" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Oil &amp; Gas
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-industry" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Mining
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-graduation-cap" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Education
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-hospital" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Healthcare
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-hotel" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Hospitality &amp; Tourism
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-broadcast-tower" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Telecom
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-shopping-cart" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          FMCG &amp; Retail
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-bullhorn" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Media &amp; Advertising
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-car" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Automotive
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[35px]!">
                          <i className="fas fa-pills" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                          Pharma
                        </h3>
                      </div>
                    </div>
                  </div>
                </Carousel>
              </Column>
            </div>
          </Column>
        </ContainerRow>
      </div>
      <div className="section-row layout-row top-row overlayMask img-phone design-e7a63e5 section-row-has-fill section-row-o-full-height section-row-o-columns-bottom section-row-flex site-inner-container design-f46b441">
        <ContainerRow className="align-items-end">
          <Column>
            <div className="section-row layout-row inner-row row">
              <div className="z-indexUp bgBlurRed maxPhtoTitle column col-md-4 tw:pt-[20px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:rounded-[20px]!">
                <div className="column-content column-inner">
                  <Reveal
                    as="div"
                    className="site-u-heading design-efe5429 design-39713dd tw:mb-0!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:[color:var(--site-light-color)]! tw:mb-0!">Meet Our Management Team</h2>
                    </div>
                  </Reveal>
                </div>
              </div>
              <Column className="col-md-4" />
              <Column className="col-md-4" />
            </div>
          </Column>
        </ContainerRow>
      </div>
      <div className="section-row layout-row top-row bgCover overlayMask bgTopCover site-inner-container design-f46b441">
        <ContainerRow>
          <Column className="col-md-12 d-none">
            <div className="section-row layout-row inner-row row section-row-o-content-bottom section-row-flex">
              <div className="z-indexUp bgBlurRed maxPhtoTitle column col-lg-4 tw:pt-[20px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:rounded-[20px]!">
                <div className="column-content column-inner">
                  <Reveal
                    as="div"
                    className="site-u-heading design-efe5429 design-39713dd tw:mb-0!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:[color:var(--site-light-color)]! tw:mb-0!">HNI Members</h2>
                    </div>
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-2f5744d design-39713dd tw:mt-0! tw:mb-0!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h4 className="tw:[color:var(--site-light-color)]! tw:mb-0!">Meet our Operations Team</h4>
                    </div>
                  </Reveal>
                </div>
              </div>
              <Column className="col-md-8" />
            </div>
          </Column>
        </ContainerRow>
      </div>
      <div className="section-row layout-row row top-row p-t-xxl pb-5 fixed_background overlay hh displayNone design-1c91285 section-row-has-fill design-f46b441">
        <Column>
          <Reveal
            as="div"
            className="section-row layout-row inner-row row tw:pr-0! tw:pl-0!"
            data-appear-animation="fadeInUp"
          >
            <Column className="col-md-12 tw:mb-[40px]!">
              <Reveal
                as="div"
                className="site-u-heading design-d0baad5 design-39713dd"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:[color:var(--site-primary-light-5)]! tw:mb-[24px]!">HNI Members</h2>
                </div>
              </Reveal>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-39713dd"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:[color:var(--site-light-color)]! tw:mb-[24px]!">Meet our Operations Team</h2>
                </div>
              </Reveal>
              <div className="site-separator">
                <Reveal
                  as="div"
                  data-appear-animation="fadeInUp"
                  className="divider tw:mt-[25px]! tw:mr-[20%]! tw:mb-[40px]! tw:ml-[20%]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[100%]!"
                >
                  <i className="far fa-circle" />
                </Reveal>
              </div>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-4 ccols-lg-4 ccols-md-3 ccols-sm-2 ccols-1 stage-margin design-b218df6"
                options={{
                  stagePadding: 40,
                  margin: 10,
                  autoplay: true,
                  autoplayTimeout: 5000,
                  items: 4,
                  xl: 4,
                  lg: 4,
                  md: 3,
                  sm: 2,
                  xs: 1,
                }}
              >
                <Link
                  aria-label="Abdullah Alduraywish"
                  className="site-sicon-box-link"
                  href="/member/abdullah-alduraywish/"
                  target="_blank"
                >
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                        <Image
                          loading="lazy"
                          decoding="async"
                          className="img-icon"
                          alt="Abdullah Alduraywish"
                          src="/media/2025/06/665.jpg"
                          width={2560}
                          height={2361}
                        />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:mb-[9px]!">Abdullah Alduraywish</h3>
                      <p>Project Coordinator</p>
                    </div>
                  </div>
                </Link>
                <Link
                  aria-label="Marwa Samy"
                  className="site-sicon-box-link"
                  href="/member/marwa-samy/"
                  target="_blank"
                >
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                        <Image
                          loading="lazy"
                          decoding="async"
                          className="img-icon"
                          alt="Marwa Samy"
                          src="/media/2025/07/2323.jpg"
                          width={2560}
                          height={2361}
                        />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:mb-[9px]!">Marwa Samy</h3>
                      <p>Project Management Associate</p>
                    </div>
                  </div>
                </Link>
                <Link
                  aria-label="Nermin Abdelnaser"
                  className="site-sicon-box-link"
                  href="/member/nermin-abdelnaser/"
                  target="_blank"
                >
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                        <Image
                          loading="lazy"
                          decoding="async"
                          className="img-icon"
                          alt="Nermin Abdelnaser"
                          src="/media/2025/07/4366.jpg"
                          width={2560}
                          height={2361}
                        />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:mb-[9px]!">Nermin Abdelnaser</h3>
                      <p>Shared Services -Operation</p>
                    </div>
                  </div>
                </Link>
                <Link
                  aria-label="Hosam Fawzy"
                  className="site-sicon-box-link"
                  href="/member/hosam-fawzy/"
                  target="_blank"
                >
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                        <Image
                          loading="lazy"
                          decoding="async"
                          className="img-icon"
                          alt="Hossam Fawzy"
                          src="/media/2025/07/3224.jpg"
                          width={2560}
                          height={2361}
                        />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:mb-[9px]!">Hosam Fawzy</h3>
                      <p>Shared Services -Operation</p>
                    </div>
                  </div>
                </Link>
              </Carousel>
            </Column>
          </Reveal>
          <Reveal
            as="div"
            className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
            data-appear-animation="fadeInUp"
          >
            <Column className="col-md-12 tw:mb-[40px]!">
              <Reveal
                as="div"
                className="site-u-heading design-fc5f5ee design-39713dd"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:[color:var(--site-primary-light-5)]! tw:mb-[24px]!">HNI Members</h2>
                </div>
              </Reveal>
              <Reveal
                as="div"
                className="site-u-heading design-fe1cec7 design-39713dd"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:[color:var(--site-light-color)]! tw:mb-[24px]!">Meet our L&amp;D Experts</h2>
                </div>
              </Reveal>
              <div className="site-separator">
                <Reveal
                  as="div"
                  data-appear-animation="fadeInUp"
                  className="divider tw:mt-[25px]! tw:mr-[20px]! tw:mb-[40px]! tw:ml-[20px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[100%]!"
                >
                  <i className="far fa-circle" />
                </Reveal>
              </div>
            </Column>
          </Reveal>
          <Carousel
            className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-4 ccols-lg-4 ccols-md-3 ccols-sm-2 ccols-1 stage-margin design-b218df6"
            options={{
              stagePadding: 40,
              margin: 10,
              autoplay: true,
              autoplayTimeout: 5000,
              items: 4,
              xl: 4,
              lg: 4,
              md: 3,
              sm: 2,
              xs: 1,
            }}
          >
            <Link
              aria-label="Mona Shaheen"
              className="site-sicon-box-link"
              href="/member/mona-shaheen/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Mona"
                      src="/media/2025/07/عععع.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Mona Shaheen</h3>
                  <p>Project Coordinator</p>
                </div>
              </div>
            </Link>
            <Link
              aria-label="Maryam Elgaby"
              className="site-sicon-box-link"
              href="/member/maryam-elgaby/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Maryam Elgaby"
                      src="/media/2025/07/ثصيق.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Maryam Elgaby</h3>
                  <p>L&amp;D Consultant</p>
                </div>
              </div>
            </Link>
            <Link
              aria-label="Menna Nashaat"
              className="site-sicon-box-link"
              href="/member/menna-nashaat/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Menna Nashat"
                      src="/media/2025/07/78790.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Menna Nashaat</h3>
                  <p>L&amp;D Senior Specialist</p>
                </div>
              </div>
            </Link>
            <Link
              aria-label="Ahmed Rabie"
              className="site-sicon-box-link"
              href="/member/maryam-elgaby/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Ahmed Rabie"
                      src="/media/2025/07/009.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Ahmed Rabie</h3>
                  <p>L&amp;D Consultant</p>
                </div>
              </div>
            </Link>
          </Carousel>
          <Reveal
            as="div"
            className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
            data-appear-animation="fadeInUp"
          >
            <Column className="col-md-12 tw:mb-[40px]!">
              <Reveal
                as="div"
                className="site-u-heading design-fc5f5ee design-39713dd"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:[color:var(--site-primary-light-5)]! tw:mb-[24px]!">HNI Members</h2>
                </div>
              </Reveal>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-39713dd"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:[color:var(--site-light-color)]! tw:mb-[24px]!">Meet our Marcom Team</h2>
                </div>
              </Reveal>
              <div className="site-separator">
                <Reveal
                  as="div"
                  data-appear-animation="fadeInUp"
                  className="divider tw:mt-[25px]! tw:mr-[20%]! tw:mb-[40px]! tw:ml-[20%]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[100%]!"
                >
                  <i className="far fa-circle" />
                </Reveal>
              </div>
            </Column>
          </Reveal>
          <Carousel
            className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-4 ccols-lg-4 ccols-md-3 ccols-sm-2 ccols-1 stage-margin design-b218df6"
            options={{
              stagePadding: 40,
              margin: 10,
              autoplay: true,
              autoplayTimeout: 5000,
              items: 4,
              xl: 4,
              lg: 4,
              md: 3,
              sm: 2,
              xs: 1,
            }}
          >
            <Link
              aria-label="Engy Barakat"
              className="site-sicon-box-link"
              href="/member/engy-barakat/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Engy Barakat"
                      src="/media/2025/07/مخ09.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Engy Barakat</h3>
                  <p>Motion Graphic Designer</p>
                </div>
              </div>
            </Link>
            <Link
              aria-label="Heba Mohamed"
              className="site-sicon-box-link"
              href="/member/heba-mohamed/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Heba Mohamed"
                      src="/media/2025/07/2214.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Heba Mohamed</h3>
                  <p>Senior Graphic Designer</p>
                </div>
              </div>
            </Link>
            <Link
              aria-label="Marwan Aboleila"
              className="site-sicon-box-link"
              href="/member/marwan-aboleila/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Marwan Abo Leila"
                      src="/media/2025/07/3434.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Marwan Aboleila</h3>
                  <p>Digital Marketing Specialist</p>
                </div>
              </div>
            </Link>
            <Link
              aria-label="Nevine Mohamed"
              className="site-sicon-box-link"
              href="/member/nevine-mohamed/"
              target="_blank"
            >
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative design-761487e style_1 top-icon">
                <div className="site-sicon-top">
                  <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,2000px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt="Nevine Mohamed"
                      src="/media/2025/07/898.jpg"
                      width={2560}
                      height={2361}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Nevine Mohamed</h3>
                  <p>Graphic Designer</p>
                </div>
              </div>
            </Link>
          </Carousel>
          <div className="section-row layout-row inner-row row">
            <Column className="col-md-3" />
            <Column className="col-md-6">
              <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                <Link
                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                  href="/join-us/"
                >
                  <span className="btn-text" data-text="Join Our Team">
                    Join Our Team
                  </span>
                  <i className="ui-btn3-icon fas fa-arrow-right" />
                </Link>
              </div>
            </Column>
            <Column className="col-md-3" />
          </div>
        </Column>
      </div>
      <div
        id="solutions"
        className="section-row layout-row top-row design-457b3b3 section-row-has-fill site-inner-container design-f46b441"
      >
        <ContainerRow>
          <Column>
            <Reveal
              as="div"
              className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
              data-appear-animation="fadeInUp"
            >
              <Column className="col-lg-12 design-1c2d28f">
                <Reveal
                  as="div"
                  className="site-u-heading design-a077afb design-39713dd"
                  data-appear-animation="fadeInUp"
                  data-appear-animation-delay="400"
                >
                  <div className="site-u-main-heading">
                    <h2 className="tw:mb-[24px]!">Why choose HNI for corporate training?</h2>
                  </div>
                </Reveal>
                <div className="site-separator">
                  <Reveal
                    as="div"
                    data-appear-animation="fadeInUp"
                    className="divider tw:mt-[25px]! tw:mb-[40px]! block-content_element align_center divider-icon-sm divider-solid dividerc96c5e496a3e8c49470430260f7e5ada tw:bg-[#939393]! tw:h-[1px]! tw:w-[100%]!"
                  >
                    <i className="far fa-circle" />
                  </Reveal>
                </div>
              </Column>
            </Reveal>
            <div className="section-row layout-row inner-row row content-grid no-padding">
              <div className="content-grid-item column col-md-6 col-lg-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-0d44b86 style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-bulb" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        Professional &amp; Honest Advice That The Clients Really Need
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      Assess and provide professional and honest advice to our clients.
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-grid-item column col-md-6 col-lg-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-69f917d style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-layers" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        Fully Customized Programes
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      Fully customized HR, leadership, training &amp; coaching programs that make a real difference.
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-grid-item column col-md-6 col-lg-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-69f917d style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-book-open" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        Engaging Interactive Training Programs
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      Provide training programs in an engaging and interactive manner.
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-grid-item column col-md-6 col-lg-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-69f917d style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-globe" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        BI-LINGUAL Delivery
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      Develop and deliver programs in the language of business, English and the language of the
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-grid-item column col-md-6 col-lg-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-69f917d style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-globe-alt" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        Understand Local Culture
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      Located within the MENA region, and we understand the local culture.
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-grid-item column col-md-6 col-lg-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-69f917d style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-wallet" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        100% Money Back Quality Guarantee
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      All our programs are supported by a 100 % money-back quality guarantee.
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-grid-item column col-md-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-69f917d style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-people" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        Continuous Follow up
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      We act as a real development partner by following up, giving feedback, and going above &amp;
                      beyond.
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-grid-item column col-md-4">
                <div className="column-content column-inner">
                  <div className="site-sicon-box tw:pt-[48px]! tw:pr-[48px]! tw:pb-[28px]! tw:pl-[48px]! design-69f917d style_1 top-icon">
                    <div className="site-sicon-top">
                      <div className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-primary-color)]! tw:[background:#f5f5f5]! tw:text-[45px]!">
                        <i className="Simple-Line-Icons-login" />
                      </div>
                    </div>
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title tw:font-semibold! tw:text-[21px]! tw:text-[#212529]! tw:leading-[24px]!">
                        Your ROI Is Maximized
                      </h3>
                    </div>
                    <div className="site-sicon-description">
                      Reports on training perceived knowledge to measure your L&amp;D ROI.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </ContainerRow>
      </div>
    </div>
  );
}
