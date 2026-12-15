import {
  Column,
  ContainerRow,
  TextBlock,
  SectionTitle,
  Divider,
  BrandShape,
  CircleBackdrop,
  ClientQuote,
} from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import { Accordion, Topics } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function ServiceCoaching() {
  return (
    <PageFrame
      title="Coaching"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/coaching/"
      article="post-6907 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-ca93195 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12">
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-6">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-3ab3ada design-80dbc9a"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Executive Coaching for Leaders</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    HNI supports leaders, managers, and high-potential employees in building clearer thinking, stronger
                    habits, and greater leadership impact
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Start Your Coaching Journey">
                        Start Your Coaching Journey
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
                            width={1200}
                            height={1600}
                            src="/media/2026/10/coaching-03-collage-small.webp"
                            className="ui-single_image-img attachment-full"
                            alt="Young Emirati manager listening thoughtfully during a coaching conversation"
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
                          width={1200}
                          height={1600}
                          src="/media/2026/10/coaching-04-collage-large.webp"
                          className="ui-single_image-img attachment-full"
                          alt="Emirati woman executive in a coaching session with her coach over coffee"
                          sizes="(max-width: 1200px) 100vw, 1200px"
                        />
                      </div>
                    </div>
                  </Reveal>
                </Column>
              </div>
            </Column>
            <Column className="col-md-10 offset-lg-0 col-lg-5 offset-md-1 tw:pr-[17px]! tw:pl-[14px]!">
              <SectionTitle>
                <h2>Coaching That Builds Better Leaders</h2>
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
                      Good leadership is not built by reading about it once or attending one session. It grows through
                      reflection, practice, honest conversations, and small changes that become part of how a person
                      leads every day.
                    </p>
                    <p>
                      <strong>HNI’s</strong> coaching programs help people understand themselves better, work on real
                      goals, and apply new behaviors in the workplace.
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! section-row-has-fill site-inner-container design-f46b441 tw:[--block-column-gap:35px]!">
          <ContainerRow className="ui-column-gap-35 block-column-gap">
            <Column className="col-lg-6 design-0452e5b">
              <div className="site-sticky">
                <Carousel
                  className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-715c40a"
                  options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1 }}
                >
                  <div className="section-row layout-row inner-row row tw:mt-[25px]! tw:mr-[25px]! tw:mb-[25px]! tw:ml-[25px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-secondary-color)]! tw:rounded-[25px]! section-row-has-fill">
                    <Column className="col-md-12 col-2">
                      <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-a58e150 align-left tw:[color:var(--site-light-color)]!">
                        Different Roles Need Different Coaching
                      </h4>
                      <h3 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-3686d03 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]! tw:tracking-0!">
                        Coaching for Every Leadership Stage
                      </h3>
                      <div className="block-text_column block-content_element design-a038920">
                        <div className="column-content">
                          <p>
                            A graduate starting out does not need the same coaching journey as a senior executive. The
                            challenges are different, the pressure is different, and the conversations need to be
                            different too.
                          </p>
                          <p>
                            HNI adapts each coaching journey around the participant’s level, role, goals, and current
                            leadership challenges
                          </p>
                        </div>
                      </div>
                    </Column>
                  </div>
                </Carousel>
              </div>
            </Column>
            <Column className="col-lg-6 tw:pl-[20px]!">
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Graduate coaching
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      Graduate coaching helps young professionals start their careers with more confidence and
                      awareness.
                    </p>
                    <p>
                      It focuses on communication, workplace readiness, and how to learn and grow in a professional
                      environment.
                    </p>
                    <p>
                      <strong>Focus Areas:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Communication
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Career confidence
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Learning agility
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Manager and Supervisor Coaching
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      Moving into management is not always easy. People often need to shift from doing the work
                      themselves to leading others through it.
                    </p>
                    <p>
                      This coaching track supports managers and supervisors as they build better delegation, feedback,
                      and team leadership habits.
                    </p>
                    <p>
                      <strong>Focus Areas:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Delegation
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Feedback conversations
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Team management
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Senior Management Coaching
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      Senior managers often work across teams, priorities, and business challenges at the same time.
                    </p>
                    <p>
                      This coaching journey helps them strengthen influence, decision-making, and leadership presence in
                      wider organizational settings.
                    </p>
                    <p>
                      <strong>Focus Areas:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Influence
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Decision-making
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Leadership presence
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Executive Coaching
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      Executive coaching is designed for leaders who carry major responsibility and influence across the
                      organization.
                    </p>
                    <p>
                      It gives senior leaders a focused space to reflect, challenge their thinking, and work on the
                      behaviors that shape business and people outcomes.
                    </p>
                    <p>
                      <strong>Focus Areas:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Strategic thinking
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Executive presence
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Behavioral leadership growth
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row p-t-xxl pb-5 fixed_background overlay design-ed16bc6 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-058be1a">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[8%]! tw:pl-[8%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase tw:text-[1.2em]! tw:[color:var(--site-light-color)]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    Coaching Model
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-fe1cec7 design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:[color:var(--site-light-color)]! tw:mb-[24px]!">
                        Analyse - Internalize - Sustain
                      </h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <hr className="separator-line tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center solid tw:bg-[#bb2774]! tw:h-[1px]! tw:w-[10%]!" />
                  </div>
                  <Reveal
                    as="div"
                    className="site-u-heading ml-auto mr-auto m-b-xxl pb-2 design-a3021ed design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading tw:[color:var(--site-light-color)]!">
                      HNI’s coaching program follows the ABC model, inspired by the work of Anne Ribbers and Alexander
                      Waringa. The model gives the journey a clear flow: understand the current situation, work on
                      practical goals, then make the change last.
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
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/Services.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Analyse</h3>
                        <p>
                          The first step is to understand where the participant is now and where they want to go. The
                          coach works with the participant to set goals that are realistic, relevant, and connected to
                          their role.
                        </p>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/operation-excellence.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Internalise</h3>
                        <p>
                          This is where the real work begins. The participant starts taking smaller steps towards the
                          agreed goals, with space to reflect, practice, and receive feedback. Progress becomes easier
                          to see when the goal is broken into actions that can be applied at work.
                        </p>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#ffffff]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/leadership-1.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Sustain</h3>
                        <p>
                          The aim is not a short burst of improvement. The aim is to help new behaviors continue after
                          the coaching journey ends. HNI supports participants in turning progress into leadership
                          habits they can keep using.
                        </p>
                      </div>
                    </div>
                  </Column>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row z-indexUp tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-6 design-866b344">
              <SectionTitle>
                <h2>Coaching Stages</h2>
              </SectionTitle>
              <Divider />
              <h4 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[5px]! design-97f0140 align-left">
                From Insight to Progress
              </h4>
              <div className="block-text_column block-content_element tw:mb-[20px]! design-f234b75">
                <div className="column-content">
                  <p>
                    <strong>HNI</strong> follows a clear coaching journey so participants know what to expect, where
                    they are in the process, and how progress will be reviewed
                  </p>
                </div>
              </div>
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-585c188 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-6e960bc">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={800}
                                height={800}
                                src="/media/2026/10/coaching-06-stages-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Emirati professional writing development goals during a coaching session"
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
            <Column className="col-lg-6 tw:mt-[80px]!">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <Accordion
                    className="site-toggles block-content_element boxFaqMain"
                    items={[
                      {
                        title: "Preparation Stage",
                        content: (
                          <>
                            <p>
                              Before coaching begins, the participant’s development needs are reviewed so the journey
                              starts with the right focus.
                            </p>
                            <p>
                              <strong>Includes:</strong>
                            </p>
                            <ul>
                              <li>Review of IDPs</li>
                              <li>Review of competencies</li>
                              <li>360-degree leadership assessment, if needed</li>
                            </ul>
                          </>
                        ),
                        active: true,
                        compact: true,
                      },
                      {
                        title: "Design Stage",
                        content: (
                          <>
                            <p>
                              The coaching journey is then shaped around the participant, the organisation’s
                              expectations, and the available inputs.
                            </p>
                            <p>
                              <strong>Includes:</strong>
                            </p>
                            <ul>
                              <li>Mapping the coaching journey</li>
                              <li>Communication plan</li>
                              <li>Coaching orientation session</li>
                              <li>Chemistry sessions and pairing</li>
                              <li>Scheduling coaching sessions</li>
                            </ul>
                          </>
                        ),
                        compact: true,
                      },
                      {
                        title: "Implementation Stage",
                        content: (
                          <>
                            <p>
                              This is where coaching sessions begin. The participant works with the coach on reflection,
                              goals, behaviors, and practical workplace application.
                            </p>
                            <p>
                              <strong>Includes:</strong>
                            </p>
                            <ul>
                              <li>Coaching sessions</li>
                              <li>Ongoing support</li>
                              <li>Practical workplace application</li>
                            </ul>
                          </>
                        ),
                        compact: true,
                      },
                      {
                        title: "Completion Stage",
                        content: (
                          <>
                            <p>
                              At the end of the journey, progress is reviewed and documented so the participant and
                              organization can see what has changed.
                            </p>
                            <p>
                              <strong>Includes:</strong>
                            </p>
                            <ul>
                              <li>360-degree leadership assessment, if needed</li>
                              <li>Individual progress reports</li>
                              <li>Coaching program closure</li>
                            </ul>
                          </>
                        ),
                      },
                    ]}
                  />
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row p-t-xxl pb-5 fixed_background overlay design-1dbde1c section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-058be1a">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:mb-[30px]! tw:pr-[8%]! tw:pb-[0%]! tw:pl-[8%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase tw:text-[1.2em]! tw:[color:var(--site-light-color)]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    Coaching Impact
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-fe1cec7 design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:[color:var(--site-light-color)]! tw:mb-[24px]!">
                        Turning Coaching Into Daily Leadership Practice
                      </h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <hr className="separator-line tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center solid tw:bg-[#bb2774]! tw:h-[1px]! tw:w-[10%]!" />
                  </div>
                  <Reveal
                    as="div"
                    className="site-u-heading ml-auto mr-auto m-b-xxl pb-2 design-a3021ed design-39713dd tw:mb-0!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading tw:[color:var(--site-light-color)]!">
                      &gt;HNI works with organizations that want coaching to become more than a series of sessions. The
                      focus is on helping leaders turn reflection and feedback into everyday actions.
                    </div>
                  </Reveal>
                </Column>
              </Reveal>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-4 ccols-lg-4 ccols-md-3 ccols-sm-2 ccols-1 IconServ stage-margin design-f71293d"
                options={{
                  stagePadding: 30,
                  margin: 10,
                  autoplayTimeout: 5000,
                  items: 4,
                  xl: 4,
                  lg: 4,
                  md: 3,
                  sm: 2,
                  xs: 1,
                  dots: true,
                }}
              >
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-c7fa6db tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-light-color)]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <div className="counter_prefix mycust">+</div>
                        <Reveal
                          as="div"
                          className="stats-number"
                          data-speed="3"
                          data-counter-value="10"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust">K</div>
                        <div className="stats-text">Coaching Hours</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-c7fa6db tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-light-color)]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <div className="counter_prefix mycust">+</div>
                        <Reveal
                          as="div"
                          className="stats-number"
                          data-speed="3"
                          data-counter-value="30"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">Internationally Certified Coaches</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-c7fa6db tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-light-color)]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <div className="counter_prefix mycust">+</div>
                        <Reveal
                          as="div"
                          className="stats-number"
                          data-speed="3"
                          data-counter-value="3"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust">K</div>
                        <div className="stats-text">Participants</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-c7fa6db tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-light-color)]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <div className="counter_prefix mycust">+</div>
                        <Reveal
                          as="div"
                          className="stats-number"
                          data-speed="3"
                          data-counter-value="500"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">Coaching Training Days</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-c7fa6db tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-light-color)]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <div className="counter_prefix mycust">+</div>
                        <Reveal
                          as="div"
                          className="stats-number"
                          data-speed="3"
                          data-counter-value="97"
                          data-separator="%"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">Satisfaction Rate</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-c7fa6db tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-light-color)]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <div className="counter_prefix mycust">+</div>
                        <Reveal
                          as="div"
                          className="stats-number"
                          data-speed="3"
                          data-counter-value="3"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust">K</div>
                        <div className="stats-text">Progress Reports and IDPs</div>
                      </div>
                    </div>
                  </Column>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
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
                        width={1146}
                        height={1373}
                        src="/media/2025/06/Emirati-executive-coach-taking-notes-during-a-session.png"
                        className="ui-single_image-img attachment-full"
                        alt="Emirati executive coach taking notes during a session"
                        sizes="auto, (max-width: 1146px) 100vw, 1146px"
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
                        src="/media/2026/10/coaching-09-why-choose-front.webp"
                        className="ui-single_image-img attachment-full"
                        alt="Emirati coach and leader reviewing a development plan on a tablet"
                        sizes="auto, (max-width: 1200px) 100vw, 1200px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Column className="offset-lg-0 col-lg-6 offset-md-1 design-7cbfcdf">
              <SectionTitle>
                <h2>Why Choose HNI Coaching?</h2>
              </SectionTitle>
              <Divider />
              <h4 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[5px]! design-97f0140 align-left">
                Practical Coaching With Real Behavioral Change
              </h4>
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <TextBlock>
                    <p>
                      HNI combines certified coaches, practical tools, and regional business understanding to build
                      coaching journeys that feel relevant to the participant and useful for the organization.
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
              <ul className="site-info-list">
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <b>Certified Coaching Expertise</b>
                      <b>
                        <br />
                      </b>
                      <span className="tw:font-normal!">
                        HNI works with internationally certified coaches who understand leadership challenges across
                        different roles, levels, and industries
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <b>Practical Coaching Toolkit</b>
                      <b>
                        <br />
                      </b>
                      <span className="tw:font-normal!">
                        The coaching approach uses trusted tools and models, including GROW, SPIN feedback, and
                        mentoring techniques.
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <b>Flexible Delivery Modalities</b>
                      <b>
                        <br />
                      </b>
                      <span className="tw:font-normal!">
                        Coaching can be delivered face to face, virtually, or through a blended format based on the
                        organization’s needs.
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <b>Multi-Level Coaching Journeys</b>
                      <b>
                        <br />
                      </b>
                      <span className="tw:font-normal!">
                        HNI supports fresh graduates, first-line managers, senior leaders, executives, and
                        high-potential employees.
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <b>Development Linked to Business Goals</b>
                      <b>
                        <br />
                      </b>
                      <span className="tw:font-normal!">
                        Each journey can be connected to competencies, IDPs, leadership expectations, and organizational
                        priorities.
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-3a319b3 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-md-6" />
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <Accordion
                    className="site-toggles block-content_element boxFaqMain boxFaqBlack"
                    items={[
                      {
                        title: "Coaching Toolkit",
                        content: (
                          <Topics
                            items={[
                              <>
                                Ivy league coaching toolkit
                                <br />
                              </>,
                              <>
                                Individual development plans
                                <br />
                              </>,
                              <>
                                <span className="tw:text-white!">
                                  Progress
                                  <br /> reports
                                </span>
                              </>,
                              <>
                                <span className="tw:text-white!">
                                  <br /> 360-degree leadership assessment, if needed
                                </span>
                              </>,
                            ]}
                          />
                        ),
                        active: true,
                        compact: true,
                      },
                      {
                        title: "Coaching Standards",
                        content: (
                          <Topics
                            items={["The phases of negotiation process", "Good negotiation vs bad negotiation"]}
                          />
                        ),
                        compact: true,
                      },
                      {
                        title: "Coaching Modality",
                        content: (
                          <Topics
                            items={[
                              <>
                                <span className="tw:text-white!">Face-to-face coaching</span>
                              </>,
                              <>
                                Virtual coaching
                                <br />
                              </>,
                              <>
                                <span className="tw:text-white!">Blended coaching journeys</span>
                              </>,
                            ]}
                          />
                        ),
                        compact: true,
                      },
                      {
                        title: "Coaching Multi-Layer Support",
                        content: (
                          <Topics
                            items={[
                              <>
                                Fresh graduates
                                <br />
                              </>,
                              <>
                                First-line managers
                                <br />
                              </>,
                              "Executives",
                              <>
                                High-potential employees
                                <br />
                              </>,
                            ]}
                          />
                        ),
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row z-indexUp tw:mt-0! tw:pt-[50px]! tw:pb-[50px]! tw:bg-[#333333]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row ui-column-gap-35 block-column-gap section-row-o-content-middle section-row-flex tw:[--block-column-gap:35px]!">
                <Column className="col-md-10">
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! align-left text-uppercase tw:text-[2em]! tw:[color:var(--site-light-color)]! tw:font-normal!"
                  >
                    Turn Coaching Into Leadership Practice
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-f148075 design-3ab3ada tw:mb-[20px]! tw:pb-0!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading tw:[color:var(--site-light-color)]!">
                      HNI helps organizations build coaching journeys that move beyond conversation and into everyday
                      leadership behavior.
                    </div>
                  </Reveal>
                  <div className="ui-btn3-container but-left ui-btn3-center tw:mb-0! ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInUp"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-borders btn-md btn-light tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Speak to Our Team">
                        Speak to Our Team
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-2">
                  <div className="block-single_image block-content_element ui-align_left">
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
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row z-indexUp tw:pt-[80px]! tw:pb-[80px]! tw:bg-[var(--site-light-color)]! section-row-has-fill site-inner-container design-f46b441">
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
                                src="/media/2026/10/coaching-11-faq-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Smiling Emirati leader after a coaching session"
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
                    title: "What is executive coaching?",
                    content: (
                      <>
                        <p>
                          Executive Coaching is a focused one-to-one development journey for senior leaders. It helps
                          them reflect, improve leadership behaviors, and strengthen their impact on people and business
                          results.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "What is the difference between executive coaching and leadership coaching?",
                    content: (
                      <>
                        <p>
                          Executive coaching usually supports senior leaders and executives. Leadership coaching can
                          support different levels, including managers, supervisors, senior management, and
                          high-potential employees.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Who can benefit from HNI’s coaching programs?",
                    content: (
                      <>
                        <p>
                          HNI provides coaching for graduates, managers, supervisors, senior management, executives, and
                          high-potential employees. The journey is adapted to the participant’s role and goals.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Can coaching be delivered virtually?",
                    content: (
                      <>
                        <p>
                          Yes. Coaching can be delivered face to face, virtually, or through a blended format depending
                          on the organization’s needs, location, and schedule.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "How does HNI measure coaching progress?",
                    content: (
                      <>
                        <p>
                          Progress can be measured through IDPs, progress reports, feedback sessions, competency
                          reviews, and 360-degree leadership assessments when needed.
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
