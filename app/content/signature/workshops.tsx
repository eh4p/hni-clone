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

export function SignatureHniConnectCommunicationSkills() {
  return (
    <PageFrame
      title="HNI Connect — Communication Skills"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-20954 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-74fc788 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">
                        Build Stronger Workplace Connections Through Effective Communication
                      </h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white!"
                  >
                    Communication is not just about delivering information; it is about creating understanding,
                    influencing decisions, and building relationships that hold up under pressure. HNI Connect,
                    communication skills helps professionals move beyond simply sharing information and develop the
                    skills to lead impactful workplace conversations, focusing on three core elements: words, voice, and
                    behavior.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-8967af5 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Strengthen Your Team's Communication">
                        Strengthen Your Team's Communication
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
                        src="/media/2026/08/HNI-Connect-—-Communication-Skills-1.png"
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
                        width={500}
                        height={600}
                        src="/media/2026/08/3-1.webp"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 500px) 100vw, 500px"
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
                        alt="HNI Connect"
                        src="/media/2026/08/HNI-Connect.svg"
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
                  <h2 className="tw:mb-[24px]!">Program Overview</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  <span className="tw:font-normal!">
                    Most workplace breakdowns come from unclear messages, assumptions, weak listening, or mismatched
                    communication styles. Through practical activities and real scenarios, participants learn to
                    structure clear messages using the 7Cs Communication Model, strengthen their voice and body
                    language, and recognize how different behavioral styles shape interactions through the DISC Model.
                  </span>
                </p>
              </TextBlock>
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-3ab3ada"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Why This Program Matters</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  <span className="tw:font-normal!">
                    Strong communication is the foundation of every high-performing team. Professionals who communicate
                    clearly collaborate better, resolve challenges faster, and are consistently trusted with greater
                    responsibility, particularly across the diverse, multicultural teams that define the UAE workplace.
                  </span>
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-fd5c61a section-row-has-fill section-row-no-padding design-f46b441"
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
                          Understand communication fundamentals and common workplace barriers.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Apply the 7Cs Communication Model to structure clear, purposeful messages.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Strengthen voice, tone, and non-verbal communication.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Read emotional cues in colleagues, managers, and clients.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Build resilience and composure during high-pressure situations.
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
              <Column className="col-lg-6 design-c8a94ec" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-9d65504 section-row-has-fill section-row-no-padding design-f46b441"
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
                            Module 1: Words That Win: Communication Foundations
                            <br />
                            Building clear messages and removing ambiguity using the 7Cs Model.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 2: Beyond Words: Voice and Body Language
                            <br />
                            Using tone, pace, and presence to strengthen how a message lands.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 3 : Behavioral Bridges: Listening, Questioning, and DISC
                            <br />
                            Developing listening habits and recognizing different behavioral styles.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 4 : Communication Under Pressure
                            <br />
                            Delivering feedback and navigating difficult conversations constructively.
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
                          height={494}
                          src="/media/2026/08/Castle-Of-Wizards-1-1-1024x494.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Castle of Wizards
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW59747907 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW59747907 BCX0">
                            An immersive team challenge that develops collaboration, communication, and problem-solving
                            through interactive scenarios.
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="block-single_image block-content_element ui-align_center tw:mt-[10px]! tw:mb-[20px]!">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={1024}
                          height={367}
                          src="/media/2026/08/JQ-1-2-1024x367.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Q-Jury
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="LineBreakBlob BlobObject DragDrop SCXW59747907 BCX0">
                          <span className="TextRun SCXW59747907 BCX0" lang="EN-US">
                            <span className="NormalTextRun SCXW59747907 BCX0">
                              An interactive questioning challenge that develops active listening, critical thinking,
                              and the ability to ask powerful coaching questions.
                            </span>
                          </span>
                          <span className="SCXW59747907 BCX0" />
                          <br className="SCXW59747907 BCX0" />
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="block-single_image block-content_element ui-align_center tw:mt-[10px]! tw:mb-[20px]!">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={1024}
                          height={416}
                          src="/media/2026/08/7qs_small-1024x416.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    7c’s
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW59747907 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW59747907 BCX0">
                            An interactive challenge that puts the 7Cs of communication into practice, helping
                            participants deliver clear, concise, and effective messages.
                          </span>
                        </span>
                        <span className="LineBreakBlob BlobObject DragDrop SCXW59747907 BCX0">
                          <span className="SCXW59747907 BCX0" />
                          <br className="SCXW59747907 BCX0" />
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
                        Professionals, team members, managers, and leaders who want to strengthen workplace
                        communication across teams, functions, and seniority levels.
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
                      <p>Yes. HNI adapts scenarios and case studies to your industry and specific challenges.</p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "What is the 7Cs communication model?",
                  content: (
                    <>
                      <p>
                        A framework for making messages clear, concise, concrete, correct, coherent, complete, and
                        courteous.
                      </p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is the training practical?",
                  content: (
                    <>
                      <p>Yes. It includes role-play, guided discussion, and workplace applications.</p>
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
                                <p>Stronger communication habits and practical tools they can apply immediately. </p>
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
          intro={"A shorter program that goes deeper into one part of HNI Connect."}
          links={[{ href: "/trainingprograms/conflict-handling-master/", label: "Conflict Resolution Training" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureSellSmartSalesSkills() {
  return (
    <PageFrame
      title="Sell Smart — Sales Skills"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21055 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-827fd1f site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Stop Selling. Start Understanding</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Learn how to uncover what customers really need, build trust through meaningful conversations, and
                    turn insight into better sales outcomes.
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
                        src="/media/2026/08/Luxury-Burgundy-Funnel-Target-Backdrop.png"
                        className="ui-single_image-img attachment-full"
                        alt="Stop Selling. Start Understanding"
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
                        src="/media/2026/08/Sell-Smart-—-Sales-Skills-7.png"
                        className="ui-single_image-img attachment-full"
                        alt="Sell Smart — Sales Skills"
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
                        src="/media/2026/08/Sell-smart-Logo.svg"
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
                  <h2 className="tw:mb-[24px]!">Sell With Insight, Not Just Persistence</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  The most effective sales professionals are not the ones who talk the most; they are the ones who ask
                  the right questions and genuinely understand what a customer needs. Sell Smart moves participants away
                  from script-driven, pressure-based selling and toward a consultative approach that builds trust and
                  closes more deals.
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
                  Built around consultative selling principles and the SPIN questioning framework; Situation, Problem,
                  Implication, Need-payoff; the program gives participants a structured method for uncovering real
                  customer needs. Participants practice full sales conversations through live role-play, handling
                  objections in real time with structured feedback.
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-cc1bbe2 no-padding section-row-has-fill">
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
                                src="/media/2026/08/Sell-Smart-—-Sales-Skills-4.png"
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
                        Consultative, insight-driven selling consistently outperforms pressure-based tactics,
                        particularly in relationship-driven markets where trust is a major factor. Sales teams that
                        differentiate through insight build longer-lasting client relationships and more sustainable
                        revenue.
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
          className="section-row layout-row row top-row bgCover design-75cb071 section-row-has-fill design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 design-67b5f52" />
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
                            Apply the SPIN framework to structure consultative conversations.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Ask questions that uncover real customer situations and needs.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Position solutions based on value to the specific customer.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Handle objections confidently without becoming defensive.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Read buying signals and close conversations naturally.</span>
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
                          height={417}
                          src="/media/2026/08/Wedding-1-1024x417.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Wedding Invitation
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW189131083 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW189131083 BCX0">
                            An interactive sales challenge where participants practice building rapport, uncovering
                            customer needs, presenting value, and closing deals through realistic sales scenarios.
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
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-854aca0 no-padding section-row-has-fill">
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
                                src="/media/2026/08/Sell-Smart-—-Sales-Skills-6-1.png"
                                className="ui-single_image-img attachment-full"
                                alt="Sell Smart — Sales Skills"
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
                        <p>From pitching to consulting shifting from script-driven selling to genuine consultation.</p>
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
                          Uncovering the Real Need: SPIN Questioning using Situation, Problem, Implication, and
                          Need-payoff questions.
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
                          Handling objections with confidence understanding what objections signal and responding
                          calmly.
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
                          Closing and building long-term relationships recognizing buying signals and closing without
                          pressure.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Module 4",
                    content: (
                      <>
                        <p>
                          Closing and building long-term relationships recognizing buying signals and closing without
                          pressure.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of Sell Smart."}
          links={[{ href: "/trainingprograms/digital-marketing/", label: "Digital Marketing Course" }]}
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

export function SignatureTheCoachCraftCoachingSkills() {
  return (
    <PageFrame
      title="The Coach Craft — Coaching Skills"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21037 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-54f3e69 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Ask Better Questions. Build Better People</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    The Coach Craft helps managers develop their teams through powerful questions, meaningful
                    conversations, and coaching that builds confidence and independence.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Start Your Journey">
                        Start Your Journey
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
                        src="/media/2026/08/Leading-AI-Change-Management.png"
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
                        src="/media/2026/08/The-Coach-Craft-—-Coaching-Skills-1.png"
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
                        src="/media/2026/08/TheCoachCraft-Logo-White.svg"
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
                  <h2 className="tw:mb-[24px]!">Develop People Through Better Questions, Not More Answers</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  The instinct of most managers, when a team member faces a challenge, is to jump in with an answer. It
                  feels efficient, but it quietly trains people to stop thinking for themselves. The Coach Craft teaches
                  a different approach: helping people arrive at their own solutions, building capability rather than
                  dependency.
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
                  Built around the GROW model: Goal, Reality, Options, Will. The program gives participants a structured
                  coaching conversation framework used by managers and professional coaches worldwide. Participants
                  practice full coaching conversations in pairs and small groups, strengthening the questioning and
                  listening skills that make coaching work.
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-d8852e0 no-padding section-row-has-fill">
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
                                src="/media/2026/08/The-Coach-Craft-—-Coaching-Skills-4.png"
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
                        Managers who coach effectively build teams that solve more problems independently and develop
                        faster. As organizations expect managers to develop people alongside delivering results,
                        coaching has become a core leadership skill rather than a specialist discipline.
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
          className="section-row layout-row row top-row bgCover design-7c0d629 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 design-f6f27a4" />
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
                            Apply the GROW model to structure coaching conversations.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Ask powerful, open questions that prompt genuine thinking.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Listen deeply without jumping to advice or solutions.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Guide others to generate their own options.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Build accountability and commitment to action.</span>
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
                          height={367}
                          src="/media/2026/08/JQ-1-2-1024x367.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Q-Jury
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW59747907 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW59747907 BCX0">
                            An interactive questioning challenge that develops active listening, critical thinking, and
                            the ability to ask powerful coaching questions.
                          </span>
                        </span>
                        <span className="LineBreakBlob BlobObject DragDrop SCXW59747907 BCX0">
                          <span className="SCXW59747907 BCX0" />
                          <br className="SCXW59747907 BCX0" />
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="block-single_image block-content_element ui-align_center tw:mt-[10px]! tw:mb-[20px]!">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={1024}
                          height={388}
                          src="/media/2026/08/Spy-Agency-1-1-1024x388.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Spy Agency
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW183396466 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW183396466 BCX0">
                            A collaborative challenge that strengthens observation, communication, information
                            gathering, and trust-building skills.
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
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_content_css site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-897a860 no-padding section-row-has-fill">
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
                                src="/media/2026/08/The-Coach-Craft-—-Coaching-Skills-6.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Coach Craft — Coaching Skills"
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
                          From managing to coaching, distinguishing managing, mentoring, and coaching, and when each
                          applies.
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
                          Goal and Reality: Starting the conversation right, defining a clear goal and surfacing an
                          honest current reality.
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
                          Options and Will: Building ownership, generating options without supplying the answer and
                          testing commitment.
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
                          The Coaching Toolkit: Questioning and listening, crafting powerful questions and practicing
                          full conversations.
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
          intro={"A shorter program that goes deeper into one part of The Coach Craft."}
          links={[
            {
              href: "/trainingprograms/motivating-and-influencing-others/",
              label: "Motivating and Influencing Others",
            },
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

export function SignatureTheDealMakersNegotiationSkills() {
  return (
    <PageFrame
      title="The Deal Makers — Negotiation Skills"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21060 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div
          data-full-width="true"
          className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-8d3b1f8 site_stretch_css stretch_row_css section-row-has-fill section-row-no-padding site-inner-container design-f46b441"
        >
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
                      <h1 className="tw:text-white!">The Best Deal Isn’t About Winning</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Learn how to negotiate with confidence, protect your interests, and create agreements that deliver
                    lasting value.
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
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row design-3b19d3a site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill section-row-no-padding site-inner-container design-f46b441"
        >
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
                        src="/media/2026/08/The-Deal-Makers1-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="The Deal Makers1"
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
                        src="/media/2026/08/The-Deal-Makers2.png"
                        className="ui-single_image-img attachment-full"
                        alt="The Deal Makers"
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
                        src="/media/2026/08/the-deal-makers-1-1.svg"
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
                  <h2 className="tw:mb-[24px]!">Negotiate Outcomes That Last, Not Just Deals That Close</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Negotiation is not a battle to be won at the other side’s expense; the strongest negotiators secure
                  better outcomes precisely because they understand that the best deals leave both sides genuinely
                  satisfied. The Deal Makers teaches professionals to negotiate from principle rather than pressure.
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
                  Built around principled negotiation, the Harvard-developed approach focusing on interests rather than
                  positions, and BATNA, the Best Alternative to a Negotiated Agreement, the program gives participants a
                  structured preparation method. Participants practice through live negotiation simulations with
                  structured debriefs.
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_content_no_spaces_css section-row-no-padding site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-6e470cd no-padding section-row-has-fill">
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
                                src="/media/2026/08/The-Deal-Makers-2.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Deal Makers"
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
                        <span className="tw:font-normal! tw:text-black!">
                          Negotiation outcomes directly affect margins, contract terms, and ongoing business
                          relationships. In relationship-driven markets, a negotiation that damages trust can cost far
                          more than any single deal is worth.
                        </span>
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-87fd398 section-row-has-fill section-row-no-padding design-f46b441"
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
                            Apply principled negotiation to focus on interests, not positions.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Identify and strengthen a clear BATNA before negotiating.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Prepare thoroughly, anticipating the other side’s interests.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Manage common tactics and pressure points with composure.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Close agreements that protect the long-term relationship.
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
                      <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]!">
                        <strong>Learning Objectives</strong>
                      </h4>
                      <TextBlock>
                        <p>
                          1. Define the main elements and stages of the negotiation process
                          <br /> 2. Analyze negotiation outcomes and apply the negotiation canvas to create effective
                          strategies
                          <br /> 3. Demonstrate a win-win mindset in negotiation scenarios
                          <br /> 4. Evaluate different negotiation styles to choose appropriate approaches
                          <br /> 5. Identify difficult negotiation traits and design strategies for effective resolution
                          <br /> 6. Apply all negotiation workshop skills in an integrated simulation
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
                          The Negotiator’s Toolkit (Process &amp; Strategy): Negotiation Foundation | Negotiation
                          Strategies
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
                        <p>The Negotiator’s Mindset (Win-Win): The Win-Win Mindset | Negotiation Styles</p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Module 3",
                    content: (
                      <>
                        <p>Tough Talks (Difficult Negotiations): Difficult negotiations</p>
                      </>
                    ),
                    compact: true,
                  },
                ]}
              />
            </Column>
          </ContainerRow>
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
                          height={365}
                          src="/media/2026/08/DARE-Declare-1-1024x365.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Dare vs Declare
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW26461716 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW26461716 BCX0">
                            A negotiation challenge that develops confidence, strategic thinking, and the ability to
                            navigate challenging conversations.
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="block-single_image block-content_element ui-align_center tw:mt-[10px]! tw:mb-[20px]!">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          loading="lazy"
                          decoding="async"
                          width={1024}
                          height={562}
                          src="/media/2026/08/Merchant-Tycoon-1-1024x562.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Merchant Tycoon
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW262190239 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW262190239 BCX0">
                            A business simulation where participants negotiate deals, manage resources, and apply
                            win-win strategies to achieve successful outcomes.
                          </span>
                        </span>
                        <span className="EOP Selected SCXW262190239 BCX0" />
                      </p>
                    </div>
                  </div>
                </div>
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
        <div
          data-full-width="true"
          className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_css design-f46b441"
        >
          <Column>
            <Reveal
              as="div"
              className="site-u-heading design-0b4ca55 design-39713dd"
              data-appear-animation="fadeInDown"
            >
              <div className="site-u-main-heading">
                <h2>Frequently Asked Questions</h2>
              </div>
            </Reveal>
            <Accordion
              className="site-toggles block-content_element boxFaqMain"
              items={[
                {
                  title: "Q: Is the training practical?",
                  content: (
                    <>
                      <p>A: Yes. It is built around live negotiation simulations with structured debriefs.</p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "Q: Can this program be customized?",
                  content: (
                    <>
                      <div className="site-info-list-item-desc">
                        A: Yes. HNI builds simulations around the deals your teams negotiate most often.
                      </div>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Q: What is BATNA?",
                  content: (
                    <>
                      <p>
                        A: Best Alternative to a Negotiated Agreement, your strongest option outside the current
                        negotiation, which anchors your walk-away point.
                      </p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Q: What will participants gain?",
                  content: (
                    <>
                      <p>A: A structured preparation method and tools for securing better outcomes.</p>
                    </>
                  ),
                  compact: true,
                },
              ]}
            />
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row site_stretch_css stretch_row_content_css section-row-no-padding design-f46b441"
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

export function SignatureTheLeaderverseLeadershipSkills() {
  return (
    <PageFrame
      title="The Leaderverse — Leadership Skills"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21031 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-4091575 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Lead With Purpose. Adapt With Confidence.</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeIn"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    The Leaderverse gives professionals a practical framework to adapt their leadership approach to
                    different people, situations, and challenges.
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
                        src="/media/2026/08/The-Leaderverse-—-Leadership-Skills-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="The Leaderverse — Leadership Skills"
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
                        src="/media/2026/08/The-Leaderverse-—-Leadership-Skills-3.png"
                        className="ui-single_image-img attachment-full"
                        alt="The Leaderverse — Leadership Skills"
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
                        src="/media/2026/08/The-Leaderverse-Logo-H.svg"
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
                  <h2 className="tw:mb-[24px]!">From Expert to Leader: A Different Skill Set</h2>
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-38c99db no-padding section-row-has-fill">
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
                                src="/media/2026/08/The-Leaderverse-—-Leadership-Skills-4.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Leaderverse — Leadership Skills"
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
                        Leadership directly shapes engagement, retention, and performance. Teams led by leaders who
                        adapt their approach to the person and the task consistently outperform teams led with a rigid,
                        one-size-fits-all style.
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
          className="section-row layout-row row top-row bgCover design-007cfc8 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-lg-6 design-ae0406a" />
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
                            Apply Situational Leadership to adapt style to person and task.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Diagnose a team member’s competence and confidence accurately.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Delegate effectively with the right level of oversight.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Motivate team members with different drivers and working styles.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Lead with accountability and clear expectations.</span>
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
                          height={222}
                          src="/media/2026/08/The_lost_island_HNI_901e59-1024x222.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    The Lost Island
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW176522577 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW176522577 BCX0">
                            An immersive leadership challenge where participants navigate unfamiliar situations, make
                            strategic decisions, and strengthen teamwork and problem-solving skills.
                          </span>
                        </span>
                        <span className="EOP SCXW176522577 BCX0" />
                      </p>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_content_css site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-dff83cd no-padding section-row-has-fill">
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
                                src="/media/2026/08/The-Leaderverse-—-Leadership-Skills-6.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Leaderverse — Leadership Skills"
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
                          The Leadership Mirror: Your default style, identifying natural leadership tendencies and their
                          blind spots.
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
                          Reading the Room: Diagnosing readiness, assessing competence and confidence for a specific
                          task.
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
                          Delegation and motivation that works, delegating clearly and understanding different
                          motivational drivers.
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
                          Leading with accountability, setting clear expectations and building long-term credibility.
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
          intro={"A shorter program that goes deeper into one part of The Leaderverse."}
          links={[
            { href: "/trainingprograms/motivating-and-influencing-others/", label: "Influencing Skills Training" },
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

export function SignatureTheServiceCodeCustomerServiceSkills() {
  return (
    <PageFrame
      title="The Service Code — Customer Service Skills"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-21049 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-d6b97cc site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Customers Remember How You Make Them Feel</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Learn how to turn everyday customer interactions into experiences that build trust, strengthen
                    relationships, and keep customers coming back.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Start Your Journey">
                        Start Your Journey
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
        <div
          data-full-width="true"
          className="section-row layout-row top-row design-0c7507d site_stretch_css stretch_row_content_css section-row-has-fill site-inner-container design-f46b441"
        >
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
                        src="/media/2026/08/Human-AI-Collaboration.png"
                        className="ui-single_image-img attachment-full"
                        alt="Human-AI Collaboration"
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
                        src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-3.png"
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
                        src="/media/2026/08/The-service-Code-Logo-1.svg"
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
                  <h2 className="tw:mb-[24px]!">Turn Every Customer Interaction Into a Competitive Advantage</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <TextBlock>
                <p>
                  Customers rarely remember the details of a transaction, but they always remember how they were
                  treated. In markets where products and prices are increasingly similar, customer experience has become
                  one of the few genuine differentiators left. The Service Code equips professionals to deliver service
                  that builds loyalty, not just satisfaction.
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
                  Built around ‘moments of truth’, the interactions that shape a customer’s overall perception, and the
                  service recovery paradox, the program shows that a well-handled complaint can build stronger loyalty
                  than a transaction that went smoothly. Participants practice through role-play covering routine
                  interactions, complaints, and difficult customers
                </p>
              </TextBlock>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <StatsBanner />
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:mb-[127px]! tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-d50d2ca no-padding section-row-has-fill">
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4.png"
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
                        Customer experience directly drives retention, referrals, and reputation. Frontline employees
                        are the face of the organization at the exact moments when brand reputation is most at risk:
                        complaints, delays, and unmet expectations.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-49d9ba5 section-row-has-fill section-row-no-padding design-f46b441"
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
                            {" "}
                            Identify the moments of truth that shape customer perception.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Deliver consistently strong service across everyday interactions.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Apply de-escalation techniques with frustrated customers.
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Turn complaints into stronger customer loyalty.</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Communicate with empathy and professionalism under pressure.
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
                          height={369}
                          src="/media/2026/08/Genie-Care-1-1024x369.png"
                          className="ui-single_image-img attachment-large"
                          alt=""
                          sizes="auto, (max-width: 1024px) 100vw, 1024px"
                        />
                      </div>
                    </div>
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading tw:mb-[10px]! tw:text-[24px]! tw:text-center! tw:font-medium!">
                    Genie Care
                  </h2>
                  <div className="site-separator">
                    <hr className="separator-line tw:rounded-[20px]! block-content_element align_center solid tw:bg-[var(--site-primary-color)]! tw:h-[3px]! tw:w-[15%]!" />
                  </div>
                  <div className="block-text_column block-content_element tw:mb-[15px]! design-5e49095">
                    <div className="column-content">
                      <p className="tw:text-center!">
                        <span className="TextRun SCXW165540966 BCX0" lang="EN-US">
                          <span className="NormalTextRun SCXW165540966 BCX0">
                            An interactive customer service experience that develops customer empathy, service
                            excellence, and effective problem-solving through engaging real-life scenarios.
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
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site_stretch_css stretch_row_content_css site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-c896e5d no-padding section-row-has-fill">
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-5.png"
                                className="ui-single_image-img attachment-full"
                                alt="The Service Code — Customer Service Skills"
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
                        <p>Moments of truth mapping the customer journey and its most decisive interactions.</p>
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
                          Everyday Excellence: Consistent service managing expectations and maintaining consistency
                          under pressure.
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
                          Turning complaints into loyalty structuring genuine service recovery and taking real
                          ownership.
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
                          Handling difficult customers with composure de-escalation techniques and knowing when to
                          escalate.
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
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureVoiceUpPresentationSkills() {
  return (
    <PageFrame
      title="Voice Up — Presentation Skills"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-20994 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-4ea7e0e site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Present With Confidence. Lead With Impact</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Build the clarity, presence, and confidence to deliver ideas that move people to action.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-def3ad6 ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Discover Voice Up">
                        Discover Voice Up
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
        <div className="section-row layout-row top-row design-82ae118 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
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
                        src="/media/2026/08/Voice-Up-—-Presentation-Skills-4-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="Voice Up — Presentation Skills 4"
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
                        width={1170}
                        height={1344}
                        src="/media/2026/08/Voice-Up-—-Presentation-Skills-4.png"
                        className="ui-single_image-img attachment-full"
                        alt="Voice Up — Presentation Skills"
                        sizes="(max-width: 1170px) 100vw, 1170px"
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
                        alt=""
                        src="/media/2026/08/Voice-up.svg"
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
                  <h2 className="tw:mb-[24px]!">Speak With Clarity, Confidence, and Measurable Impact</h2>
                </div>
              </Reveal>
              <Divider className="tw:mb-[40px]!" />
              <div className="block-text_column block-content_element tw:mb-[20px]!">
                <div className="column-content">
                  <p>
                    A strong idea, poorly presented, rarely gets the attention it deserves. In every pitch, client
                    meeting, and team update, delivery shapes how quickly a message is understood and acted on. Voice
                    Up, Presentation Skills closes the gap between having good ideas and delivering them with the
                    clarity and confidence they deserve.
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
                    Anchored in a practical Verbal, Vocal, and Visual model, the program gives participants a repeatable
                    structure for building and delivering any presentation. Participants practice live, receive direct
                    feedback on structure and delivery, and leave with a personal framework they can reuse for internal
                    meetings, client pitches, and public speaking.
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-e991d69 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                className="ui-single_image-img"
                                src="/media/2026/08/Voice-Up-—-Presentation-Skills-2-1145x1145.png"
                                width={1145}
                                height={1145}
                                alt="Voice Up — Presentation Skills"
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
                        The professionals who present ideas clearly are the ones who secure buy-in, win resources, and
                        move projects from proposal to approval. Weak delivery holds back strong ideas, while confident
                        presenting builds credibility that extends far beyond a single meeting.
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
          className="section-row layout-row row top-row bgCover design-9e893fc section-row-has-fill section-row-no-padding design-f46b441"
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
                          Structure presentations with a clear opening, body, and close.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">Use voice, pace, and pausing with intention.</div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Apply body language and presence to project confidence.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">
                          Manage nervousness before and during a presentation.
                        </div>
                        <p />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <div className="site-info-list-item-desc">Handle questions and objections with composure.</div>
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
          className="section-row layout-row row top-row bgCover design-9c11c3e section-row-has-fill section-row-no-padding design-f46b441"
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
                            Module 1: The Message: Structuring Presentations That Land
                            <br />
                            Organizing ideas so the key message is impossible to miss.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 2: The Voice: Vocal Delivery and Pacing
                            <br />
                            Using vocal variety, pace, and strategic pauses for impact.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 3: The Visual: Body Language and Presence
                            <br />
                            Building physical presence that reinforces rather than distracts.
                          </div>
                          <p />
                        </div>
                      </li>
                      <li className="site-info-list-item design-0a15f41">
                        <i className="site-info-icon fas fa-check" />
                        <div className="site-info-list-item-desc">
                          <div className="site-info-list-item-desc">
                            Module 4: The Moment: Live Practice and Handling Questions
                            <br />
                            Delivering live presentations and responding to tough questions.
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
                      Who Should Attend?
                    </h4>
                    <TextBlock>
                      <p>
                        <span className="tw:font-normal!">
                          Professionals, managers, and leaders who present to clients, leadership, or large groups and
                          want more clarity, confidence, and influence.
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
                      <p>Yes. HNI tailors exercises to the type of presentations your team delivers most often.</p>
                    </>
                  ),
                  active: true,
                  compact: true,
                },
                {
                  title: "Do participants present during the training?",
                  content: (
                    <>
                      <p>Yes. Live practice with direct, constructive feedback is a core part of the program.</p>
                    </>
                  ),
                  compact: true,
                },
                {
                  title: "Is the training practical?",
                  content: (
                    <>
                      <p>Yes. It is built around live presentation practice, not lecture-based theory.</p>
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
                            <div className="site-info-list-item-desc">
                              <div className="section-row layout-row row top-row site_stretch_css stretch_row_content_css section-row-has-fill design-f46b441">
                                <div className="ai-training-box column col-md-12">
                                  <div className="column-content column-inner">
                                    <div className="site-info-list-item-desc">
                                      A repeatable presentation structure and greater confidence speaking to any
                                      audience.
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="section-row layout-row row top-row design-f46b441">
                                <Column>
                                  <div className="site-u-heading design-39713dd">
                                    <div className="site-u-sub-heading">
                                      <h3></h3>
                                    </div>
                                  </div>
                                </Column>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="section-row layout-row row top-row design-f46b441">
                        <Column>
                          <div className="site-u-heading design-39713dd">
                            <div className="site-u-sub-heading">
                              <h3></h3>
                              <h3></h3>
                            </div>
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
          intro={"Shorter programs that go deeper into specific parts of Voice Up."}
          links={[
            { href: "/trainingprograms/ms-powerpoint/", label: "PowerPoint Training" },
            { href: "/trainingprograms/public-speaking/", label: "Public Speaking Course" },
          ]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
