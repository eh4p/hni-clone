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

export function ServiceTrainingNeedsAnalysis() {
  return (
    <PageFrame
      title="Training Needs Analysis"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/training-needs-analysis/"
      article="post-20781 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-723370b section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12">
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-6">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-3ab3ada design-43b0d27"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Courses Built on Needs</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Know what your teams really need to learn before you build the course.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Start Your Training Needs Analysis">
                        Start Your Training Needs Analysis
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
                            width={1024}
                            height={1536}
                            src="/media/2026/07/Training-Needs-Analysis-3.png"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            sizes="(max-width: 1024px) 100vw, 1024px"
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
                          width={1023}
                          height={1537}
                          src="/media/2026/07/Training-Needs-Analysis-2.png"
                          className="ui-single_image-img attachment-full"
                          alt="Training Needs Analysis"
                          sizes="(max-width: 1023px) 100vw, 1023px"
                        />
                      </div>
                    </div>
                  </Reveal>
                </Column>
              </div>
            </Column>
            <Column className="col-md-10 offset-lg-0 col-lg-5 offset-md-1 tw:pr-[17px]! tw:pl-[14px]!">
              <SectionTitle>
                <h2>Start With the Right Training Question</h2>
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
                        Training should not begin with choosing a course title. It should begin with understanding the
                        gap. What is slowing the team down? What skills are missing? Which roles need support now, and
                        which capabilities will matter later?
                      </span>
                    </p>
                    <p>
                      <span className="tw:font-normal!">
                        That is where a Training Needs Analysis gives the work a clear starting point.
                      </span>
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-d3cd0ad section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-md-6" />
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Build Training Around Real Gaps</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-5e50e95">
                    <div className="column-content">
                      <p>
                        <span className="tw:text-white!">
                          It is easy to say, “Our team needs training.” The harder part is knowing what kind of training
                          will actually make a difference.
                          <br /> Some employees may need technical knowledge. Others may need better communication,
                          stronger ownership, clearer leadership habits, or more confidence in decision-making. If all
                          of these needs are treated the same way, the training becomes too broad, and the results
                          become harder to see.
                          <br /> HNI uses training needs analysis to look at the real picture inside the organization.
                          We review roles, competencies, current performance, and business priorities, then turn that
                          into a clearer learning direction.
                          <br /> For online courses, this step matters even more. The course should be focused,
                          practical, and easy to connect to everyday work, not just a long set of modules employees have
                          to complete.
                          <br /> Suggested Visual:
                          <br /> A team reviewing a training roadmap, employee performance dashboard, or competency map
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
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
                      <h3 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-3686d03 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]! tw:tracking-0!">
                        What TNA Helps You Identify
                      </h3>
                      <div className="block-text_column block-content_element design-a038920">
                        <div className="column-content">
                          <p>
                            Clear Gaps. Better Priorities. Smarter Training.
                            <br /> A training needs analysis helps decision-makers see where learning is needed most. It
                            can be used as a standalone project or as the first step before building a full training
                            plan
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
                    Skill Gap Identification
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>We compare the skills employees have today with what their roles actually require.</p>
                    <p>This makes the gap easier to see and easier to prioritize.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Current skill review
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Role-based gap analysis
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Clear development priorities
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Competency-Based Analysis
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>Competencies make performance expectations more specific.</p>
                    <p>They help connect training needs to real behaviours, not just general job descriptions.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Competency mapping
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Behavioural indicators
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Role-aligned analysis
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Strategic Training Planning
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>When teams understand the bigger picture, they work with more focus.</p>
                    <p>
                      HNI designs strategy alignment events that help employees connect their roles to shared goals,
                      priorities, and business direction.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Clearer business alignment
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Shared understanding of goals
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Stronger cross-team focus
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Departmental Development Insights
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>Every department has its own challenges.</p>
                    <p>
                      We look at team-level needs, so the final plan does not treat everyone as if they need the same
                      learning journey.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Department-level analysis
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Team development priorities
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Practical recommendations
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Training Plan Design
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>The findings are turned into a clear training plan.</p>
                    <p>The plan shows what to train, who needs it, and how the learning journey can be organised.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Data-based training plan
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Clear learning priorities
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Practical direction
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <CourseModules banner="design-2c9e156" title={"TNA Process"}>
          <div className="block-text_column block-content_element design-a038920">
            <div className="column-content">
              <p>
                <strong>From Discovery to Training Plan</strong>
              </p>
              <p>
                The process is kept clear from the beginning, so the organisation knows what will happen, who will be
                involved, and what the final output will include
              </p>
            </div>
          </div>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack togglese601319f7bb1a171f752c539e27c5a82"
            items={[
              {
                title: "Phase 01: Preparation and Launching",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        This phase sets the project direction and aligns everyone involved before the analysis starts.
                        <b>Includes:</b>
                        <ul>
                          <li aria-level={1}>Planning the roadmap</li>
                          <li aria-level={1}>Aligning expectations</li>
                          <li aria-level={1}>Launching event</li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Phase 02: On-Ground Implementation",
                content: (
                  <>
                    <p>This is where input is collected from different levels inside the organisation.</p>
                    <p>
                      <b>Includes:</b>
                    </p>
                    <ul>
                      <li aria-level={1}>Interviews</li>
                      <li aria-level={1}>Surveys</li>
                      <li aria-level={1}>Focus groups</li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Phase 03: Reporting Phase",
                content: (
                  <>
                    <p>
                      The collected input is reviewed and translated into findings, priorities, and a clear training
                      plan.
                    </p>
                    <p>
                      <b>Includes:</b>
                    </p>
                    <ul>
                      <li aria-level={1}>TNA report</li>
                      <li aria-level={1}>Training plan</li>
                      <li aria-level={1}>Development priorities</li>
                    </ul>
                  </>
                ),
                compact: true,
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Listening Across the Organisation</h2>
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
                        <span className="tw:font-normal!">
                          A good analysis cannot depend on one opinion. Leaders may see the business priorities clearly,
                          while employees understand the daily challenges more closely. Both sides are important.
                        </span>
                      </p>
                      <p>
                        <span className="tw:font-normal!">
                          HNI collects input from board members, chiefs, directors, managers, department heads, and
                          employees. This gives the final training plan a more realistic base and makes the
                          recommendations easier to use
                        </span>
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-5d57804 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-02fe5a4">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/07/Training-Needs-Analysis-8.png"
                                className="ui-single_image-img attachment-full"
                                alt="Training Needs Analysis"
                                sizes="(max-width: 1254px) 100vw, 1254px"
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
            <Column className="col-lg-6 design-0452e5b">
              <div className="site-sticky">
                <Carousel
                  className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 numbered-dots custom-step-items design-715c40a"
                  options={{ margin: 10, autoplayTimeout: 5000, items: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1 }}
                >
                  <div className="section-row layout-row inner-row row tw:mt-[25px]! tw:mr-[25px]! tw:mb-[25px]! tw:ml-[25px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[var(--site-secondary-color)]! tw:rounded-[25px]! section-row-has-fill">
                    <Column className="col-md-12 col-2">
                      <h3 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-3686d03 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]! tw:tracking-0!">
                        Implementation Methods
                      </h3>
                      <div className="block-text_column block-content_element design-a038920">
                        <div className="column-content">
                          <p>
                            Practical Ways to Understand Learning Needs
                            <br /> A training needs analysis helps decision-makers see where learning is needed most. It
                            can be used as a standalone project or as the first step before building a full training
                            plan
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
                    Interviews
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>Interviews are usually held with senior leaders, directors, managers, and department heads.</p>
                    <p>They help uncover priorities, expectations, and performance issues that need attention.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Leadership-level insights
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Business priority review
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Clear strategic direction
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Surveys
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>Surveys give a wider group of employees the chance to share input.</p>
                    <p>
                      They are useful when the organization needs structured feedback across departments, levels, or
                      locations.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <p />
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Organisation-wide input
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Scalable data collection
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Clear employee feedback
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Focus Groups
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>When teams understand the bigger picture, they work with more focus.</p>
                    <p>
                      HNI designs strategy alignment events that help employees connect their roles to shared goals,
                      priorities, and business direction.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Clearer business alignment
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Shared understanding of goals
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Stronger cross-team focus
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
          className="section-row layout-row row top-row bgCover design-d5532bd section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlurRed column col-lg-6 design-d38c1c7">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Why Choose HNI Training Needs Analysis?</h2>
                  </SectionTitle>
                  <Divider light className="tw:mb-[30px]!" />
                  <div className="site-u-heading design-3ab3ada">
                    <div className="site-u-sub-heading">
                      <h4>
                        <span className="tw:text-white!">
                          From Analysis to a Plan You Can Use
                          <br />
                        </span>
                      </h4>
                      <p>
                        <span className="tw:font-normal!">
                          <span className="tw:text-white!">
                            The value of a TNA is not in collecting information. It is in what the organization does
                            with it. HNI turns the findings into a practical training direction that supports real
                            decisions.
                          </span>
                          .
                        </span>
                        ​
                      </p>
                    </div>
                  </div>
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-2e570f0">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <b>Focused Training Investment</b>
                        <b>
                          <br />
                        </b>
                        Spend training time and budget on the gaps that matter most
                      </div>
                    </li>
                    <li className="site-info-list-item design-2e570f0">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <b>Clearer View of Skill Gaps</b>
                        <b>
                          <br />
                        </b>
                        Understand current and future needs across roles, teams, and levels.
                      </div>
                    </li>
                    <li className="site-info-list-item design-2e570f0">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <b>Competency-Based Thinking</b>
                        <b>
                          <br />
                        </b>
                        Build the analysis around clear role expectations and performance behaviors
                      </div>
                    </li>
                    <li className="site-info-list-item design-2e570f0">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <b>Practical Training Roadmaps</b>
                        <b>
                          <br />
                        </b>
                        Move from findings to a plan that shows the next steps
                      </div>
                    </li>
                    <li className="site-info-list-item design-2e570f0">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <b>Support for Internal Academies</b>
                        <b>
                          <br />
                        </b>
                        Create structured development plans for internal academies based on real capability needs.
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
                        width={1254}
                        height={1254}
                        src="/media/2026/07/Training-Needs-Analysis-11.png"
                        className="ui-single_image-img attachment-full"
                        alt="Training Needs Analysis"
                        sizes="auto, (max-width: 1254px) 100vw, 1254px"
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
                        width={1254}
                        height={1254}
                        src="/media/2026/07/Training-Needs-Analysis-12.png"
                        className="ui-single_image-img attachment-full"
                        alt="Training Needs Analysis"
                        sizes="auto, (max-width: 1254px) 100vw, 1254px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Column className="offset-lg-0 col-lg-6 offset-md-1 design-7cbfcdf">
              <SectionTitle>
                <h2>Development Plans Built Around Real Needs</h2>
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
                      HNI has designed and delivered Training Needs Analysis projects for individuals and departments,
                      helping organisations identify the skills needed for current roles and future growth.
                    </p>
                    <p>
                      We have also supported competency-based analysis for internal academies, helping organisations
                      build clearer development plans across different employee levels.
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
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
                    Build Training That Actually Fits
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-f148075 design-3ab3ada tw:mb-[20px]! tw:pb-0!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading tw:[color:var(--site-light-color)]!">
                      Move away from assumptions and build training around real needs, clear gaps, and business
                      priorities.
                    </div>
                  </Reveal>
                  <div className="ui-btn3-container but-left ui-btn3-center tw:mb-0! ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInUp"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-borders btn-md btn-light tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Let’s Build Your TNA Roadmap">
                        Let’s Build Your TNA Roadmap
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-3ccfb16 no-padding section-row-has-fill">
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
                                src="/media/2026/07/Training-Needs-Analysis-13.png"
                                className="ui-single_image-img attachment-full"
                                alt="Training Needs Analysis"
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
                <h2>Frequently Asked Questions</h2>
              </SectionTitle>
              <Divider className="tw:mb-[50px]!" />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "What is Training Needs Analysis?",
                    content: (
                      <>
                        <p>
                          Training Needs Analysis is a process that helps an organization understand what employees need
                          to learn before a training plan is created. It looks at skills, roles, performance gaps, and
                          business priorities.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "How does TNA help with online courses?",
                    content: (
                      <>
                        <p>
                          TNA helps make online courses more focused. It shows what topics should be covered, who needs
                          the course, and what the learning should improve.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Can HNI deliver TNA as a separate solution?",
                    content: (
                      <>
                        <p>
                          Yes, HNI can deliver a training needs analysis as a separate project or include it within a
                          wider learning and development plan.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Who should be involved in the TNA process?",
                    content: (
                      <>
                        <p>
                          The process can include board members, chiefs, directors, managers, department heads,
                          employees, and team representatives through interviews, surveys, and focus groups.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "What is the final output of a TNA project?",
                    content: (
                      <>
                        <p>
                          The final output usually includes a TNA report, identified skill gaps, development priorities,
                          and a practical training plan.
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
