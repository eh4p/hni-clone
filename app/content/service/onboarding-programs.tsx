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
import { Accordion } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function ServiceOnboardingPrograms() {
  return (
    <PageFrame
      title="Onboarding Programs"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/onboarding-programs/"
      article="post-6913 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-80e1c20 section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Onboarding Process That Works</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    HNI helps new employees feel welcomed, guided, and ready to start with confidence.
                  </Reveal>
                  <div className="site-container container d-flex flex-wrap p-0 design-4e37a79">
                    <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                      <Reveal
                        as="a"
                        data-appear-animation="fadeInDown"
                        data-appear-animation-delay="1000"
                        className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                        href="/get-in-touch/"
                      >
                        <span className="btn-text" data-text="Build Your Onboarding Program">
                          Build Your Onboarding Program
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
                            width={1000}
                            height={1200}
                            src="/media/2026/10/onboarding-03-collage-small.webp"
                            className="ui-single_image-img attachment-full"
                            alt="Emirati mentor showing a new colleague around the office on his first day"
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
                          src="/media/2026/10/onboarding-04-collage-large.webp"
                          className="ui-single_image-img attachment-full"
                          alt="New Emirati employee opening her welcome kit at her desk"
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
                <h2>Onboarding That Helps People Settle In</h2>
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
                        The first few days can shape how a new employee feels about the company. A good onboarding
                        process gives them more than policies and documents. It helps them understand the culture, the
                        people, the expectations, and where they fit.
                      </span>
                    </p>
                    <p>
                      At HNI, we build onboarding journeys around the triple As: Accommodating, Assimilating and
                      Accelerating.
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! section-row-has-fill site-inner-container design-f46b441 tw:[--block-column-gap:35px]!">
          <ContainerRow className="align-items-start ui-column-gap-35 block-column-gap">
            <Column className="col-md-6">
              <div className="site-sticky">
                <Carousel
                  className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-715c40a"
                  options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1 }}
                >
                  <div className="section-row layout-row inner-row row tw:mt-[25px]! tw:mr-[25px]! tw:mb-[25px]! tw:ml-[25px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-primary-color)]! tw:rounded-[25px]! section-row-has-fill">
                    <Column className="col-md-2 col-2">
                      <div className="block-single_image block-content_element ui-align_left design-091b938">
                        <div className="column-content">
                          <div className="ui-single_image-wrapper">
                            <Image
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
                        <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-a58e150 align-left tw:[color:var(--site-light-color)]!">
                          Clear journeys for a better start
                        </h4>
                        <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-a58e150 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]!">
                          Our Onboarding Solutions
                        </h4>
                        <div className="block-text_column block-content_element design-a038920">
                          <div className="column-content">
                            <p>
                              Onboarding should feel simple, warm, and organized. HNI creates content, tools, and
                              activities that help new employees move through their first days and weeks with less
                              confusion and more confidence.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Carousel>
              </div>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-c4fed88"
                options={{
                  margin: 10,
                  autoplayTimeout: 5000,
                  items: 1,
                  xl: 1,
                  lg: 1,
                  md: 1,
                  sm: 1,
                  xs: 1,
                  dots: true,
                }}
              ></Carousel>
            </Column>
            <Column className="col-md-6">
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Welcome Kit :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    A Warm First Impression
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>A welcome kit helps new employees feel expected, not just added to the system.</p>
                    <p>
                      It can include branded materials, useful resources, company information, and simple tools for the
                      first days.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Branded onboarding materials
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Useful employee resources
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Strong first impression
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Welcome Videos :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Messages From Leadership
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>Welcome videos help new employees hear directly from the management team.</p>
                    <p>They can introduce the company’s vision, values, and direction in a more personal way.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Leadership messages
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Culture and values introduction
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Personalized welcome experience
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Instructor-Led Videos :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Guidance From Day One
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>
                      Instructor-led videos give new employees a clear introduction to the company, role, or department.
                    </p>
                    <p>
                      They make important information easier to follow and available whenever the new joiner needs it.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Clear expert-led explanations
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Professional video production
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Easy access for new joiners
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    3D Videos :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Bringing the Workplace to Life
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>3D videos make onboarding content more visual and easier to remember.</p>
                    <p>
                      They can explain workplace situations, safety points, internal processes, or company culture
                      without making the content feel heavy.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Engaging visual storytelling
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Realistic workplace scenes
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Customized company content
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Simulation-Based Learning :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Practice Before Real Work
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>
                      Simulation-based learning gives new joiners a safe space to practice before they face real tasks
                      or situations.
                    </p>
                    <p>It helps build confidence and reduces the stress of learning everything on the job.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Safe practice environment
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Hands-on learning experience
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Stronger role readiness
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Digital Activities and Games :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    More Active Onboarding
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>Digital activities and games make onboarding feel less passive.</p>
                    <p>
                      They help new employees review information, answer questions, complete challenges, and stay
                      involved throughout the journey.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Interactive learning activities
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Knowledge checks
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Gamified experience
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Customised Activities :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Built Around Your Culture
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>Customized activities help new employees understand how things work inside your organization.</p>
                    <p>
                      They can reflect your culture, values, internal language, processes, and everyday work situations.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Company-specific content
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Culture-focused activities
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Tailored employee experience
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Training Capsules :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Short, Focused Learning
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>Training capsules break important onboarding topics into short learning pieces.</p>
                    <p>They are useful when employees need to understand key information without feeling overloaded.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Short learning content
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Easy knowledge retention
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Clear topic structure
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    360 Videos :
                  </h4>
                  <h5 className="ui-custom_heading ui-do_custom_heading m-b-none tw:mb-[15px]! design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                    Immersive Workplace Introduction
                  </h5>
                  <Divider />
                  <TextBlock>
                    <p>
                      360 videos give new employees a closer look at the workplace, site, or operational environment.
                    </p>
                    <p>
                      They are useful for virtual tours, safety awareness, facility introductions, and role-based
                      onboarding.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Immersive learning experience
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Virtual workplace tours
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Strong visual engagement
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-bf6954a section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">
                      Create an Onboarding Process People Remember
                    </h2>
                  </SectionTitle>
                  <Divider light className="tw:mb-[30px]!" />
                  <div className="block-text_column block-content_element design-a038920">
                    <div className="column-content">
                      <p>
                        HNI helps organisations build onboarding journeys that feel organised, engaging, and easy to
                        follow from the first day.
                      </p>
                    </div>
                  </div>
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <strong>Triple As Approach</strong>
                        <br />
                        We build onboarding around Accommodating, Assimilating, and Accelerating new team members, so
                        they can settle in faster and with more clarity.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <strong>Customized Employee Journeys</strong>
                        <br />
                        Every onboarding process is shaped around your company’s culture, roles, values, systems, and
                        way of working
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <strong>Proven Implementation Experience</strong>
                        <br />
                        HNI has implemented onboarding programs for major organizations, including the Saudi government
                        sector, during 2024–2025, as well as for clients such as Miral, Bank Misr, and the Ministry of
                        HR.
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
                                src="/media/2026/10/onboarding-06-faq-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Smiling new Emirati employee holding his staff badge on his first day"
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
                    title: "What is an onboarding process?",
                    content: (
                      <>
                        <p>
                          An onboarding process is the journey that helps new employees understand the company, their
                          role, the culture, and the tools they need to start work with confidence.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Why is onboarding important for companies?",
                    content: (
                      <>
                        <p>
                          Onboarding helps new employees settle in faster, understand expectations, and feel more
                          connected to the organization from the beginning.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Can HNI customise the onboarding process for our organisation?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can customise the onboarding journey based on your culture, values, departments,
                          roles, locations, and business goals.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Is digital onboarding suitable for large organisations?",
                    content: (
                      <>
                        <p>
                          Yes. Digital onboarding is useful for large organisations because it helps deliver a
                          consistent experience across departments, branches, and locations.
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
