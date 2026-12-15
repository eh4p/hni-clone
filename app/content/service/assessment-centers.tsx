import {
  Column,
  ContainerRow,
  TextBlock,
  SectionTitle,
  Divider,
  CircleBackdrop,
  ClientQuote,
} from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import { CourseModules, Accordion } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function ServiceAssessmentCenters() {
  return (
    <PageFrame
      title="Assessment Centers"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/assessment-centers/"
      article="post-8740 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-c14a6a1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Assessment Centers</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeIn"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading design-e8847f1 align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    HNI helps organizations assess talent with more clarity, fairness, and confidence.
                    <br /> Build your assessment centre.
                  </Reveal>
                  <div className="site-container container d-flex flex-wrap p-0">
                    <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                      <Reveal
                        as="a"
                        data-appear-animation="fadeInDown"
                        data-appear-animation-delay="1000"
                        className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                        href="/get-in-touch/"
                      >
                        <span className="btn-text" data-text="Speak To Our Team">
                          Speak To Our Team
                        </span>
                        <i className="ui-btn3-icon fas fa-arrow-right" />
                      </Reveal>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-5" />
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
                            width={1200}
                            height={1400}
                            src="/media/2026/10/assessment-03-collage-small.webp"
                            className="ui-single_image-img attachment-full"
                            alt="Assessor reviewing a competency chart on a tablet during a candidate presentation"
                            sizes="(max-width: 1200px) 100vw, 1200px"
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
                          width={1080}
                          height={1350}
                          src="/media/2025/06/HNI-3.jpg.jpeg"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          sizes="(max-width: 1080px) 100vw, 1080px"
                        />
                      </div>
                    </div>
                  </Reveal>
                </Column>
              </div>
            </Column>
            <Column className="col-md-10 offset-lg-0 col-lg-5 offset-md-1 tw:pr-[17px]! tw:pl-[14px]!">
              <SectionTitle>
                <h2>Better Decisions Start With Better Insight.</h2>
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
                      <span className="tw:font-normal!">
                        Performance evaluations should not depend only on opinions, job titles, or day-to-day
                        impressions. Organizations need a clearer way to understand people’s skills, behaviors,
                        strengths, gaps, and future potential.
                      </span>
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
              <ul className="site-info-list">
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:font-normal!">
                      HNI designs assessment and development centres that give leaders practical evidence for talent
                      decisions, succession planning, and employee development.
                    </span>
                  </div>
                </li>
              </ul>
            </Column>
          </ContainerRow>
        </div>
        <CourseModules banner="design-9c09d57" title={"Assessment Solutions"}>
          <div className="block-text_column block-content_element design-a038920">
            <div className="column-content">
              <p>
                <strong>Tools that show the full picture</strong>
                <br /> Different roles need different types of assessment. That is why HNI uses a mix of tools,
                supported by international assessment partners, to measure the areas that matter most for each role,
                level, and business objective.
              </p>
            </div>
          </div>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack togglese601319f7bb1a171f752c539e27c5a82"
            items={[
              {
                title: "Psychometric and Cognitive Assessments",
                content: (
                  <>
                    <p>
                      These assessments help organisations understand how people think, solve problems, and approach
                      work.
                    </p>
                    <p>
                      They are useful for selection, development, leadership planning, and understanding future
                      potential.
                      <br />
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Personality and work-style insights
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          <br /> Cognitive ability measurement
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          <br /> Role-relevant assessment data
                          <br />
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Behavioural Assessments",
                content: (
                  <>
                    <p>Behavioural assessments look at how people act in real work situations.</p>
                    <p>
                      They help highlight communication style, teamwork, decision-making, leadership behaviour, and
                      areas for development.
                      <br />
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Behaviour-based insights
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Workplace performance indicators
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          <br /> Practical development direction
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "360-Degree Feedback",
                content: (
                  <>
                    <p>
                      360-degree feedback collects input from the people who work with the participant from different
                      angles.
                    </p>
                    <p>
                      It helps employees see how they are experienced by managers, peers, direct reports, and
                      stakeholders.
                      <br />
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Multi-source feedback
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Clear strengths and gaps
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Questioning</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Stronger self-awareness</span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Leadership and Team Assessments",
                content: (
                  <>
                    <p>
                      Leadership and team assessments help organisations understand how people lead, influence,
                      collaborate, and contribute to team performance.
                    </p>
                    <p>
                      They are especially useful for leadership pipelines, succession plans, and high-potential
                      development.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Leadership potential insights
                          <br /> k
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Team effectiveness review
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Development-focused feedbac</span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Technical and Functional Tests",
                content: (
                  <>
                    <p>Technical and functional tests measure job knowledge, practical skills, and role readiness.</p>
                    <p>
                      They help organisations check whether employees are prepared for current responsibilities or
                      future roles.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Functional knowledge testing
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Role-specific evaluation
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Objective skills measurement</span>
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Assessment &amp; Development Centre</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[5px]! design-97f0140 align-left tw:[color:var(--site-light-color)]!">
                    Structured evaluation for leaders
                  </h4>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Assessment and development centers are used to evaluate leaders and high-potential employees in
                        a structured, practical way. Instead of depending on one test or one interview, participants go
                        through several job-related exercises.
                      </p>
                      <p>
                        Certified assessors observe how participants think, communicate, solve problems, lead, and
                        respond to realistic business situations. Each activity is linked to specific competencies, so
                        the evaluation stays relevant to the organization’s needs.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
            <Column className="col-md-12 col-lg-6 design-9532a18">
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
                                src="/media/2026/10/assessment-06-development-centre-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Emirati managers debating options in a leadership development centre exercise"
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
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! section-row-has-fill site-inner-container design-f46b441 tw:[--block-column-gap:35px]!">
          <ContainerRow className="ui-column-gap-35 block-column-gap">
            <Column className="col-lg-6">
              <div className="site-sticky">
                <Carousel
                  className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-715c40a"
                  options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1 }}
                >
                  <div className="section-row layout-row inner-row row tw:mt-[25px]! tw:mr-[25px]! tw:mb-[25px]! tw:ml-[25px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-secondary-color)]! tw:rounded-[25px]! section-row-has-fill">
                    <Column className="col-md-2 col-2">
                      <div className="block-single_image block-content_element ui-align_left design-091b938">
                        <div className="column-content">
                          <div className="ui-single_image-wrapper">
                            <Image
                              loading="lazy"
                              decoding="async"
                              width={260}
                              height={182}
                              src="/media/2025/06/hni-svg.svg"
                              className="ui-single_image-img attachment-full"
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                    </Column>
                    <div className="m-b-md column col-md-10 col-10">
                      <div className="column-content column-inner">
                        <h5 className="ui-custom_heading ui-do_custom_heading m-b-none design-97f0140 align-left tw:[color:var(--site-light-color)]!">
                          From Discovery to Reporting
                        </h5>
                        <h3 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-97f0140 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]! tw:font-medium!">
                          Assessment Centre Process
                        </h3>
                        <div className="block-text_column block-content_element design-a038920">
                          <div className="column-content">
                            <p>
                              HNI follows a clear 10-step process to keep the assessment centre organised, fair, and
                              useful from the first meeting to the final report
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Carousel>
              </div>
            </Column>
            <Column className="col-lg-6">
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <SectionTitle>
                    <h3>Preparation Phase</h3>
                  </SectionTitle>
                  <Divider />
                  <div className="site-process">
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">1</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Discovery</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            We start by understanding the organisation, the target roles, the business context, and the
                            purpose of the assessment
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">2</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Identify Assessment Criteria</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            We start by understanding the organisation, the target roles, the business context, and the
                            purpose of the assessment
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">3</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Define Performance Indicators</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            We clarify what strong performance looks like for each competency
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">4</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Design and Select Assessment Methods</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            The right mix of tools, interviews, exercises, and simulations is selected.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <SectionTitle>
                    <h3>Execution Phase</h3>
                  </SectionTitle>
                  <Divider />
                  <div className="site-process">
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">1</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Design Rating Scales</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            Clear rating scales are prepared to keep the evaluation consistent.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">2</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Administer Assessment Centre</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            Participants complete the selected exercises while assessors observe and document evidence.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">3</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Assessment Centre Analysis</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            Assessors review the results, compare evidence, and analyse participant performance.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">4</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Conduct Feedback Sessions</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            Participants receive feedback on their strengths, gaps, and development areas.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <SectionTitle>
                    <h3>Reporting Phase</h3>
                  </SectionTitle>
                  <Divider />
                  <div className="site-process">
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">1</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Communicate Individual Development Plans</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            Each participant receives an IDP connected to their results and future growth.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="process-step-circle">
                        <strong className="process-step-circle-content">2</strong>
                      </div>
                      <div className="process-step-content">
                        <h4 className="step-item-title">Submit Final Report</h4>
                        <div className="process-step-desc">
                          <span className="tw:font-normal!">
                            The organisation receives a final report with clear findings, insights, and recommendations
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-defac83 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlurRed column col-lg-6 design-d38c1c7">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Why Choose HNI?</h2>
                  </SectionTitle>
                  <Divider light className="tw:mb-[30px]!" />
                  <div className="site-u-heading design-3ab3ada">
                    <div className="site-u-sub-heading">
                      <h4>
                        <span className="tw:text-white!">Assessment expertise with real value</span>
                      </h4>
                      <p>
                        <span className="tw:font-normal!">
                          <span className="tw:text-white!">
                            HNI’s assessment work is built to support better decisions, not just produce reports. The
                            goal is to help organizations see talent more clearly and turn assessment results into
                            useful development action
                          </span>
                          .
                        </span>
                        ​
                      </p>
                    </div>
                  </div>
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Better succession planning decisions</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Assessment results help leaders see who is ready now, who needs support, and who can grow
                            into future roles
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Stronger leadership pipelines</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            HNI helps organizations build clearer development paths for leaders and high-potential
                            employees.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Identification of hidden gaps and strengths</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Some strengths and development needs do not appear in daily work. A structured assessment
                            brings them to the surface.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Higher return on training investment</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            When gaps are clear, training can be directed to the right people and the right skills.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Stronger talent and strategy alignment</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Assessment insights help connect people’s decisions with business priorities.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Dedicated delivery team</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            HNI provides operations support, project managers, and experienced assessors for both small
                            and large groups.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Increased accuracy and objectivity</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Structured tools, rating scales, and multiple evidence points help reduce bias.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0ba0acd">
                      <i className="site-info-icon far fa-check-circle" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-white!">
                          <b>Arabic tools and reports</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Assessment tools, bespoke simulations, and reports can be delivered in Arabic when needed.
                          </span>
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <Column className="col-md-6" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row z-indexUp tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! section-row-has-fill site-inner-container design-f46b441 tw:[--block-column-gap:35px]!">
          <ContainerRow className="ui-column-gap-35 block-column-gap">
            <Column className="col-md-5">
              <div className="section-row layout-row inner-row row tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#f5f5f5]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h3 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]!">
                    Recent Assessment Projects
                  </h3>
                  <h4 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Assessment centres across key sectors
                  </h4>
                  <TextBlock>
                    <p>
                      <strong>HNI</strong> has implemented assessment and development centers for government entities,
                      aviation leaders, oil and gas organizations, and other major sectors. Each project was built
                      around clear competencies, structured tools, and practical development outcomes.
                    </p>
                  </TextBlock>
                </Column>
              </div>
            </Column>
            <Column className="col-md-7">
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "Government Senior Managers",
                    content: (
                      <>
                        <p>
                          <strong>HNI</strong> assessed <strong>150 governmental senior managers</strong> through a
                          leadership development center covering 10 leadership competencies.
                        </p>
                        <p>
                          <strong>Assessment Methods:</strong>
                        </p>
                        <ul>
                          <li>Psychometric assessment</li>
                          <li>Cognitive assessment</li>
                          <li>Competency-based interviews</li>
                          <li>Analysis case study</li>
                          <li>Group discussion</li>
                          <li>Role plays</li>
                        </ul>
                        <p>
                          <strong>Outcome:</strong> Detailed Arabic reports followed by a leadership development track
                          for the top 40+ participants.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Aviation Industry Leaders",
                    content: (
                      <>
                        <p>
                          <strong>HNI</strong> assessed <strong>120 leaders in the aviation industry</strong> through a
                          leadership development centre covering 10 leadership competencies.
                        </p>
                        <p>
                          <strong>Assessment Methods:</strong>
                        </p>
                        <ul>
                          <li>Psychometric assessment</li>
                          <li>Competency-based interviews</li>
                          <li>Group discussion</li>
                          <li>Role plays</li>
                        </ul>
                        <p>
                          <strong>Outcome:</strong> Detailed English reports followed by leadership development tracks
                          delivered in batches.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Oil and Gas Industry Leaders",
                    content: (
                      <>
                        <p>
                          <strong>HNI</strong> assessed <strong>150 governmental senior managers</strong> through a
                          leadership development center covering 10 leadership competencies.
                        </p>
                        <p>
                          <strong>Assessment Methods:</strong>
                        </p>
                        <ul>
                          <li>Psychometric assessment</li>
                          <li>Cognitive assessment</li>
                          <li>Competency-based interviews</li>
                          <li>Analysis case study</li>
                          <li>Group discussion</li>
                          <li>Role plays</li>
                        </ul>
                        <p>
                          <strong>Outcome:</strong> Detailed Arabic reports followed by a leadership development track
                          for the top 40+ participants.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Aviation Industry Leaders",
                    content: (
                      <>
                        <p>
                          <strong>HNI</strong> assessed <strong>145 leaders in the oil and gas sector</strong> through a
                          leadership development centre focused on key leadership competencies.
                        </p>
                        <p>
                          <strong>Assessment Methods:</strong>
                        </p>
                        <ul>
                          <li>Psychometric assessment</li>
                          <li>Strength-based assessment</li>
                        </ul>
                        <p>
                          <strong>Outcome:</strong> Detailed English reports followed by leadership development tracks
                          delivered in batches.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-b3a0c37 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">HNI Assessment Impact</h2>
                  </SectionTitle>
                  <Divider light className="tw:mb-[30px]!" />
                  <h4 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-light-color)]!">
                    Experience that supports scale
                  </h4>
                  <div className="block-text_column block-content_element boxFaqBlack design-a038920">
                    <div className="column-content">
                      <p>
                        HNI has delivered assessment and development projects across major sectors, giving organisations
                        practical insight into talent, leadership readiness, and development needs.
                      </p>
                      <p>
                        <strong>Key Highlights:</strong>
                      </p>
                      <ul className="boxFaq-list">
                        <li>
                          <i className="site-info-icon fas fa-check" /> 1000+ participants assessed
                        </li>
                        <li>
                          <i className="site-info-icon fas fa-check" /> 30+ respected entities assessed and coached
                        </li>
                        <li>
                          <i className="site-info-icon fas fa-check" /> 08+ assessment partners
                        </li>
                        <li>
                          <i className="site-info-icon fas fa-check" /> GCC experience and exposure
                        </li>
                        <li>
                          <i className="site-info-icon fas fa-check" /> Arabic and English reports available
                        </li>
                        <li>
                          <i className="site-info-icon fas fa-check" /> Bespoke simulation exercises
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <Column className="col-md-6" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row z-indexUp tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-7ec133a no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-94667b2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={800}
                                height={800}
                                src="/media/2026/10/assessment-09-faq-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Smiling Emirati HR assessor holding a tablet"
                                sizes="auto, (max-width: 800px) 100vw, 800px"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Frequently Asked Questions</h2>
              </SectionTitle>
              <Divider className="tw:mb-[50px]!" />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "What are performance evaluations?",
                    content: (
                      <>
                        <p>
                          Performance evaluations are structured ways to assess an employee’s skills, behaviours,
                          strengths, gaps, and readiness for current or future roles.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "What is an employee performance evaluation?",
                    content: (
                      <>
                        <p>
                          An employee performance evaluation reviews how someone performs against specific criteria,
                          competencies, or role expectations. It may include assessments, interviews, feedback,
                          simulations, and development recommendations.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "What is an assessment and development center?",
                    content: (
                      <>
                        <p>
                          An assessment and development center is a structured process where participants complete
                          job-related exercises while trained assessors observe and evaluate their performance against
                          defined competencies.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Can HNI deliver assessments in Arabic and English?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can deliver assessment centers, tools, simulations, feedback sessions, and reports in
                          Arabic and English based on the organization’s needs.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "What happens after the assessment is complete?",
                    content: (
                      <>
                        <p>
                          After the assessment, HNI can provide reports, feedback sessions, individual development
                          plans, coaching journeys, and development tracks to help participants improve.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote />
      </div>
    </PageFrame>
  );
}
