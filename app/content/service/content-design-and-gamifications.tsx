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
import { CourseModules, Accordion } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function ServiceContentDesignAndGamifications() {
  return (
    <PageFrame
      title="Content Design and Gamifications​"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/content-design-and-gamifications/"
      article="post-6874 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-627e304 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-6">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Digital Learning Solutions That Engage</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    HNI designs learning content and gamified experiences that make training easier to understand,
                    practice, and remember.
                  </Reveal>
                  <div className="site-container container d-flex flex-wrap p-0">
                    <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-39a85f9 ui-do_btn">
                      <Reveal
                        as="a"
                        data-appear-animation="fadeInDown"
                        data-appear-animation-delay="1000"
                        className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                        href="/get-in-touch/"
                      >
                        <span className="btn-text" data-text="Design Your Learning Experience">
                          Design Your Learning Experience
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
        <div className="section-row layout-row top-row design-e9c0b34 site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-10 offset-lg-0 col-lg-7 offset-md-1">
              <div className="section-row layout-row inner-row row design-031ab4f no-padding section-row-o-content-middle section-row-flex">
                <div className="position-relative z-index-2 column col-md-5 col-5">
                  <div className="column-content column-inner">
                    <Reveal
                      as="div"
                      className="block-single_image block-content_element ui-align_left tw:mr-[-1.4rem]! tw:mb-[0.6rem]! img-mask-1 play-im"
                      data-appear-animation="zoomIn"
                      data-appear-animation-delay="500"
                    >
                      <div className="column-content">
                        <div className="ui-single_image-wrapper">
                          <Image
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            width={957}
                            height={1077}
                            src="/media/2025/06/Screenshot_2026-10-01_005345_dark.png"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            sizes="(max-width: 957px) 100vw, 957px"
                          />
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
                <Column className="col-md-7 col-7">
                  <Reveal
                    as="div"
                    className="block-single_image block-content_element ui-align_left tw:mb-[0rem]! tw:ml-[-0.45rem]! img-mask-2 play-im2"
                    data-appear-animation="zoomIn"
                    data-appear-animation-delay="200"
                  >
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          decoding="async"
                          width={832}
                          height={1077}
                          src="/media/2025/06/Screenshot_2026-10-01_005445_dark.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          sizes="(max-width: 832px) 100vw, 832px"
                        />
                      </div>
                    </div>
                  </Reveal>
                </Column>
              </div>
            </Column>
            <Column className="col-md-10 offset-lg-0 col-lg-5 offset-md-1 tw:pr-[17px]! tw:pl-[14px]!">
              <SectionTitle>
                <h2>Learning Content That Feels Useful</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element design-554d7b5">
                    <div className="column-content">
                      <p>
                        <span className="tw:font-normal!">
                          Learning content should not feel like a copied manual or a long presentation. It should help
                          people understand the idea, practice it, and connect it to their real work. It should guide
                          learners step by step, making complex ideas easier to grasp and apply. When content is
                          designed well, it becomes something people can use, not just something they complete.
                        </span>
                      </p>
                      <p>
                        <span className="tw:font-normal!">
                          At HNI, we design learning experiences that are clear, practical, and built around the people
                          who will actually use them, ensuring every element supports real understanding and
                          application.
                        </span>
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
          className="section-row layout-row row top-row bgCover design-1918d3c section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Learning Content That Feels Useful</h2>
                  </SectionTitle>
                  <Divider light className="tw:mb-[30px]!" />
                  <div className="block-text_column block-content_element boxFaqBlack design-a038920">
                    <div className="column-content">
                      <p>
                        Learning content should not feel like a copied manual or a long presentation. It should help
                        people understand the idea, practice it, and connect it to their real work. It should guide
                        learners step by step, making complex ideas easier to grasp and apply. When content is designed
                        well, it becomes something people can use, not just something they complete.
                      </p>
                      <p>
                        At HNI, we design learning experiences that are clear, practical, and built around the people
                        who will actually use them, ensuring every element supports real understanding and application.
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
        <div className="section-row layout-row top-row z-indexUp tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-67697f9 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-94667b2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden play-im3">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                className="ui-single_image-img"
                                src="/media/2025/06/Screenshot-2026-10-01-005416-932x932.png"
                                width={932}
                                height={932}
                                alt="Screenshot 2026-10-01 005416"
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
                <h2>Learning That Connects and Sticks</h2>
              </SectionTitle>
              <Divider className="tw:mb-[50px]!" />
              <div className="block-text_column block-content_element boxFaqBlack design-554d7b5">
                <div className="column-content">
                  <p>
                    Every organization has its own way of working. Every audience has its own level, challenges, and
                    expectations. That is why learning content needs to be designed carefully, not just written quickly.
                  </p>
                  <p>
                    HNI works with clients, subject matter experts, and success partners to build customized curricula
                    for different tracks, industries, and managerial levels. The aim is simple: create learning that
                    feels relevant, keeps people involved, and supports real performance.
                  </p>
                  <p>
                    Our design approach is based on outcomes. Before shaping the content, we look at what participants
                    need to know, what they need to practice, and what should change after the learning experience.
                  </p>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row scrol-sec tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! section-row-has-fill site-inner-container design-f46b441 tw:[--block-column-gap:35px]!">
          <ContainerRow className="ui-column-gap-35 block-column-gap">
            <Column className="col-lg-6 design-0452e5b">
              <div className="site-sticky">
                <Carousel
                  className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-715c40a"
                  options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1 }}
                >
                  <div className="section-row layout-row inner-row row tw:mt-[25px]! tw:mr-[25px]! tw:mb-[25px]! tw:ml-[25px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-secondary-color)]! tw:rounded-[25px]! section-row-has-fill">
                    <Column className="col-md-12 col-2">
                      <SectionTitle>
                        <h2 className="tw:[color:var(--site-light-color)]!">Our Content Design Services</h2>
                      </SectionTitle>
                      <Divider light className="tw:mb-[30px]!" />
                      <div className="block-text_column block-content_element boxFaqBlack design-a038920">
                        <div className="column-content">
                          <p>
                            Content That Supports the Learning Goal
                            <br /> HNI designs, reviews, and customizes learning content for workshops, e-learning,
                            digital learning solutions, gamified activities, and long-term learning journeys.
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
                  <TextBlock>
                    <p>
                      We design custom content and curricula based on the learning goal, audience, and business context.
                      <br /> The result is content that is clear, practical, and easy to deliver.
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Outcome-based structure
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Practical learning activities
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Custom curriculum design
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <TextBlock>
                    <p>
                      Some organizations already have training content, but it may need a better structure or a stronger
                      learning flow.
                    </p>
                    <p>
                      HNI reviews current material and highlights what can be improved, simplified, updated, or
                      redesigned.
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Content review
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Learning flow evaluation
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Improvement recommendations
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <TextBlock>
                    <p>The same content does not work for every audience.</p>
                    <p>
                      HNI adapts learning material based on managerial level, industry, department, and learner needs
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Level-based customization
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Industry-specific examples
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Relevant workplace context
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <TextBlock>
                    <p>Gamification makes learning more active and easier to remember.</p>
                    <p>
                      HNI adds challenges, scoring, activities, games, or simulation elements when they support the
                      learning goal.
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Game-based learning
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Interactive activities
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Higher learner engagement
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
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
                        decoding="async"
                        width={1146}
                        height={1373}
                        src="/media/2025/06/Voice-Up-—-Presentation-Skills-2.png"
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
                        src="/media/2026/08/Voice-Up-—-Presentation-Skills-2.png"
                        className="ui-single_image-img attachment-full"
                        alt="Voice Up — Presentation Skills"
                        sizes="auto, (max-width: 1145px) 100vw, 1145px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Column className="offset-lg-0 col-lg-6 offset-md-1 design-7cbfcdf">
              <SectionTitle>
                <h2>Success Stories</h2>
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
                      Learning Experiences Built for Leading Organizations
                      <br /> HNI has supported content design and learning experience projects for organizations across
                      different sectors. Each project was shaped around the client’s goals, audience, and desired
                      learning outcomes
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
              <ul className="site-info-list">
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    SAL
                    <br />
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    SCTDA
                    <br />
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    SABIC
                    <br />
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">STA</div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    Al-Futtaim Automotive
                    <br />
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    Emirates Foundation
                    <br />
                  </div>
                </li>
              </ul>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-ea64b3b section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-md-6" />
              <div className="bgBlurRed column col-lg-6 design-73f46ca">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">How We Design Better Learning</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-8cdca56">
                    <div className="column-content">
                      <p>
                        A Clear Method Behind the Experience
                        <br /> Good learning design is not about adding visuals or activities for the sake of it. Every
                        element should have a reason. A discussion, a video, a case study, a game, or a digital activity
                        should all support the same learning direction.
                      </p>
                      <p>
                        HNI has developed a design methodology that brings together learning pillars, outcome-driven
                        thinking, and hands-on practice. This helps us create training workshops, e-learning solutions,
                        animated videos, blended journeys, and digital tools that feel connected from start to finish.
                      </p>
                      <p>
                        We also use interactive activities and technology to make the experience stronger. The goal is
                        not to make learning look busy. The goal is to help people stay involved and take something
                        useful back to work.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row z-indexUp tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-6 design-866b344">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-afc3311 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-02fe5a4">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                loading="lazy"
                                decoding="async"
                                width={800}
                                height={800}
                                src="/media/2026/10/content-design-10-gamification-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Emirati manager smiling as he makes a move in a business simulation game"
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
              <SectionTitle>
                <h2>Gamification With Purpose</h2>
              </SectionTitle>
              <Divider />
              <div className="block-text_column block-content_element tw:mb-[20px]! design-f234b75">
                <div className="column-content">
                  <p>
                    More Than Games. Real Engagement.
                    <br /> Gamification is not only about points, badges, or rewards. When it is designed properly, it
                    gives people a reason to participate, make decisions, solve problems, and stay involved.
                  </p>
                  <p>
                    HNI’s gamification team creates experiences that turn traditional learning and internal
                    communication into interactive journeys. These experiences can be digital, physical, live, virtual,
                    or blended depending on the goal.
                  </p>
                  <p>
                    The work sits between creativity and strategy. Every game, simulation, activity, or tool is designed
                    around a business need while keeping the participant experience at the center.
                  </p>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <CourseModules banner="design-0981bab" title={"Gamification Solutions"}>
          <div className="block-text_column block-content_element design-a038920">
            <div className="column-content">
              <p>
                Interactive Experiences Built Around Business Goals
                <br /> HNI creates gamified experiences that can support learning, onboarding, internal communication,
                retreats, team building, and behavioral change.
              </p>
            </div>
          </div>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack togglese601319f7bb1a171f752c539e27c5a82"
            items={[
              {
                title: "Simulation-Based Learning",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        Simulations allow people to practice decisions in a realistic but safe environment.They help
                        participants understand the impact of their choices without real-world risk.<b>Key Features:</b>
                        <ul>
                          <li aria-level={1}>Realistic scenarios</li>
                          <li aria-level={1}>Decision-making practice</li>
                          <li aria-level={1}>Safe learning environment</li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Board Games and Live Activities",
                content: (
                  <>
                    <p>Board games and live activities bring people together around shared challenges.</p>
                    <p>They work well for workshops, retreats, leadership sessions, and team building experiences.</p>
                    <p>
                      <b>Key Features:</b>
                    </p>
                    <ul>
                      <li aria-level={1}>Group interaction</li>
                      <li aria-level={1}>Shared problem-solving</li>
                      <li aria-level={1}>High participation</li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Digital Tools",
                content: (
                  <>
                    <p>Digital tools make the learning experience more flexible and interactive.</p>
                    <p>They can be used before, during, or after a program to keep learners connected.</p>
                    <p>
                      <b>Key Features:</b>
                    </p>
                    <ul>
                      <li aria-level={1}>Interactive digital journeys</li>
                      <li aria-level={1}>Easy learner access</li>
                      <li aria-level={1}>Engagement tracking</li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "VR and 360 Experiences",
                content: (
                  <>
                    <p>
                      VR and 360 experiences create immersive learning moments that normal content cannot always
                      deliver.
                    </p>
                    <p>
                      They are useful for onboarding, safety, customer experience, leadership scenarios, and workplace
                      simulations.
                    </p>
                    <p>
                      <b>Key Features:</b>
                    </p>
                    <ul>
                      <li aria-level={1}>Immersive experience</li>
                      <li aria-level={1}>Strong visual learning</li>
                      <li aria-level={1}>Realistic environments</li>
                    </ul>
                  </>
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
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
                    as="div"
                    className="site-u-heading design-fb406d8 design-39713dd"
                    data-appear-animation="fadeInDown"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:[color:var(--site-light-color)]!">Our Gamification Impact at a Glance</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <hr className="separator-line tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center solid tw:bg-[#bb2774]! tw:h-[1px]! tw:w-[10%]!" />
                  </div>
                  <div className="block-text_column block-content_element design-a038920">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        Designed In-House and Tested With Learners
                        <br /> HNI’s gamification work includes original tools, simulations, board games, digital
                        activities, and immersive learning experiences designed to keep people involved.
                      </p>
                    </div>
                  </div>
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
                        <div className="stats-text">In-House Designed Simulations</div>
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
                          data-counter-value="15"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">Board Games</div>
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
                          data-counter-value="20"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">Digital Tools</div>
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
                          data-counter-value="15"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">Original VR Learning Experiences</div>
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
                          data-counter-value="10"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">360 Experiences</div>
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
                          data-counter-value="5"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">Gamified Onboarding Journeys</div>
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
                          data-counter-value="20"
                          data-separator="none"
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="stats-text">themed retreats and team building experiences</div>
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
            <Column className="offset-lg-0 col-lg-6 offset-md-1 design-7cbfcdf">
              <SectionTitle>
                <h2>Why Choose HNI Content Design and Gamification?</h2>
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
                      Learning Built Around People
                      <br /> HNI combines instructional design, creative thinking, technology, and facilitation
                      experience to build learning that feels useful, not forced.
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
              <ul className="site-info-list">
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <b>Outcome-Driven Design</b>
                    <b>
                      <br />
                    </b>
                    We start with what learners need to understand, practice, or do differently
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <b>Customized to the Audience</b>
                    <b>
                      <br />
                    </b>
                    Content can be adapted by industry, managerial level, function, culture, and learning objective.
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <b>Practical and Interactive</b>
                    <b>
                      <br />
                    </b>
                    HNI uses activities, digital tools, simulations, videos, and gamified elements to keep learning
                    active.
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <b>Built With Experts</b>
                    <b>
                      <br />
                    </b>
                    We work with clients, SMEs, and success partners to make sure the content is accurate and realistic
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <b>Designed for Better Recall</b>
                    <b>
                      <br />
                    </b>
                    Interactive design helps people remember the learning because they were part of the experience
                  </div>
                </li>
              </ul>
            </Column>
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
                        src="/media/2026/10/content-design-13-why-choose-back.webp"
                        className="ui-single_image-img attachment-full"
                        alt="Emirati facilitator explaining a learning game to a team holding cards"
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
                        width={932}
                        height={1077}
                        src="/media/2025/06/Screenshot-2026-10-01-005416.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="auto, (max-width: 932px) 100vw, 932px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row overlay bgCover design-4a79681 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <Reveal
                as="div"
                className="site-u-heading design-fb406d8 design-39713dd"
                data-appear-animation="fadeInDown"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:text-white!">Game-Based Learning Feedback:</h2>
                </div>
              </Reveal>
              <div className="site-separator">
                <hr className="separator-line tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center solid tw:bg-[#bb2774]! tw:h-[1px]! tw:w-[10%]!" />
              </div>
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
                    <div className="stats-block stats-top counterBox design-bec1d62 tw:mb-0! tw:pt-[40px]! tw:pr-[15px]! tw:pb-[40px]! tw:pl-[15px]! tw:bg-[#ffffff]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <Reveal
                          as="div"
                          className="stats-number tw:[color:var(--site-secondary-color)]!"
                          data-speed="3"
                          data-counter-value="1,800"
                          data-separator=","
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust tw:[color:var(--site-primary-light-5)]!">+</div>
                        <div className="stats-text tw:[color:var(--site-secondary-color)]!">
                          Game-Based Learning Feedback Responses
                        </div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-bec1d62 tw:mb-0! tw:pt-[40px]! tw:pr-[15px]! tw:pb-[40px]! tw:pl-[15px]! tw:bg-[#ffffff]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <Reveal
                          as="div"
                          className="stats-number tw:[color:var(--site-secondary-color)]!"
                          data-speed="3"
                          data-counter-value="92"
                          data-separator=","
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust">%</div>
                        <div className="stats-text tw:[color:var(--site-secondary-color)]!">Fun and Engaging</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-bec1d62 tw:mb-0! tw:pt-[40px]! tw:pr-[15px]! tw:pb-[40px]! tw:pl-[15px]! tw:bg-[#ffffff]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <Reveal
                          as="div"
                          className="stats-number tw:[color:var(--site-secondary-color)]!"
                          data-speed="3"
                          data-counter-value="86"
                          data-separator=","
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust">%</div>
                        <div className="stats-text tw:[color:var(--site-secondary-color)]!">Simple and Clear</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-bec1d62 tw:mb-0! tw:pt-[40px]! tw:pr-[15px]! tw:pb-[40px]! tw:pl-[15px]! tw:bg-[#ffffff]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <Reveal
                          as="div"
                          className="stats-number tw:[color:var(--site-secondary-color)]!"
                          data-speed="3"
                          data-counter-value="91"
                          data-separator=","
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust">%</div>
                        <div className="stats-text tw:[color:var(--site-secondary-color)]!">Strongly Recommend</div>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container section-row-o-equal-height section-row-flex">
                  <Column>
                    <div className="stats-block stats-top counterBox design-bec1d62 tw:mb-0! tw:pt-[40px]! tw:pr-[15px]! tw:pb-[40px]! tw:pl-[15px]! tw:bg-[#ffffff]! tw:rounded-[20px]!">
                      <div className="stats-desc">
                        <Reveal
                          as="div"
                          className="stats-number tw:[color:var(--site-secondary-color)]!"
                          data-speed="3"
                          data-counter-value="88"
                          data-separator=","
                          data-decimal="."
                        >
                          0
                        </Reveal>
                        <div className="counter_suffix mycust">%</div>
                        <div className="stats-text tw:[color:var(--site-secondary-color)]!">Improved Understanding</div>
                      </div>
                    </div>
                  </Column>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-6 col-md-12 tw:bg-[#ffffff]!">
              <SectionTitle>
                <h2>Frequently Asked Questions</h2>
              </SectionTitle>
              <Divider className="tw:mb-[50px]!" />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "What are digital learning solutions?",
                    content: (
                      <>
                        <p>
                          Digital learning solutions are learning experiences delivered or supported through digital
                          tools. They can include e-learning, simulations, digital activities, gamified experiences, VR,
                          360 videos, and blended learning formats.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Can HNI design content from scratch?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can design custom content and curricula from scratch based on your goals, audience,
                          industry, and desired learning outcomes.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Can HNI improve our existing training content?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can review your current content and improve the structure, flow, activities, and
                          overall learning experience.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "How does gamification help learning?",
                    content: (
                      <>
                        <p>
                          Gamification helps people participate, make decisions, solve challenges, and practice skills
                          in a more engaging way.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Can gamification be used for onboarding?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can design gamified onboarding journeys that help new employees understand the
                          company, culture, processes, and expectations in a more interactive way.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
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
                                decoding="async"
                                className="ui-single_image-img"
                                src="/media/2025/05/Screenshot-2026-09-30-223122-852x852.png"
                                width={852}
                                height={852}
                                alt="Screenshot 2026-09-30 223122"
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
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[50px]! tw:pb-[60px]! design-f46b441">
          <Column className="col-md-12 d-none">
            <h2 className="ui-custom_heading ui-do_custom_heading align-left tw:[color:var(--site-primary-light-5)]! tw:[font-family:Abril_Fatface]! tw:font-normal! tw:[font-style:normal]!">
              Create Learning People Remember
            </h2>
            <TextBlock>
              <p>
                <span className="tw:font-normal!">
                  HNI helps organizations design content and gamified experiences that make learning more active,
                  relevant, and easier to apply.
                </span>
              </p>
            </TextBlock>
            <div className="ui-btn3-container ui-btn3-inline ui-do_btn">
              <button className="ui-btn3 ui-btn3-shape-rounded btn-hover-text-effect hover-text-switch-up btn btn-modern btn-md btn-primary">
                <span className="btn-text" data-text="Let’s Design Your Learning Experience">
                  Let’s Design Your Learning Experience
                </span>
              </button>
            </div>
          </Column>
        </div>
        <ClientQuote />
      </div>
    </PageFrame>
  );
}
