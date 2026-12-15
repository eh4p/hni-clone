import {
  Column,
  ContainerRow,
  TextBlock,
  SectionTitle,
  Divider,
  StatsBanner,
  BrandShape,
  CircleBackdrop,
  ClientQuote,
} from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import { PageFrame } from "@/app/components/PageFrame";

export function ServiceHrConsulting() {
  return (
    <PageFrame
      title="HR Consultancy"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/hr-consulting/"
      article="post-6779 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-7df684a section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-6">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-3ab3ada design-62141f1"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">HR Consultancy</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    From building a competency framework to establishing a full fledged L&amp;D function, we follow
                    international best practices in HR and L&amp;D consulting
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Start Your HR Journey">
                        Start Your HR Journey
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-6" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-e9c0b34 site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-10 offset-lg-0 col-lg-7 offset-md-1">
              <div className="section-row layout-row inner-row row design-031ab4f no-padding section-row-o-content-middle section-row-flex">
                <div className="position-relative z-index-2 column col-md-5 col-5">
                  <div className="column-content column-inner">
                    <Reveal
                      as="div"
                      className="block-single_image block-content_element ui-align_left tw:mr-[-1.4rem]! tw:mb-[0.6rem]! img-mask-1"
                      data-appear-animation="zoomIn"
                      data-appear-animation-delay="500"
                    >
                      <div className="column-content">
                        <div className="ui-single_image-wrapper">
                          <Image
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            width={1000}
                            height={1200}
                            src="/media/2026/10/hr-consultancy-03-collage-small.webp"
                            className="ui-single_image-img attachment-full"
                            alt="Emirati manager in a performance review conversation with an employee"
                            sizes="(max-width: 1000px) 100vw, 1000px"
                          />
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
                <Column className="col-md-7 col-7">
                  <Reveal
                    as="div"
                    className="block-single_image block-content_element ui-align_left tw:mb-[0rem]! tw:ml-[-0.45rem]! img-mask-2"
                    data-appear-animation="zoomIn"
                    data-appear-animation-delay="200"
                  >
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          decoding="async"
                          width={1000}
                          height={1200}
                          src="/media/2026/10/hr-consultancy-04-collage-large.webp"
                          className="ui-single_image-img attachment-full"
                          alt="Emirati HR business partner reviewing KPI dashboards"
                          sizes="(max-width: 1000px) 100vw, 1000px"
                        />
                      </div>
                    </div>
                  </Reveal>
                </Column>
              </div>
            </Column>
            <Column className="col-md-10 offset-lg-0 col-lg-5 offset-md-1 tw:pr-[17px]! tw:pl-[14px]!">
              <SectionTitle>
                <h2>Performance Management</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <TextBlock>
                    <p>
                      <span className="tw:text-[#333333]!">
                        As a leading HR agency in Dubai and trusted human resource consultant, <strong>HNI</strong> goes
                        beyond just training. We follow international best practices in all areas of HR, from competency
                        framework development for technical, behavioral, and leadership roles to L&amp;D function
                        establishment.
                      </span>
                    </p>
                    <p>
                      <span className="tw:text-[#333333]!">
                        Our HR consultants specialize in crafting custom-designed performance management systems,
                        employee engagement strategies, and HR policies to optimize your internal processes.
                        Additionally, we offer strategic succession planning and workforce planning services to
                        cultivate a sustainable talent pipeline for your organization.
                      </span>
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row z-indexUp tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-6 design-866b344">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-585c188 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-02fe5a4">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                width={800}
                                height={800}
                                src="/media/2026/10/hr-consultancy-06-competency-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Emirati HR consultants arranging competency framework cards"
                                sizes="(max-width: 800px) 100vw, 800px"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CircleBackdrop />
                </div>
              </div>
            </Column>
            <Column className="col-lg-6 tw:mt-[80px]!">
              <SectionTitle>
                <h2>Competency Framework</h2>
              </SectionTitle>
              <Divider />
              <div className="block-text_column block-content_element tw:mb-[20px]! design-f234b75">
                <div className="column-content">
                  <p>
                    <strong>HNI</strong> leverages its extensive experience in human resource consulting to create and
                    develop competency frameworks for technical, behavioral, and leadership roles for major clients in
                    the region. Our speciality lies in providing frameworks that clearly outline the knowledge,
                    abilities, and characteristics required for employees to excel in their roles. By defining the
                    competencies necessary for each position, we empower employees to understand the behaviors and
                    skills valued by the organization, and how their individual performance aligns with the company’s
                    goals and principles. This approach fosters a culture of continuous improvement and goal achievement
                    within your organization.
                  </p>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-65eb316 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlur column col-lg-6 design-5151907">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Human Capital Strategy</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-8cdca56">
                    <div className="column-content">
                      <p>
                        <strong>HNI</strong> team of experienced HR consultants specialize in developing comprehensive
                        Human capital strategies. We focus on areas such as strategic planning, talent management,
                        performance culture, and evaluation to assist organizations in enhancing their internal
                        processes and creating a positive employee experience.
                      </p>
                      <p>
                        By partnering with you, we aim to pinpoint ways to attract, develop, and retain top talent,
                        positioning your workforce as a competitive force in the market
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Column className="col-md-6" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row z-indexUp design-0099fce section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg column offset-lg-0 col-lg-6 offset-md-1 tw:pt-[3.85rem]! tw:pb-[6.6rem]!">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={1200}
                        height={1400}
                        src="/media/2026/10/hr-consultancy-08-policies-back.webp"
                        className="ui-single_image-img attachment-full"
                        alt="Emirati HR manager reviewing an HR policy handbook with a legal advisor"
                        sizes="auto, (max-width: 1200px) 100vw, 1200px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={1200}
                        height={1400}
                        src="/media/2026/10/hr-consultancy-09-policies-front.webp"
                        className="ui-single_image-img attachment-full"
                        alt="Executive signing an approved HR policy document"
                        sizes="auto, (max-width: 1200px) 100vw, 1200px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Column className="offset-lg-0 col-lg-6 offset-md-1 design-7cbfcdf">
              <SectionTitle>
                <h2>HR policies and Procedures</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <TextBlock>
                    <p>
                      As a trusted HR agency in Dubai, <strong>HNI</strong> offers expert HR policy and procedure design
                      services to assist organizations in creating clear and efficient guidelines for managing their
                      human resources.
                    </p>
                    <p>
                      Our services encompass crafting detailed instructions for compliance with HR policies and
                      procedures, fostering a positive organizational culture built on trust, fairness, and inclusivity.
                    </p>
                    <p>
                      By developing strong HR policies and procedures, we help organizations streamline decision-making,
                      standardize processes, improve communication, and enhance the accessibility of HR interactions for
                      employees.
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-d64e016 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-md-6" />
              <div className="bgBlurRed column col-lg-6 design-73f46ca">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Succession Planning</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-8cdca56">
                    <div className="column-content">
                      <p>
                        Our team of experienced HR consultants specialize in delivering effective succession planning
                        services to HR leaders. We focus on identifying crucial roles within the organization and
                        creating a comprehensive strategy to retain and cultivate talent for those positions.
                      </p>
                      <p>
                        Our comprehensive human resource services include designing job roles, fostering employee
                        engagement, aligning organizational needs with employee interests, and integrating the
                        succession plan into performance management. Through this holistic approach, we collaborate with
                        you to build a strong and sustainable talent pipeline for your organization.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <SectionTitle>
                <h2>Workforce Planning</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element design-b6c591b">
                    <div className="column-content">
                      <p>
                        Maximize your organization’s potential with <strong>HNI’s</strong> strategic workforce planning
                        services. By analyzing your current workforce and identifying future needs, we help bridge any
                        skill gaps and ensure that your team is equipped to meet your mission, goals, and overall plan.
                      </p>
                      <p>
                        Our data-driven approach leads to informed business decisions and valuable insights on key
                        metrics such as ease of hiring, time to fill positions, productivity, and turnover rates.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
            <Column className="col-md-6">
              <SectionTitle>
                <h2>Employee Engagement</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-b6c591b">
                    <div className="column-content">
                      <p>
                        At <strong>HNI</strong>, we understand the importance of employee engagement for the success of
                        your organization. Our team of experts specialize in providing consulting services that are
                        tailored to meet the unique needs of your business.
                      </p>
                      <p>
                        We will work with you to design and implement an employee engagement strategy that will not only
                        improve the engagement of your employees but also boost the overall performance of your
                        organization
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote />
      </div>
    </PageFrame>
  );
}
