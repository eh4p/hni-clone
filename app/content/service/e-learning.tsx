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

export function ServiceELearning() {
  return (
    <PageFrame
      title="E-Learning"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/e-learning/"
      article="post-6817 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-3e57b89 section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">E-Learning System for Stronger Performance</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Training should be easy to access, simple to follow, and useful enough for people to apply after
                    they finish.
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
              <div className="site-container container d-flex flex-wrap p-0">
                <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-373b9cc ui-do_btn">
                  <Link
                    className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                    href="/get-in-touch/"
                  >
                    <span className="btn-text" data-text="Build Your eLearning Solution">
                      Build Your eLearning Solution
                    </span>
                    <i className="ui-btn3-icon fas fa-arrow-right" />
                  </Link>
                </div>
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
                      className="block-single_image block-content_element ui-align_left tw:mr-[-1.4rem]! tw:mb-[0.6rem]! img-mask-1 play-im2"
                      data-appear-animation="zoomIn"
                      data-appear-animation-delay="500"
                    >
                      <div className="column-content">
                        <div className="ui-single_image-wrapper">
                          <Image
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            width={1704}
                            height={2154}
                            src="/media/2025/05/portal-dark.png"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            sizes="(max-width: 1704px) 100vw, 1704px"
                          />
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
                <Column className="col-md-7 col-7">
                  <Reveal
                    as="div"
                    className="block-single_image block-content_element ui-align_left tw:mb-[0rem]! tw:ml-[-0.45rem]! img-mask-2 play-im"
                    data-appear-animation="zoomIn"
                    data-appear-animation-delay="200"
                  >
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          decoding="async"
                          width={2032}
                          height={2154}
                          src="/media/2025/05/the-great-hack-dark.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          sizes="(max-width: 2032px) 100vw, 2032px"
                        />
                      </div>
                    </div>
                  </Reveal>
                </Column>
              </div>
            </Column>
            <Column className="col-md-10 offset-lg-0 col-lg-5 offset-md-1 tw:pr-[17px]! tw:pl-[14px]!">
              <SectionTitle>
                <h2>Digital Learning Built Around Real Business Needs</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <p>
                        Not every training topic needs a classroom. Some content works better when people can open it
                        anytime, move through it at their own pace, and return to it when they need a reminder. That is
                        where a well-designed eLearning System can make training easier to deliver and easier to manage.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! section-row-has-fill site-inner-container design-f46b441">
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
                        Digital Learning Built
                      </h4>
                      <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]!">
                        <strong>Around Real Business Needs</strong>
                      </h4>
                      <TextBlock>
                        <p>
                          Not every training topic needs a classroom. Some content works better when people can open it
                          anytime, move through it at their own pace, and return to it when they need a reminder. That
                          is where a well-designed eLearning System can make training easier to deliver and easier to
                          manage.
                        </p>
                        <p>
                          At HNI, we build digital learning experiences for onboarding, compliance, leadership, product
                          knowledge, soft skills, and internal processes.
                        </p>
                      </TextBlock>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
            <Column className="col-md-7">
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
                        <p>
                          Yes. Creativity is a skill that improves with the right techniques and structured practice.
                        </p>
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
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-51bb2f4 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlurRed column col-lg-6 design-b54c05b">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">
                      Digital Learning Built Around Real Business Needs
                    </h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-8cdca56">
                    <div className="column-content">
                      <p>
                        Whether you need a full eLearning System or one digital training asset, HNI can help you shape
                        the content, format, and delivery around your people and goals.
                      </p>
                      <p>
                        From content design and production to LMS setup and learning reports, the process can be built
                        around what your organisation actually needs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#f5f5f5]! section-row-has-fill site-inner-container design-f46b441">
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
                      <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]!">
                        <strong>Why Choose HNI eLearning?</strong>
                      </h4>
                      <TextBlock>
                        <p>
                          HNI brings together learning design, creative production, and digital tools to create
                          eLearning experiences that are clear, engaging, and practical.
                        </p>
                      </TextBlock>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
            <Column className="col-md-7">
              <ul className="site-info-list design-7942833">
                <li className="site-info-list-item design-e5777b0">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-[#901e59]!">
                      <b>NELC-Certified Excellence</b>
                      <b>
                        <br />
                      </b>
                    </span>
                    <span className="tw:font-normal!">
                      HNI is recognised for quality and innovation in Saudi Arabia, giving organisations more confidence
                      in the standard of the learning experience.
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item design-e5777b0">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-[#901e59]!">
                      <b>Proven Expertise</b>
                      <b>
                        <br />
                      </b>
                    </span>
                    <span className="tw:font-normal!">
                      With more than 6 years of experience in eLearning and the trust of 50+ leading organisations, HNI
                      understands how digital learning works in real corporate environments.
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item design-e5777b0">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-[#901e59]!">
                      <b>Custom-Tailored Solutions</b>
                      <b>
                        <br />
                      </b>
                    </span>
                    <span className="tw:font-normal!">
                      Every organisation has different teams, goals, systems, and learning needs. HNI designs eLearning
                      solutions around your audience, brand, and training objectives.
                    </span>
                  </div>
                </li>
              </ul>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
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
                                src="/media/2026/10/e-learning-06-faq-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Smiling Emirati learner with headphones studying online on a laptop"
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
                    title: "What is an eLearning System?",
                    content: (
                      <>
                        <p>
                          An eLearning System is a digital way to deliver and manage training. It can include learning
                          modules, videos, activities, assessments, reports, and an LMS.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Can HNI customise eLearning content for our company?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can customise the content, examples, visuals, language, learning flow, branding, and
                          activities based on your company’s needs.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "What types of eLearning content does HNI provide?",
                    content: (
                      <>
                        <p>
                          HNI provides interactive modules, digital activities, scenario-based learning, motion
                          graphics, 3D animated videos, LMS solutions, and instructor-led videos.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Is eLearning suitable for large teams in different locations?",
                    content: (
                      <>
                        <p>
                          Yes. eLearning works well for companies with teams in different branches, cities, or countries
                          because it helps deliver the same learning experience at scale.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "How can companies measure the success of an eLearning programme?",
                    content: (
                      <>
                        <p>
                          Success can be measured through completion rates, assessments, progress reports, learner
                          feedback, engagement levels, and LMS analytics.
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
