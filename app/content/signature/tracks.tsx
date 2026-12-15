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
import Carousel from "@/app/components/Carousel";
import { RelatedPrograms, Accordion, ProgramBreadcrumb } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function SignatureEmergingLeadersProgram() {
  return (
    <PageFrame
      title="Emerging Leaders Program"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-8233 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-4808ceb site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Emerging Leaders Program</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Prepare your next generation of leaders to make the shift from managing tasks to leading people —
                    covering transformational leadership, emotional intelligence, coaching, conflict resolution, and
                    confident decision-making.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-d3efd59 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Develop Your Next Leaders">
                        Develop Your Next Leaders
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <Reveal
          as="div"
          className="section-row layout-row row top-row design-3f35485 site_stretch_css stretch_row_css section-row-has-fill design-f46b441"
          data-appear-animation="fadeInDown"
        >
          <Column className="col-md-6">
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
                          width={1161}
                          height={1355}
                          src="/media/2025/06/Emerging-Leaders-Program-3.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          sizes="(max-width: 1161px) 100vw, 1161px"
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
                        width={1037}
                        height={1517}
                        src="/media/2025/06/Emerging-Leaders-Program-2.png"
                        className="ui-single_image-img attachment-full"
                        alt="Emerging Leaders Program"
                        sizes="(max-width: 1037px) 100vw, 1037px"
                      />
                    </div>
                  </div>
                </Reveal>
              </Column>
            </div>
          </Column>
          <Column className="col-md-6">
            <SectionTitle>
              <h2>Building High-Performance Leaders for Tomorrow.</h2>
            </SectionTitle>
            <Divider />
            <Reveal
              as="div"
              className="section-row layout-row inner-row row"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="300"
            >
              <Column>
                <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                  <div className="column-content">
                    <p>
                      The program covers a wide range of topics, including the difference between managers and leaders,
                      Transformational Leadership, Emotional Intelligence, adapting leadership styles, assertiveness,
                      trust and rapport building, conflict resolution, employee motivation, coaching skills,
                      problem-solving, and decision-making.
                      <br /> Moreover, the program offers elective modules that can be tailored to cover topics such as
                      finance for non-financial managers, HR fundamentals for new managers, and strategic planning.
                    </p>
                  </div>
                </div>
              </Column>
            </Reveal>
          </Column>
        </Reveal>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureEmotionInMotionEmotionalIntelligence() {
  return (
    <PageFrame
      title="Emotion in Motion — Emotional Intelligence"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-20980 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-2a8733b site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Understand Emotions. Respond Better</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Develop greater self-awareness, emotional control, and stronger workplace relationships.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-ac5ca3f ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Explore Emotion in Motion">
                        Explore Emotion in Motion
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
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
                        width={1146}
                        height={1373}
                        src="/media/2026/08/Emotion-in-Motion-—-Emotional-Intelligence-1.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/Emotion-in-Motion-—-Emotional-Intelligence-2.png"
                        className="ui-single_image-img attachment-full"
                        alt="Emotion in Motion — Emotional Intelligence"
                        sizes="(max-width: 1145px) 100vw, 1145px"
                      />
                    </div>
                  </div>
                </div>
                <div className="site-sicon-box tw:mb-0! tw:pt-[0.9rem]! tw:pr-[1rem]! tw:pb-[0.85rem]! tw:pl-[1rem]! tw:bg-[var(--site-light-color)]! tw:rounded-[10px]! join design-70e51e8 style_1 default-icon">
                  <div className="site-sicon-default">
                    <div className="site-just-icon-wrapper site-sicon-img tw:[font-size:var(--site-icon-img-width,150px)]!">
                      <Image
                        decoding="async"
                        className="img-icon"
                        alt="Emotion in Motion Logo"
                        src="/media/2026/08/Emotion-in-Motion-Logo.svg"
                        width={1}
                        height={1}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Turn Self-Awareness Into a Genuine Workplace Advantage</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    Communication is not just about delivering information; it is about creating understanding,
                    influencing decisions, and building relationships that hold up under pressure. HNI Connect,
                    Communication Skills helps professionals move beyond simply sharing information and develop the
                    skills to lead impactful workplace conversations, focusing on three core elements: Words, Voice, and
                    Behavior.
                  </p>
                </div>
              </div>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Most workplace conflict is not a skills problem; it is an unmanaged emotion problem. Built around the
                  five components of emotional intelligence, the program helps participants recognize personal triggers,
                  regulate reactions in real time, and read the emotional cues of colleagues and clients through guided
                  self-assessment and realistic workplace scenarios.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-e39f1c4 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/Emotion-in-Motion-—-Emotional-Intelligence-4.png"
                                className="ui-single_image-img attachment-full"
                                alt="Emotion in Motion — Emotional Intelligence"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Teams led by emotionally intelligent professionals experience less conflict, recover faster from
                        setbacks, and collaborate more effectively under pressure, especially across diverse,
                        multicultural workplaces where reading emotional context accurately builds trust quickly.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-84e4933 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn</h2>
                  </SectionTitle>
                  <Divider light />
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Understand the five core components of emotional intelligence.
                          </div>
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Identify personal emotional triggers and stress responses.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Regulate emotional reactions in real time, under real pressure.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Practice active listening and purposeful questioning.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">Adapt communication styles using DISC insights.</div>
                        <p />
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-3d1ced8 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">Program Modules</h2>
                    </SectionTitle>
                    <Divider light />
                    <ul className="site-info-list design-7942833">
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 1: The Emotional Blueprint: Self-Awareness
                            <br />
                            Mapping personal emotional patterns, triggers, and default reactions.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 2: Taking the Wheel: Self-Regulation
                            <br />
                            Techniques to pause between feeling and response under pressure.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 3: Reading the Room: Empathy and Social Awareness
                            <br />
                            Recognizing emotional signals in others without losing objectivity.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 4: Emotion at Work: Relationships and Resilience
                            <br />
                            Managing conflict and sustaining resilience over the long term.
                          </div>
                          <p />
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox game site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-09cb6e3">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Learning Experiences</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                </Column>
              </Reveal>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-3 ccols-lg-3 ccols-md-3 ccols-sm-2 ccols-1 stage-margin design-b218df6"
                options={{
                  stagePadding: 40,
                  margin: 10,
                  autoplayTimeout: 5000,
                  items: 3,
                  xl: 3,
                  lg: 3,
                  md: 3,
                  sm: 2,
                  xs: 1,
                }}
              >
                <div>
                  <div className="block-single_image block-content_element ui-align_center tw:mt-[10px]! tw:mb-[20px]!">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={1024}
                          height={396}
                          src="/media/2026/08/Emotions-Arena-1-1-1024x396.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Emotions Arena
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW74809896 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW74809896 BCX0">
                            An interactive game-based experience that brings emotional intelligence to life through
                            engaging challenges and real-world scenarios.
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column className="col-md-5">
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-c4fed88"
              options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1, dots: true }}
            >
              <div className="section-row layout-row inner-row row">
                <Column className="col-md-2 col-2">
                  <div className="block-single_image block-content_element ui-align_left design-0421efd">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={512}
                          height={512}
                          src="/media/2025/06/hni-svg-1.svg"
                          className="ui-single_image-img attachment-full"
                          alt="hni svg"
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <div className="m-b-md column col-md-10 col-10">
                  <div className="column-content column-inner">
                    <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                      Who Should Attend
                    </h4>
                    <TextBlock>
                      <p>
                        <span className="tw:font-normal!">
                          Professionals, managers, and leaders who want stronger self-awareness, better composure under
                          pressure, and stronger workplace relationships.
                        </span>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
          <Column className="col-md-7">
            <SectionTitle>
              <h2>Frequently Asked Questions</h2>
            </SectionTitle>
            <Divider />
            <Accordion
              className="site-toggles block-content_element boxFaqMain"
              items={[
                {
                  title: "Can this program be customized?",
                  content: (
                    <>
                      <div className="site-info-list-item-desc">
                        Yes. HNI adapts scenarios to reflect the specific pressures your teams face.
                      </div>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "Can emotional intelligence actually be trained?",
                  content: (
                    <>
                      <p>
                        Yes. Unlike fixed personality traits, emotional intelligence is a set of learnable, practicable
                        skills.
                      </p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is the training practical?",
                  content: (
                    <>
                      <p>Yes. It combines self-assessment, role-play, and real workplace scenarios.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "What will participants gain?",
                  content: (
                    <>
                      <div className="section-row layout-row row top-row site_stretch_css stretch_row_content_css section-row-has-fill design-f46b441">
                        <div className="ai-training-box column col-md-12">
                          <div className="column-content column-inner">
                            <div className="block-text_column block-content_element">
                              <div className="column-content">
                                <p>
                                  Stronger self-awareness, better emotional regulation, and practical relationship
                                  tools.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="section-row layout-row row top-row design-f46b441">
                        <Column />
                      </div>
                      <div className="section-row layout-row row top-row design-f46b441">
                        <Column>
                          <div className="site-u-heading design-3ab3ada">
                            <div className="site-u-main-heading" />
                          </div>
                        </Column>
                      </div>
                    </>
                  ),
                },
              ]}
            />
          </Column>
        </div>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of Emotion in Motion."}
          links={[{ href: "/trainingprograms/emotional-intelligence/", label: "Emotional Intelligence Course" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureFinanceSimplifiedFinanceForNonFinancials() {
  return (
    <PageFrame
      title="Finance Simplified — Finance for Non-Financials"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21067 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-aec4954 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Make Smarter Decisions With Financial Confidence</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Build the financial understanding needed to interpret numbers, manage resources, and make decisions
                    that drive business results.
                  </Reveal>
                  <div className="ui-btn3-container ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Get Started">
                        Get Started
                      </span>
                      <i className="ui-btn3-icon fas fa-long-arrow-alt-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/Finance-Simplified-—-Finance-for-Non-Financials3.png.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/Finance-Simplified-—-Finance-for-Non-Financials4-1.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        src="/media/2026/08/FINANCE-SIMPLIFIED-Logo-1.svg"
                        width={1}
                        height={1}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Read the Numbers That Actually Drive Business Decisions</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Financial literacy is no longer reserved for the finance department; it shapes how confidently
                  professionals make decisions, justify budgets, and understand the impact of their work. Finance
                  Simplified removes the jargon and gives non-financial professionals a clear, practical understanding
                  of the numbers that drive business decisions.
                </p>
              </TextBlock>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  The program breaks down the core financial statements; profit and loss, balance sheet, and cash flow;
                  into plain, practical language. Participants also build practical budgeting skills, working through
                  realistic statements and budget scenarios rather than abstract accounting theory.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_css site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Managers who understand financial statements make sharper decisions and communicate more
                        credibly with finance and leadership. As financial accountability moves further down the
                        management chain, non-financial managers are increasingly expected to own and defend budgets.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-f5bf943 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={2048}
                                height={2048}
                                src="/media/2026/08/Finance-Simplified-—-Finance-for-Non-Financials2-1.jpeg"
                                className="ui-single_image-img attachment-full"
                                alt=""
                                sizes="auto, (max-width: 2048px) 100vw, 2048px"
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
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-bd809bd section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
              <div className="bgBlur column col-lg-6 design-fc054c4">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn?</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <ul>
                        <li>
                          <span className="tw:text-white!">
                            Read and interpret a profit and loss statement with confidence.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Understand what a balance sheet represents and why it matters.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Interpret cash flow and why profit and cash differ.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Build a realistic departmental budget and track variance.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Understand key financial terms and ratios used in business.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_css site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-f5bf943 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                className="ui-single_image-img"
                                src="/media/2025/06/39733-8-27-1-1066x1066.webp"
                                width={1066}
                                height={1066}
                                alt="Design Thinking"
                                loading="lazy"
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
                <h2>Program Modules</h2>
              </SectionTitle>
              <Divider />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "Module 1",
                    content: (
                      <>
                        <p>
                          Making sense of the profit and loss statement understanding revenue, costs, and the levels of
                          profitability.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Module 2",
                    content: (
                      <>
                        <p>
                          The Balance Sheet and Cash Flow Reading assets and liabilities, and why cash differs from
                          profit.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 3",
                    content: (
                      <>
                        <p>Budgeting with confidence building, tracking, and defending a departmental budget.</p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 4",
                    content: (
                      <>
                        <p>
                          Speaking the language of finance key terms, ratios, and applying ROI to everyday decisions.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of Finance Simplified."}
          links={[{ href: "/trainingprograms/feasibility-study/", label: "Feasibility Study Course" }]}
        />
      </div>
    </PageFrame>
  );
}

export function SignatureFirstTimeManagers() {
  return (
    <PageFrame
      title="First Time Managers"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-8254 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-3e43169 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">First Time Managers</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    A hands-on track that turns strong individual contributors into managers who set clear expectations,
                    build trust, and get results from their teams.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-0365359 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Request Program Details">
                        Request Program Details
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <Reveal
          as="div"
          className="section-row layout-row row top-row design-3f35485 site_stretch_css stretch_row_css section-row-has-fill design-f46b441"
          data-appear-animation="fadeInDown"
        >
          <Column className="col-md-6">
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
                          width={1161}
                          height={1355}
                          src="/media/2025/06/First-Time-Managers-2.png"
                          className="ui-single_image-img attachment-full"
                          alt="First-Time Managers"
                          sizes="(max-width: 1161px) 100vw, 1161px"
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
                        height={1760}
                        src="/media/2025/06/First-Time-Managers.webp"
                        className="ui-single_image-img attachment-full"
                        alt="First-Time Managers"
                        sizes="(max-width: 1200px) 100vw, 1200px"
                      />
                    </div>
                  </div>
                </Reveal>
              </Column>
            </div>
          </Column>
          <Column className="col-md-6">
            <SectionTitle>
              <h2>Your First Step to Effective Leadership.</h2>
            </SectionTitle>
            <Divider />
            <Reveal
              as="div"
              className="section-row layout-row inner-row row"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="300"
            >
              <Column>
                <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                  <div className="column-content">
                    <p>
                      Equip new managers for success with HNI’s First Time Manager (FTM) Learning Track. Our program
                      provides participants with the essential skills to manage team dynamics, set clear goals and
                      expectations, monitor performance, inspire and motivate others, coach and mentor, and lead
                      successful projects while fostering a culture of collaboration and trust. Expert-led courses
                      utilize interactive learning activities, digital simulations, and coaching support to provide a
                      hands-on learning experience.
                    </p>
                  </div>
                </div>
              </Column>
            </Reveal>
          </Column>
        </Reveal>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of First Time Managers."}
          links={[{ href: "/trainingprograms/delegation-and-empowerment/", label: "Delegation Training" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureFirstTimeSupervisors() {
  return (
    <PageFrame
      title="First Time Supervisors"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-8369 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-452d7ca site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">First Time Supervisors</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Give first-time supervisors the confidence and practical skills to set expectations, hold the line
                    on standards, and get the best from their team from day one.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Request Program Details">
                        Request Program Details
                      </span>
                      <i className="ui-btn3-icon fas fa-long-arrow-alt-right" />
                    </Reveal>
                  </div>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <Reveal
          as="div"
          className="section-row layout-row row top-row design-3f35485 site_stretch_css stretch_row_css section-row-has-fill design-f46b441"
          data-appear-animation="fadeInDown"
        >
          <Column className="col-md-6">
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
                          width={1162}
                          height={1354}
                          src="/media/2025/06/First-Line-Supervisors-1-1.png"
                          className="ui-single_image-img attachment-full"
                          alt="First Line Supervisors"
                          sizes="(max-width: 1162px) 100vw, 1162px"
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
                        width={1038}
                        height={1516}
                        src="/media/2025/06/First-Line-Supervisors-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="First Line Supervisors"
                        sizes="(max-width: 1038px) 100vw, 1038px"
                      />
                    </div>
                  </div>
                </Reveal>
              </Column>
            </div>
          </Column>
          <Column className="col-md-6">
            <SectionTitle>
              <h2>Leading Self, Leading Others: Your Path to Success.</h2>
            </SectionTitle>
            <Divider />
            <Reveal
              as="div"
              className="section-row layout-row inner-row row"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="300"
            >
              <Column>
                <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                  <div className="column-content">
                    <p>
                      <span className="tw:text-[#333333]!">
                        HNI’s leadership development track, 2Lead, is the ultimate solution for middle management and
                        aspiring leaders. Our blended approach combines e-learning modules, in-person training, VR-based
                        activities, and accelerated techniques to provide a comprehensive roadmap for leaders to
                        effectively lead themselves and their teams, manage the business, and align with corporate
                        objectives in daily operations. Our design methodology ensures all learning pillars are
                        effectively implemented.
                      </span>
                    </p>
                  </div>
                </div>
              </Column>
            </Reveal>
          </Column>
        </Reveal>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of First Time Supervisors."}
          links={[
            { href: "/trainingprograms/delegation-and-empowerment/", label: "Delegation and Empowerment Skills" },
          ]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureJobReadinessProgram() {
  return (
    <PageFrame
      title="Job Readiness Program"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-8376 signatureprograms type-signatureprograms format-standard hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-f8f4998 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Job Readiness Program</h1>
                    </div>
                  </Reveal>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <Reveal
          as="div"
          className="section-row layout-row row top-row design-3f35485 site_stretch_css stretch_row_css section-row-has-fill design-f46b441"
          data-appear-animation="fadeInDown"
        >
          <Column className="col-md-6">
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
                          width={600}
                          height={700}
                          src="/media/2025/06/hni7-5.webp"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          sizes="(max-width: 600px) 100vw, 600px"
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
                        width={800}
                        height={1170}
                        src="/media/2025/06/2151915168-2-7.webp"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 800px) 100vw, 800px"
                      />
                    </div>
                  </div>
                </Reveal>
              </Column>
            </div>
          </Column>
          <Column className="col-md-6">
            <SectionTitle>
              <h2>Get Ready: A Job Readiness Program</h2>
            </SectionTitle>
            <Divider />
            <Reveal
              as="div"
              className="section-row layout-row inner-row row"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="300"
            >
              <Column>
                <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                  <div className="column-content">
                    <p>
                      <strong>Make your mark with confidence.</strong>
                    </p>
                    <p>
                      Are you striving to stand out in today’s competitive job market?” Finding a job in today’s market
                      can be very challenging, with employers often looking for candidates with specialized skills and
                      years of experience, it is important to find a way to gain a competitive edge.
                      <br /> “Get Ready” is a comprehensive program designed to provide fresh graduates with the skills
                      and tools necessary to be prepared to the ever-changing job market.
                    </p>
                  </div>
                </div>
              </Column>
            </Reveal>
          </Column>
        </Reveal>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of the Job Readiness Program."}
          links={[{ href: "/trainingprograms/the-digital-savvy/", label: "The Digital Savvy Program" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureLeadershipWithAi() {
  return (
    <PageFrame
      title="Leadership with AI"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-8262 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-908d748 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Leadership with AI: Empowering Middle Management</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white!"
                  >
                    A signature HNI program designed for GCC middle managers to lead confidently in an AI-driven
                    business environment, drive innovation, and build lasting competitive advantage.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-3c4a187 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Build AI-Ready Leaders">
                        Build AI-Ready Leaders
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <Reveal
          as="div"
          className="section-row layout-row row top-row design-3f35485 site_stretch_css stretch_row_css section-row-has-fill design-f46b441"
          data-appear-animation="fadeInDown"
        >
          <Column className="col-md-6">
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
                          width={1161}
                          height={1355}
                          src="/media/2025/06/Leadership-Development-3.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          sizes="(max-width: 1161px) 100vw, 1161px"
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
                        width={1037}
                        height={1517}
                        src="/media/2025/06/Leadership-Development-4.png"
                        className="ui-single_image-img attachment-full"
                        alt="Leadership Development"
                        sizes="(max-width: 1037px) 100vw, 1037px"
                      />
                    </div>
                  </div>
                </Reveal>
              </Column>
            </div>
          </Column>
          <Column className="col-md-6">
            <SectionTitle>
              <h2>Leadership in the Age of AI</h2>
            </SectionTitle>
            <Divider />
            <Reveal
              as="div"
              className="section-row layout-row inner-row row"
              data-appear-animation="fadeInUp"
              data-appear-animation-delay="300"
            >
              <Column>
                <div className="block-text_column block-content_element tw:mb-[15px]! design-f234b75">
                  <div className="column-content">
                    <p>
                      <span className="tw:text-[#333333]!">
                        The “Leadership with AI” course is a transformative journey over three intensive days, featuring
                        five meticulously crafted modules that synthesize AI implementation strategies, data-driven
                        decision-making, and the management of AI-influenced workforce dynamics. This program is not
                        just an educational experience; it is an incubator for the next generation of visionary leaders
                        who will navigate the complexities of AI integration with confidence and strategic acumen.
                      </span>
                    </p>
                  </div>
                </div>
                <ul className="site-info-list design-a7eb36a">
                  <li className="site-info-list-item">
                    <i className="site-info-icon fas fa-check" />
                    <div className="site-info-list-item-desc">
                      At the core of HNI’s strategic message is the notion that understanding and leveraging AI is no
                      longer a luxury but a necessity for effective leadership. Middle managers and executives who
                      participate in this program will emerge with a profound grasp of AI’s potential, equipped to not
                      only adapt to technological changes but also to lead their organizations through the
                      transformational journey that AI promises.
                    </div>
                  </li>
                  <li className="site-info-list-item">
                    <i className="site-info-icon fas fa-check" />
                    <div className="site-info-list-item-desc">
                      In a world where AI’s role in business continues to grow exponentially, HNI’s “Leadership with AI”
                      course emerges as an essential investment for forward-thinking companies. It is an opportunity for
                      businesses to empower their leaders with the knowledge and skills needed to harness the power of
                      AI, drive successful implementation, and lead with a future-focused mindset. Join us in reshaping
                      the landscape of leadership in the age of AI.
                    </div>
                  </li>
                </ul>
              </Column>
            </Reveal>
          </Column>
        </Reveal>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-bc86b64 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
              <div className="bgBlur column col-lg-6 design-fc054c4">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">
                      This Intensive 3-Day Program Features Five Modules That Delve Into:
                    </h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <ul>
                        <li>
                          <span className="tw:text-white!">Introduction to AI and its role in leadership.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Data-driven decision-making.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Implementing AI in your department.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">AI &amp; employee management.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Hands on workshop: AI tools for managers.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg column offset-lg-0 col-lg-6 offset-md-1 tw:pt-[3.85rem]! tw:pb-[6.6rem]!">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2025/06/Leadership-with-AI-1.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1146px) 100vw, 1146px"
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
                        width={1145}
                        height={1374}
                        src="/media/2025/06/Leadership-with-AI-4.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="auto, (max-width: 1145px) 100vw, 1145px"
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">By The End of This Course Participants Should Be Able To:</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <ul className="site-info-list">
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    Identify the ethical implications and potential challenges of AI and be prepared to address them.
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    Design leadership plans for their organizations towards the successful adoption and use of AI.
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    Assess tools and sources for how AI can be applied in their specific departments.
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">Incorporate AI in their decision-making processes</div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    Leverage AI tools for enhanced departmental or team management.
                  </div>
                </li>
              </ul>
              <TextBlock>
                <p>
                  The goal of the program is not only to educate participants about AI but also to empower them to
                  become leaders in the AI transformation within their respective organizations and industries.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of Leadership with AI."}
          links={[
            { href: "/trainingprograms/intro-to-digital-transformation/", label: "Digital Transformation Training" },
          ]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureMasterclassTrainTheTrainer() {
  return (
    <PageFrame
      title="HNI TOT Masterclas Train The Trainer"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21070 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-9f7ed3f site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Knowing Your Subject Isn’t Enough</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Great trainers need more than expertise. The HNI TOT Masterclass builds the skills required to turn
                    knowledge into effective learning experiences.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Request a Consultation">
                        Request a Consultation
                      </span>
                      <i className="ui-btn3-icon fas fa-long-arrow-alt-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/Job-Readiness-Program.png"
                        className="ui-single_image-img attachment-full"
                        alt="Job Readiness Program"
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/HNI-TOT.png"
                        className="ui-single_image-img attachment-full"
                        alt="HNI TOT Masterclas"
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        src="/media/2026/08/HNI-TOT-Logo.svg"
                        width={1}
                        height={1}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Turn Subject-Matter Experts Into Confident, Effective Trainers</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Deep expertise does not automatically translate into effective training. Some of the most
                  knowledgeable professionals struggle to transfer that knowledge, because training is a distinct skill
                  set. The HNI TOT Masterclass equips subject-matter experts and internal trainers with exactly that
                  skill set.
                </p>
              </TextBlock>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Built around adult learning principles and the ADDIE instructional design model; Analysis, Design,
                  Development, Implementation, Evaluation; the program gives participants a structured method for
                  building training that genuinely lands. Participants design a short session and deliver it live,
                  receiving feedback on both design and delivery.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-eaeefc2 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/HNI-TOT-Masterclas1.png"
                                className="ui-single_image-img attachment-full"
                                alt="HNI TOT Masterclas"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Organizations that build strong internal trainers reduce reliance on external providers, retain
                        institutional knowledge, and scale learning consistently. Poorly designed training wastes time
                        and fails to change behavior, regardless of how strong the content is.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-118efc9 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
              <div className="bgBlur column col-lg-6 design-fc054c4">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn?</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <ul>
                        <li>
                          <span className="tw:text-white!">
                            Apply adult learning principles to design engaging training.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Use the ADDIE model to design a complete training session.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Write clear, measurable learning objectives.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Facilitate confidently and manage group dynamics.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Evaluate training impact beyond satisfaction scores.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-5">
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
              >
                <div className="section-row layout-row inner-row row">
                  <Column className="col-md-2 col-2">
                    <div className="block-single_image block-content_element ui-align_left design-9268642">
                      <div className="column-content">
                        <div className="ui-single_image-wrapper">
                          <Image
                            loading="lazy"
                            decoding="async"
                            width={512}
                            height={512}
                            src="/media/2025/05/hni-svg.svg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </Column>
                  <div className="m-b-md column col-md-10 col-10">
                    <div className="column-content column-inner">
                      <SectionTitle>
                        <h2>Learning Objectives</h2>
                      </SectionTitle>
                      <Divider />
                      <TextBlock>
                        <p>
                          1. Identify traits of a good facilitator
                          <br /> 2. Deliver engaging presentations
                          <br /> 3. Explain the importance of target audience analysis
                          <br /> 4. Develop clear, measurable learning objectives
                          <br /> 5. Identify important instructional strategies
                          <br /> 6. Structure a comprehensive training session
                          <br /> 7. Create well-structured lesson plans
                          <br /> 8. Demonstrate advanced facilitation techniques
                          <br /> 9. Use supporting tools to manage the learning environment
                          <br /> 10. Demonstrate confident training delivery
                        </p>
                      </TextBlock>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
            <Column className="col-md-7">
              <div className="ui-empty_space tw:h-[20px]!">
                <span className="ui-empty_space_inner" />
              </div>
              <SectionTitle>
                <h2>Program Modules</h2>
              </SectionTitle>
              <Divider />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "Module 1",
                    content: (
                      <>
                        <p>Be Prepared: Present your topic | Handling participants &amp; sharing.</p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Module 2",
                    content: (
                      <>
                        <p>
                          Learner’s Lens: Target audience analysis &amp; LOs | Training Evaluation | Learning theories
                          &amp; Instructional strategies.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 3",
                    content: (
                      <>
                        <p>Session Mastery: PECS, ROPES &amp; Lesson Plans | PVLEGS</p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 4",
                    content: (
                      <>
                        <p>The Trainer’s Toolbox: Training tools &amp; training environment.</p>
                      </>
                    ),
                  },
                  {
                    title: "Module 5",
                    content: (
                      <>
                        <p>Deliver with Confidence: Final teach-backs</p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignaturePerformanceManagementMasterclass() {
  return (
    <PageFrame
      title="Performance Management Masterclass"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21042 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-394992c site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Performance Shouldn’t Wait for Review Day</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Build a practical approach to goal-setting, feedback, and performance conversations that keeps teams
                    aligned and accountable all year.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Request a Consultation">
                        Request a Consultation
                      </span>
                      <i className="ui-btn3-icon fas fa-long-arrow-alt-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1372}
                        src="/media/2026/08/BPMN-2.0-for-Process-Automation.png"
                        className="ui-single_image-img attachment-full"
                        alt="BPMN 2.0 for Process Automation"
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/Performance-Management-Masterclass-3.png"
                        className="ui-single_image-img attachment-full"
                        alt="Performance Management Masterclass"
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        src="/media/2026/08/HNI-Performance-Managment-copy.svg"
                        width={1}
                        height={1}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Set Clear Expectations, Give Honest Feedback, Drive Real Results</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Performance management too often becomes an annual form-filling exercise disconnected from the
                  conversations that actually drive performance. The HNI Performance Management Masterclass rebuilds it
                  as an ongoing discipline: clear goal-setting, regular feedback, and honest conversations that happen
                  throughout the year, not once at review time.
                </p>
                <p />
              </TextBlock>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Participants learn to set goals using the SMART framework and define KPIs that genuinely reflect
                  success in a role. The program also addresses the conversation itself: delivering specific,
                  behavior-focused feedback, handling underperformance fairly, and structuring appraisals as genuine
                  two-way dialogue rather than one-way evaluation.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-fce35cd no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/Performance-Management-Masterclass-4.png"
                                className="ui-single_image-img attachment-full"
                                alt="Performance Management Masterclass"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Clear expectations and regular feedback are consistently linked to stronger engagement and
                        retention. Vague goals and avoided conversations quietly erode trust and allow underperformance
                        to persist unaddressed.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-9f978c3 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
              <div className="bgBlur column col-lg-6 design-fc054c4">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn?</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <ul>
                        <li>
                          <span className="tw:text-white!">Set SMART goals that give employees genuine clarity.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Define KPIs that reflect real performance, not just activity.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Deliver feedback that is specific, behavior-focused, and actionable.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Handle underperformance directly and fairly.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Run appraisal conversations as genuine two-way dialogue.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_content_css site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-a422025 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-94667b2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/Performance-Management-Masterclass-5.png"
                                className="ui-single_image-img attachment-full"
                                alt="Performance Management Masterclass"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Program Modules</h2>
              </SectionTitle>
              <Divider className="tw:mb-[50px]!" />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "Module 1",
                    content: (
                      <>
                        <p>
                          Setting Goals That Work: SMART and KPI’s writing measurable goals aligned with team and
                          organizational priorities.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Module 2",
                    content: (
                      <>
                        <p>
                          Feedback that actually lands delivering specific, behavior-focused feedback in the moment.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 3",
                    content: (
                      <>
                        <p>
                          Handling underperformance directly, addressing underperformance early, objectively, and
                          fairly.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 4",
                    content: (
                      <>
                        <p>
                          Running real performance conversations, structuring appraisals and building an ongoing
                          feedback habit.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Training Programs"
          intro={"Shorter programs that go deeper into specific parts of Performance Management Masterclass."}
          links={[
            { href: "/trainingprograms/accountability-and-agility/", label: "Accountability and Agility Training" },
            { href: "/trainingprograms/operational-excellence/", label: "Operational Excellence Course" },
          ]}
        />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row site_stretch_css stretch_row_content_css design-f46b441"
        >
          <Column>
            <div className="site-block">
              <div
                id="report_quote"
                className="section-row layout-row top-row z-indexUp design-129b1ff section section-default mt-0 section-no-borders section-row-has-fill site-inner-container design-f46b441"
              >
                <ContainerRow>
                  <div className="mb-3 mb-xl-0 column col-md-12">
                    <div className="column-content column-inner">
                      <div className="section-row layout-row inner-row row design-1586fc9 section-row-o-content-middle section-row-flex">
                        <Column className="col-md-8">
                          <h2 className="ui-custom_heading ui-do_custom_heading mb-0 align-left tw:text-[28px]! tw:text-white! tw:leading-[33px]!">
                            Trusted by<b> 2000+</b> L&amp;D Professionals
                          </h2>
                          <div className="block-text_column block-content_element design-9dda52b">
                            <div className="column-content">
                              <p>Empowering organizations with tailored learning and development solutions.</p>
                            </div>
                          </div>
                        </Column>
                        <Column className="col-md-4">
                          <div className="ui-btn3-container btn-style-1 mb-0 but-left ui-btn3-right ui-do_btn">
                            <Link
                              className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-borders btn-md btn-light"
                              href="/get-in-touch/"
                            >
                              <span className="btn-text" data-text="Request a Proposal">
                                Request a Proposal
                              </span>
                              <i className="ui-btn3-icon fas fa-arrow-right" />
                            </Link>
                          </div>
                        </Column>
                      </div>
                    </div>
                  </div>
                </ContainerRow>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureProjectManagementMasterclass() {
  return (
    <PageFrame
      title="Project Management Masterclass"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21064 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div
          data-full-width="true"
          className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-e9f62a9 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-lg-12">
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-lg-6">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-3ab3ada design-7d9e5ec"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Take Control of Every Project</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    The HNI Project Management Masterclass gives professionals practical tools to plan, manage risks,
                    and deliver projects with confidence.
                  </Reveal>
                  <div className="site-container container d-flex flex-wrap p-0 tw:mt-[10px]!">
                    <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                      <Reveal
                        as="a"
                        data-appear-animation="fadeInDown"
                        data-appear-animation-delay="1000"
                        className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                        href="/get-in-touch/"
                      >
                        <span className="btn-text" data-text="Explore the Masterclass">
                          Explore the Masterclass
                        </span>
                        <i className="ui-btn3-icon fas fa-arrow-right" />
                      </Reveal>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-6" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/HNI-Project-Management-Masterclass-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="HNI Project Management Masterclass"
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1373}
                        src="/media/2026/08/HNI-Project-Management-Masterclass-3.png"
                        className="ui-single_image-img attachment-full"
                        alt="HNI Project Management Masterclass"
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        src="/media/2026/08/HNI-PM-Logo.svg"
                        width={1}
                        height={1}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Deliver Projects On Time, On Budget, and Under Control</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Most project failures are not caused by a single dramatic mistake; they are caused by small planning
                  gaps, unclear scope, and poor risk visibility that compound quietly over time. The HNI Project
                  Management Masterclass gives professionals a structured, practical framework for running projects with
                  genuine control.
                </p>
                <p />
              </TextBlock>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Built around the core project lifecycle; initiating, planning, executing, monitoring, and closing;
                  combined with an introduction to Agile principles, the program gives participants both structured
                  discipline and practical flexibility. Participants build a project plan from scope through to risk
                  register with facilitator guidance.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-802bc20 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/HNI-Project-Management-Masterclass-4.png"
                                className="ui-single_image-img attachment-full"
                                alt="HNI Project Management Masterclass"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Projects that run over budget or lose stakeholder confidence cost far more than the delay
                        itself, they damage trust in future initiatives. As organizations run more cross-functional
                        initiatives, project discipline is now needed well beyond dedicated project roles.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-d00967f section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
              <div className="bgBlur column col-lg-6 design-fc054c4">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn?</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <ul>
                        <li>
                          <span className="tw:text-white!">
                            Apply the core project lifecycle from initiation to close.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Define clear scope and avoid common causes of scope creep.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Build realistic timelines, budgets, and resource plans.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Identify and manage project risks proactively.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Communicate status and manage stakeholder expectations.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! section-row-has-fill section-row-no-padding site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-5">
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
              >
                <div className="section-row layout-row inner-row row">
                  <Column className="col-md-2 col-2">
                    <div className="block-single_image block-content_element ui-align_left design-9268642">
                      <div className="column-content">
                        <div className="ui-single_image-wrapper">
                          <Image
                            loading="lazy"
                            decoding="async"
                            width={512}
                            height={512}
                            src="/media/2025/05/hni-svg.svg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </Column>
                  <div className="m-b-md column col-md-10 col-10">
                    <div className="column-content column-inner">
                      <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-9dbdf06 align-left tw:[color:var(--site-secondary-color)]!">
                        Learning Objectives
                      </h4>
                      <TextBlock>
                        <p>
                          1. Understand main project management definitions and concepts
                          <br /> 2. Identify goals, requirements, and deliverables
                          <br /> 3. Develop stakeholder lists
                          <br /> 4. Create task lists, WBS, and schedules
                          <br /> 5. Build risk and communication plans
                          <br /> 6. Master planning tools and baselines
                          <br /> 7. Conduct status updates and scope verification
                        </p>
                      </TextBlock>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
            <Column className="col-md-7">
              <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]!">
                <strong>Program Modules</strong>
              </h4>
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "Module 1",
                    content: (
                      <>
                        <p>
                          Starting Strong: Initiation and scope defining scope clearly and engaging stakeholders early.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Module 2",
                    content: (
                      <>
                        <p>
                          Planning for Reality: Timelines, budget, resources building realistic plans that account for
                          genuine constraints.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 3",
                    content: (
                      <>
                        <p>
                          Managing risk and staying on Track identifying risks early and monitoring progress
                          effectively.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 4",
                    content: (
                      <>
                        <p>
                          Agile principles and closing strong applying agile where it fits and capturing lessons
                          learned.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of the Project Management Masterclass."}
          links={[{ href: "/trainingprograms/agile-project-management/", label: "Agile Project Management Course" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureStrategixStrategicPlanning() {
  return (
    <PageFrame
      title="Strategix — Strategic Planning"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21034 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-21dc307 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Turn Strategy Into Action</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Strategix helps professionals turn strategic thinking into clear priorities, practical plans, and
                    focused execution that keeps teams moving forward.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Request a Consultation">
                        Request a Consultation
                      </span>
                      <i className="ui-btn3-icon fas fa-long-arrow-alt-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/New-Project-88.webp"
                        className="ui-single_image-img attachment-full"
                        alt="Strategix-—-Strategic-Planning"
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/Strategix-—-Strategic-Planning-3.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        src="/media/2026/08/StrategiX-Logo.svg"
                        width={1}
                        height={1}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Turn Big-Picture Thinking Into a Clear, Actionable Plan</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  A strategy that exists only on a slide changes nothing. The gap between having a good strategic
                  direction and actually executing it is where most organizations lose momentum. Strategix equips
                  professionals to close that gap, building practical planning skills that hold up beyond the planning
                  workshop.
                </p>
              </TextBlock>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  The program combines proven strategic analysis tools, including SWOT analysis and the Balanced
                  Scorecard, with practical goal-setting through OKRs. Participants work through a structured planning
                  process using their own organization or a realistic case study, building an analysis, drafting goals,
                  and constructing a scorecard.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-51f1b43 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/Strategix-—-Strategic-Planning-4.png"
                                className="ui-single_image-img attachment-full"
                                alt=""
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Organizations with a clear, well-communicated strategy make faster decisions and align resources
                        more effectively, because every team understands how their work connects to the bigger picture.
                        Without that clarity, teams default to busywork that never moves the organization forward.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-08ca016 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
              <div className="bgBlur column col-lg-6 design-fc054c4">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn?</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <ul>
                        <li>
                          <span className="tw:text-white!">
                            Conduct a structured SWOT analysis of your strategic environment.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Translate priorities into measurable goals using OKRs.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Track performance across dimensions using the Balanced Scorecard
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Cascade strategic goals from leadership to team-level execution.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Review and adjust a plan as conditions shift.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_content_css site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-0db9ac0 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-94667b2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                className="ui-single_image-img"
                                src="/media/2026/08/Strategix-—-Strategic-Planning-6-1199x1199.png"
                                width={1199}
                                height={1199}
                                alt="Strategix — Strategic Planning"
                                loading="lazy"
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
                <h2>Program Modules</h2>
              </SectionTitle>
              <Divider className="tw:mb-[50px]!" />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "Module 1",
                    content: (
                      <>
                        <p>
                          Reading the Landscape: Strategic analysis, conducting a structured SWOT and identifying
                          genuine priorities.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Module 2",
                    content: (
                      <>
                        <p>
                          Setting Goals That Drive Action: OKRs, writing measurable key results and cascading them
                          through teams.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 3",
                    content: (
                      <>
                        <p>
                          Tracking What Matters: The Balanced Scorecard, building a scorecard aligned to strategic
                          priorities.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 4",
                    content: (
                      <>
                        <p>
                          From plan to execution, assigning ownership, managing risks, and building a review cadence.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Training Programs"
          intro={"Shorter programs that go deeper into specific parts of Strategix."}
          links={[
            { href: "/trainingprograms/driving-an-agile-organization/", label: "Building an Agile Organization" },
            { href: "/trainingprograms/feasibility-study/", label: "Feasibility Study Training" },
          ]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureThePowerOfWeTeamwork() {
  return (
    <PageFrame
      title="The Power of We — Teamwork"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21021 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-c5e3690 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Stronger Teams. Better Business Results</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Build trust, improve collaboration, and help your teams perform better together.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-e5b0163 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Build Stronger Teams">
                        Build Stronger Teams
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-d6f3ac1 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/The-Power-of-We-—-Teamwork-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="The Power of We — Teamwork"
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/The-Power-of-We-—-Teamwork-2.png"
                        className="ui-single_image-img attachment-full"
                        alt="The Power of We — Teamwork"
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        alt="The Power of We Logo"
                        src="/media/2026/08/The-Spark-Logo-2.svg"
                        width={948}
                        height={562}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Build Teams That Trust Each Other and Deliver Together</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  High-performing teams are not simply groups of talented individuals; they are groups that have learned
                  how to work together deliberately. Trust, clear roles, and healthy conflict do not happen
                  automatically. The Power of We gives professionals a practical framework for building teams that
                  genuinely deliver together.
                </p>
              </TextBlock>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Drawing on Tuckman’s stages of team development and the Belbin team roles framework, participants
                  learn where their team currently sits, what is holding it back, and how different working styles can
                  complement rather than clash. The program combines guided self-assessment with team-based exercises
                  and conflict navigation practice.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-a603976 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Power-of-We-—-Teamwork-3.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Power of We — Teamwork"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Teams that trust each other resolve disagreements faster, share information openly, and recover
                        more quickly from setbacks. As organizations rely more on cross-functional teams, building trust
                        quickly has become a critical organizational capability.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-a29a4fa section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn</h2>
                  </SectionTitle>
                  <Divider light />
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Understand the stages of team development and how to move through them.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Identify personal and team working styles using Belbin.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Build trust deliberately rather than leaving it to chance.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Navigate healthy conflict without damaging relationships.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Improve collaboration and information-sharing across a team.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-29d7ed7 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">Program Modules</h2>
                    </SectionTitle>
                    <Divider light />
                    <ul className="site-info-list design-7942833">
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 1: How Teams Really Develop: Forming to Performing</strong>
                          <br />
                          Recognizing your team’s current stage and helping it move forward.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 2: Knowing Your Team: Working Styles and Belbin Roles</strong>
                          <br />
                          Identifying style preferences and building complementary teams.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 3: Building Real Trust</strong>
                          <br />
                          The specific behaviors that build and erode trust on a team.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 4: Healthy Conflict and Stronger Collaboration</strong>
                          <br />
                          Raising disagreement constructively and improving collaboration.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox game site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-09cb6e3">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Learning Experiences</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                </Column>
              </Reveal>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-3 ccols-lg-3 ccols-md-3 ccols-sm-2 ccols-1 stage-margin design-b218df6"
                options={{
                  stagePadding: 40,
                  margin: 10,
                  autoplayTimeout: 5000,
                  items: 3,
                  xl: 3,
                  lg: 3,
                  md: 3,
                  sm: 2,
                  xs: 1,
                }}
              >
                <div>
                  <div className="block-single_image block-content_element ui-align_center tw:mt-[10px]! tw:mb-[20px]!">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={1024}
                          height={347}
                          src="/media/2026/08/Table-Of-wisdom-1-2-1024x347.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Table of Wisdom
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW39295045 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW39295045 BCX0">
                            An interactive challenge that sharpens negotiation skills through strategic discussions,
                            decision-making, and collaborative problem-solving.
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column className="col-md-5">
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-c4fed88"
              options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1, dots: true }}
            >
              <div className="section-row layout-row inner-row row">
                <Column className="col-md-2 col-2">
                  <div className="block-single_image block-content_element ui-align_left design-0421efd">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={512}
                          height={512}
                          src="/media/2025/06/hni-svg-1.svg"
                          className="ui-single_image-img attachment-full"
                          alt="hni svg"
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <div className="m-b-md column col-md-10 col-10">
                  <div className="column-content column-inner">
                    <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <p>
                        Teams, team leads, managers, and leaders who want stronger trust, collaboration, and performance
                        within their team.
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
          <Column className="col-md-7">
            <SectionTitle>
              <h2>Frequently asked questions</h2>
            </SectionTitle>
            <Divider />
            <Accordion
              className="site-toggles block-content_element boxFaqMain"
              items={[
                {
                  title: "Can this program be customized?",
                  content: (
                    <>
                      <p>Yes. HNI tailors exercises to your team’s specific dynamics and challenges.</p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "What is the Belbin framework?",
                  content: (
                    <>
                      <p>
                        A model identifying nine team roles that describe how people naturally contribute, helping teams
                        value different working styles.
                      </p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is this suitable for newly formed teams?",
                  content: (
                    <>
                      <p>Yes. It is particularly effective for new teams establishing strong habits early.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "What will participants gain?",
                  content: (
                    <>
                      <p>A clearer understanding of their working style and practical trust-building tools.</p>
                    </>
                  ),
                },
              ]}
            />
          </Column>
        </div>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of The Power of We."}
          links={[{ href: "/trainingprograms/team-conflict-management/", label: "Team Conflict Management" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureTheShiftChangeManagementLeadingChange() {
  return (
    <PageFrame
      title="The Shift: Change Management: Leading Change"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21024 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-dba946d site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Make Change Easier to Lead</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Equip your teams to navigate transitions, embrace new ways of working, and keep performance on
                    track.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-285e080 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Explore The Shift">
                        Explore The Shift
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row design-5c8e9ff site_stretch_css stretch_row_content_css section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/09/The-Shift-Change-Management-1.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/09/The-Shift-Change-Management-5.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1146px) 100vw, 1146px"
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
                        alt="The-Shift-Logo"
                        src="/media/2026/09/The-Shift-Logo.svg"
                        width={948}
                        height={562}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Lead Change With Confidence, Not Just Compliance</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-0!">
                <div className="column-content">
                  <p>
                    A new system or company restructure can look perfect on paper and still struggle once people have to
                    use it. The problem is often not the plan itself, but whether employees understand the change, see
                    where they fit into it, and feel ready to move with it. The Shift helps professionals lead
                    transitions in a way that gets people involved rather than simply asking them to follow.
                  </p>
                </div>
              </div>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Grounded in Kotter’s change leadership model and the ADKAR framework for individual change readiness,
                  the program gives participants both the organizational and personal lens needed to lead change
                  effectively. Participants practice building urgency, communicating a clear vision, and diagnosing
                  where each team member sits on the change curve.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-72e85f5 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/09/The-Shift-Change-Management-3.png"
                                className="ui-single_image-img attachment-full"
                                alt=""
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Change is now constant; new systems, restructures, and shifting market expectations. Leaders who
                        guide teams through change smoothly protect productivity, morale, and retention during periods
                        that otherwise create significant disruption.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-210cd1d section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn</h2>
                  </SectionTitle>
                  <Divider light />
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Apply Kotter’s model to plan and lead a change initiative.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Use the ADKAR framework to diagnose individual change readiness.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">Build a clear, compelling case for change.</div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Anticipate and address resistance before it derails a transition.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Maintain momentum and reinforce new behaviors after rollout.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-eeff620 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">Program Modules</h2>
                    </SectionTitle>
                    <Divider light />
                    <ul className="site-info-list design-7942833">
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 1: Building the Case for Change</strong>
                          <br />
                          Creating genuine urgency and forming a guiding coalition.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 2: Communicating and Involving Your Team</strong>
                          <br />
                          Structuring a clear change narrative and building early ownership.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 3: Individual Change Readiness: ADKAR</strong>
                          <br />
                          Diagnosing resistance and tailoring support to each stage.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 4: Sustaining Change and Embedding Behaviors</strong>
                          <br />
                          Reinforcing new behaviors and measuring genuine adoption.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column className="col-md-5">
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-c4fed88"
              options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1, dots: true }}
            >
              <div className="section-row layout-row inner-row row">
                <Column className="col-md-2 col-2">
                  <div className="block-single_image block-content_element ui-align_left design-0421efd">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={512}
                          height={512}
                          src="/media/2025/06/hni-svg-1.svg"
                          className="ui-single_image-img attachment-full"
                          alt="hni svg"
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <div className="m-b-md column col-md-10 col-10">
                  <div className="column-content column-inner">
                    <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <p>
                        Managers, team leads, and leaders responsible for planning, communicating, or leading
                        organizational change.
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
          <Column className="col-md-7">
            <SectionTitle>
              <h2>Frequently asked questions</h2>
            </SectionTitle>
            <Divider />
            <Accordion
              className="site-toggles block-content_element boxFaqMain"
              items={[
                {
                  title: "Can this program be customized?",
                  content: (
                    <>
                      <p>Yes. HNI can build the exercises around a real or upcoming change initiative.</p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "What is ADKAR?",
                  content: (
                    <>
                      <p>
                        A framework covering Awareness, Desire, Knowledge, Ability, and Reinforcement, used to diagnose
                        why an individual may be resisting change.
                      </p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is the training practical?",
                  content: (
                    <>
                      <p>Yes. Participants work hands-on through a realistic change scenario.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "What will participants gain?",
                  content: (
                    <>
                      <p>A structured approach to planning, communicating, and sustaining change.</p>
                    </>
                  ),
                },
              ]}
            />
          </Column>
        </div>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"Shorter programs that go deeper into specific parts of The Shift."}
          links={[
            { href: "/trainingprograms/agile-mindset/", label: "Agile Mindset Training" },
            { href: "/trainingprograms/business-coping-with-change/", label: "Coping with Change at Work" },
            { href: "/trainingprograms/lead-the-change/", label: "Lead the Change Program" },
            { href: "/trainingprograms/resilience/", label: "Resilience Training" },
          ]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureTheSolutionistProblemSolvingDecisionMaking() {
  return (
    <PageFrame
      title="The Solutionist — Problem Solving &amp; Decision Making"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21010 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-9d93797 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Turn Challenges Into Clear Decisions</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Equip your teams with practical problem-solving and decision-making tools they can apply across
                    everyday business challenges.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-f09a8b2 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Explore The Solutionist">
                        Explore The Solutionist
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-1cf4e20 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/The-Solutionist-—-Problem-Solving-3-1.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/The-Solutionist-—-Problem-Solving-5.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        alt="The Solutionist"
                        src="/media/2026/08/The-Spark-Logo-3.svg"
                        width={948}
                        height={562}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Solve Faster, Decide With Confidence, Move Forward</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    Every role eventually comes down to the same core skill: solving problems and making decisions under
                    uncertainty. The professionals who do this well are the ones who follow a structured process instead
                    of reacting on instinct. The Solutionist gives participants that structure, replacing guesswork with
                    a repeatable method.
                  </p>
                </div>
              </div>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    The program combines a structured problem-solving process with practical decision-making tools,
                    including root-cause analysis and decision matrices. Participants learn to define problems clearly,
                    investigate the actual root cause, generate multiple solution paths, and evaluate options
                    objectively before committing to a decision.
                  </p>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-c873544 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Solutionist-—-Problem-Solving-6.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Solutionist — Problem Solving"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Teams that solve problems at the root spend less time fighting the same fires repeatedly.
                        Structured decision-making also reduces the influence of bias and gut instinct on choices that
                        deserve a more rigorous process, a genuine differentiator in fast-moving markets.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-6834e95 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn</h2>
                  </SectionTitle>
                  <Divider light />
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Apply a structured process to define and solve workplace problems.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Use root-cause analysis to address the real source of a problem.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Generate multiple solution options before committing.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Evaluate options objectively using decision matrices.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Make confident decisions under time pressure and incomplete information.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <Column className="col-lg-6 design-2a82d6b" />
            </div>
          </Column>
          <div className="m-bg-0 column col-md-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">Program Modules</h2>
                    </SectionTitle>
                    <Divider light />
                    <ul className="site-info-list design-7942833">
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          Module 1: Defining the Real Problem
                          <br />
                          Framing problems clearly and distinguishing symptoms from causes.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          Module 2: Getting to the Root Cause
                          <br /> Applying root-cause analysis techniques, including the 5 Whys.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          Module 3: Generating and Evaluating Solutions
                          <br />
                          Building solution options and comparing them against clear criteria.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          Module 4: Deciding and Moving Forward
                          <br />
                          Managing cognitive bias and deciding confidently under pressure.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox game site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-09cb6e3">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Learning Experiences</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                </Column>
              </Reveal>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-3 ccols-lg-3 ccols-md-3 ccols-sm-2 ccols-1 stage-margin design-b218df6"
                options={{
                  stagePadding: 40,
                  margin: 10,
                  autoplayTimeout: 5000,
                  items: 3,
                  xl: 3,
                  lg: 3,
                  md: 3,
                  sm: 2,
                  xs: 1,
                }}
              >
                <div>
                  <div className="block-single_image block-content_element ui-align_center tw:mt-[10px]! tw:mb-[20px]!">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={1024}
                          height={298}
                          src="/media/2026/08/Road-to-valoria-1-1-1024x298.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Road to Valoria
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW114834070 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW114834070 BCX0">
                            An immersive problem-solving adventure where participants tackle challenges, uncover
                            solutions, and make strategic decisions to progress toward their goals.
                          </span>
                        </span>
                        <span className="EOP SCXW114834070 BCX0" />
                      </p>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-0! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column className="col-md-5">
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-c4fed88"
              options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1, dots: true }}
            >
              <div className="section-row layout-row inner-row row">
                <Column className="col-md-2 col-2">
                  <div className="block-single_image block-content_element ui-align_left design-0421efd">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={512}
                          height={512}
                          src="/media/2025/06/hni-svg-1.svg"
                          className="ui-single_image-img attachment-full"
                          alt="hni svg"
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <div className="m-b-md column col-md-10 col-10">
                  <div className="column-content column-inner">
                    <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                      Who Should Attend
                    </h4>
                    <TextBlock>
                      <p>
                        Professionals, managers, and leaders who want to solve problems more effectively and make sound
                        decisions with greater confidence.
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
          <Column className="col-md-7">
            <SectionTitle>
              <h2>Frequently Asked Questions</h2>
            </SectionTitle>
            <Divider />
            <Accordion
              className="site-toggles block-content_element boxFaqMain"
              items={[
                {
                  title: "Can this program be customized?",
                  content: (
                    <>
                      <p>Yes. HNI can build the exercises around real problems your organization is facing.</p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "What is root-cause analysis?",
                  content: (
                    <>
                      <p>
                        A structured method for identifying the true underlying cause of a problem, so it does not keep
                        recurring.
                      </p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is the training practical?",
                  content: (
                    <>
                      <p>Yes. It uses applied exercises based on real workplace scenarios.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "What will participants gain?",
                  content: (
                    <>
                      <p>A repeatable process for solving problems and deciding with confidence.</p>
                    </>
                  ),
                },
              ]}
            />
          </Column>
        </div>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of The Solutionist."}
          links={[
            { href: "/trainingprograms/data-driven-decision-making/", label: "Data-Driven Decision Making Course" },
          ]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureTheSparkCreativityInnovation() {
  return (
    <PageFrame
      title="The Spark — Creativity &amp; Innovation"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21004 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <Reveal
          as="div"
          className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-a5c8016 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441"
          data-appear-animation="fadeIn"
        >
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                    data-appear-animation-delay="500"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Think Differently. Create What’s Next</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Equip your teams with practical creative thinking skills to generate better ideas and drive
                    meaningful innovation.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-9c5d59e ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Unlock Your Creative Potential">
                        Unlock Your Creative Potential
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </Reveal>
        <div className="section-row layout-row top-row design-d0b26f9 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/The-Spark-—-Creativity-Innovation-7.png"
                        className="ui-single_image-img attachment-full"
                        alt="The Spark — Creativity &amp; Innovation"
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/The-Spark-—-Creativity-Innovation-8.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1146px) 100vw, 1146px"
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
                        src="/media/2026/08/The-Spark-Logo.svg"
                        width={1}
                        height={1}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Turn Fresh Thinking Into Practical Business Value</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    Innovation rarely starts with a single big idea; it starts with a habit of thinking differently,
                    applied consistently. The Spark: Creativity &amp; Innovation helps professionals unlock practical
                    creative thinking skills and apply them directly to real business challenges, rather than treating
                    creativity as a talent reserved for a few.
                  </p>
                </div>
              </div>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    The program introduces structured innovation techniques used by leading organizations, including
                    design thinking principles and the SCAMPER technique. Participants work through live ideation
                    exercises on real workplace challenges, practicing how to generate a wide range of ideas, narrow to
                    the strongest options, and pitch them for genuine buy-in.
                  </p>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-35ba23a no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Spark-—-Creativity-Innovation-5.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Spark — Creativity &amp; Innovation"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Markets shift quickly, and organizations that rely only on familiar approaches risk falling
                        behind. Teams that think creatively solve recurring problems more effectively and adapt faster
                        and building that culture starts with equipping people at every level with the tools to think
                        beyond the obvious answer.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-edbd6b2 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn</h2>
                  </SectionTitle>
                  <Divider light />
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:font-normal!">
                          Apply structured techniques to generate and evaluate new ideas.
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:font-normal!">
                          Challenge assumptions and overcome common creative blocks.
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:font-normal!">
                          {" "}
                          Use design thinking and SCAMPER on real business challenges.
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:font-normal!">
                          {" "}
                          Reframe problems to uncover new angles and opportunities.
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:font-normal!">Pitch new ideas persuasively and turn them into action</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-7201f8f section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">Program Modules</h2>
                    </SectionTitle>
                    <Divider light />
                    <ul className="site-info-list design-7942833">
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <span className="tw:font-normal!">
                            Module 1: Rewiring Thinking: Foundations of Creativity
                          </span>
                          <span className="tw:font-normal!">
                            <br />
                          </span>
                          <span className="tw:font-normal!">
                            Identifying creative blocks and learning to challenge assumptions.
                          </span>
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <span className="tw:font-normal!">
                            Module 2: Idea to Action: Structured Innovation Techniques
                          </span>
                          <span className="tw:font-normal!">
                            <br />
                          </span>
                          <span className="tw:font-normal!">
                            Applying design thinking and SCAMPER to real workplace challenges.
                          </span>
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <span className="tw:font-normal!">
                            Module 3: Making the Case: Pitching and Gaining Buy-In
                          </span>
                          <span className="tw:font-normal!">
                            <br />
                          </span>
                          <span className="tw:font-normal!">
                            Structuring an idea pitch and addressing common objections.
                          </span>
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <span className="tw:font-normal!">
                            Module 4: Sustaining the Spark: Building an Innovation Culture
                          </span>
                          <span className="tw:font-normal!">
                            <br />
                          </span>
                          <span className="tw:font-normal!">
                            Embedding structured ideation into everyday team habits.
                          </span>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column className="col-md-5">
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-c4fed88"
              options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1, dots: true }}
            >
              <div className="section-row layout-row inner-row row">
                <Column className="col-md-2 col-2">
                  <div className="block-single_image block-content_element ui-align_left design-0421efd">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={512}
                          height={512}
                          src="/media/2025/06/hni-svg-1.svg"
                          className="ui-single_image-img attachment-full"
                          alt="hni svg"
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <div className="m-b-md column col-md-10 col-10">
                  <div className="column-content column-inner">
                    <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                      Who Should Attend
                    </h4>
                    <TextBlock>
                      <p>
                        Professionals, teams, managers, and leaders who want to strengthen creative problem-solving and
                        contribute fresh thinking to their organization.
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
          <Column className="col-md-7">
            <SectionTitle>
              <h2>Frequently Asked Questions</h2>
            </SectionTitle>
            <Divider />
            <Accordion
              className="site-toggles block-content_element boxFaqMain"
              items={[
                {
                  title: "Can this program be customized?",
                  content: (
                    <>
                      <p>
                        Yes. HNI can focus the ideation exercises on your specific products, processes, or challenges.
                      </p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "Can creativity actually be taught?",
                  content: (
                    <>
                      <p>Yes. Creativity is a skill that improves with the right techniques and structured practice.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is the training practical?",
                  content: (
                    <>
                      <p>Yes. It is built around hands-on ideation using real workplace challenges.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "What will participants gain?",
                  content: (
                    <>
                      <p>Practical tools to generate ideas and the confidence to pitch new thinking.</p>
                    </>
                  ),
                },
              ]}
            />
          </Column>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureTimeWiseTimeManagement() {
  return (
    <PageFrame
      title="Time Wise — Time Management"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21018 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-f768989 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Turn Busy Teams Into Focused Teams</h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Give your people practical tools to prioritize better, manage their workload, and use their time
                    more effectively.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-b7044de ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Build More Focused Professionals">
                        Build More Focused Professionals
                      </span>
                      <i className="ui-btn3-icon fas fa-arrow-right" />
                    </Reveal>
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-895d9f7 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <div className="maskAbtimg maskAbtLogo column offset-lg-0 col-lg-6 offset-md-1 design-94826de">
              <div className="column-content column-inner">
                <BrandShape />
                <div className="block-single_image block-content_element ui-align_right tw:mb-0! custom-mask mask-2 design-3c88bc5">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper tw:w-[100%]!">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2026/08/Time-Wise-—-Time-Management-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="Time Wise — Time Management"
                        sizes="(max-width: 1146px) 100vw, 1146px"
                      />
                    </div>
                  </div>
                </div>
                <div className="block-single_image block-content_element ui-align_left custom-mask mask-3">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        decoding="async"
                        width={1145}
                        height={1374}
                        src="/media/2026/08/Time-Wise-—-Time-Management-5.png"
                        className="ui-single_image-img attachment-full"
                        alt="Time Wise — Time Management"
                        sizes="(max-width: 1145px) 100vw, 1145px"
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
                        alt="Time Wise"
                        src="/media/2026/08/The-Spark-Logo-1.svg"
                        width={948}
                        height={562}
                      />
                    </div>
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
                  <h2 className="tw:mb-[24px]!">Take Control of Your Time, Focus, and Priorities</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    A busy day can fill up quickly, and that doesn’t always mean the right work is getting done.
                    Meetings, deadlines, and constant requests can make it difficult to know what deserves your
                    attention first. Time Wise helps participants make those decisions and stay focused on what matters.
                  </p>
                </div>
              </div>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    The program is built around proven prioritization frameworks, including the Eisenhower matrix and
                    the Pareto principle, combined with practical techniques for managing distraction and planning
                    realistic workloads. Participants apply each technique to their own current workload, leaving with a
                    personalized weekly plan rather than a generic checklist.
                  </p>
                  <p />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-edf40f4 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/Time-Wise-—-Time-Management-6.png"
                                className="ui-single_image-img attachment-full"
                                alt="Time Wise — Time Management"
                                sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                <h2>Why This Program Matters?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-f234b75">
                    <div className="column-content">
                      <p>
                        Poor time management creates missed deadlines, last-minute pressure on colleagues, and a
                        constant sense of being behind. Teams with strong prioritization habits deliver more
                        consistently and with far less stress, regardless of workload volume.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-e9ab9d0 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What Participants Will Learn</h2>
                  </SectionTitle>
                  <Divider light />
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Apply the Eisenhower matrix to separate urgent from important work.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Use the Pareto principle to focus on highest-impact activities.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Build realistic daily and weekly plans that protect focus time.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Manage interruptions, meeting overload, and multitasking.
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        Recognize and correct procrastination patterns early.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-2626f45 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">Program Modules</h2>
                    </SectionTitle>
                    <Divider light />
                    <ul className="site-info-list design-7942833">
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 1: Priorities First: The Eisenhower Matrix</strong>
                          <br />
                          Separating urgent tasks from genuinely important work.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 2: The Vital Few: Applying the Pareto Principle</strong>
                          <br />
                          Focusing energy on the activities that drive most results.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 3: Planning and Protecting Focus Time</strong>
                          <br />
                          Building realistic plans and defending time for deep work.
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <strong>Module 4: Beating Procrastination and Distraction</strong>
                          <br />
                          Managing digital distraction and building sustainable habits.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column className="col-md-5">
            <Carousel
              className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-c4fed88"
              options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1, dots: true }}
            >
              <div className="section-row layout-row inner-row row">
                <Column className="col-md-2 col-2">
                  <div className="block-single_image block-content_element ui-align_left design-0421efd">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={512}
                          height={512}
                          src="/media/2025/06/hni-svg-1.svg"
                          className="ui-single_image-img attachment-full"
                          alt="hni svg"
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <div className="m-b-md column col-md-10 col-10">
                  <div className="column-content column-inner">
                    <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-9dbdf06 align-left tw:[color:var(--site-primary-color)]!">
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <p>
                        Professionals, managers, and teams who want to manage competing priorities more effectively and
                        reduce day-to-day overwhelm.
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
          <Column className="col-md-7">
            <SectionTitle>
              <h2>Frequently asked questions</h2>
            </SectionTitle>
            <Divider />
            <Accordion
              className="site-toggles block-content_element boxFaqMain"
              items={[
                {
                  title: "Can this program be customized?",
                  content: (
                    <>
                      <p>Yes. HNI adapts exercises to your organization’s typical workload patterns and tools</p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "What is the Eisenhower matrix?",
                  content: (
                    <>
                      <p>
                        A framework for sorting tasks by urgency and importance, so effort goes to what truly matters.
                      </p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is the training practical?",
                  content: (
                    <>
                      <p>Yes. Participants build a personalized weekly plan using their own real workload.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "What will participants gain?",
                  content: (
                    <>
                      <p>A practical system for prioritizing work and reducing daily overwhelm.</p>
                    </>
                  ),
                },
              ]}
            />
          </Column>
        </div>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of Time Wise."}
          links={[{ href: "/trainingprograms/stress-management/", label: "Stress Management Course" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
