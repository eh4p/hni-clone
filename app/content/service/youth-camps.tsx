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
import { Accordion } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function ServiceYouthCamps() {
  return (
    <PageFrame
      title="Youth Camps"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="category"
      article="post-20728 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-d0b9f42 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12">
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-6">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-3ab3ada design-04ef07f"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Youth Camps for Communication Skills</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Elevate your skills and have a blast: Interactive workshops for young learners.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInDown"
                      data-appear-animation-delay="1000"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Design Your Youth Camp">
                        Design Your Youth Camp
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
                            width={1080}
                            height={1350}
                            src="/media/2026/07/students_3_1080x1350.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            sizes="(max-width: 1080px) 100vw, 1080px"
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
                          src="/media/2026/07/sticky_notes_1080x1350-1.jpg"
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
                <h2>Camps That Feel Fun, Useful, and Different</h2>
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
                        Since 2019, HNI has been designing and delivering summer and winter camps for youth and
                        employees’ children. Each camp combines short learning sessions, hands-on activities, and
                        gamified experiences to help participants learn without feeling like they are sitting in a
                        traditional classroom.
                      </span>
                    </p>
                    <p>
                      <span className="tw:font-normal!">
                        The goal is to give young people a space to explore, think, create, and grow.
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
          className="section-row layout-row row top-row bgCover design-7e20b8c section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <div className="bgBlurRed column col-lg-6 design-4c51960">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">A Camp Experience With a Purpose</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-8cdca56">
                    <div className="column-content">
                      <p>
                        A good youth camp should be exciting, but it should also leave participants with something
                        valuable. HNI builds camp journeys around skills, themes, and real-world topics that help young
                        people better understand themselves and the world around them.
                      </p>
                      <p>
                        Some camps focus on communication skills and confidence. Others introduce participants to
                        entrepreneurship, sustainability, STEM, green design, or even how to think through a start-up
                        business idea. The format changes based on the age group, the theme, and the outcome the
                        organization wants to create.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Column className="col-lg-6 design-5708503" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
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
                      <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]!">
                        <strong>Our Youth Camp Tracks</strong>
                      </h4>
                      <div className="block-text_column block-content_element design-a038920">
                        <div className="column-content">
                          <p>Designed for Different Ages and Goals</p>
                          <p>
                            HNI offers camp experiences for juniors and senior teens, with content adapted to their age,
                            interests, and level of maturity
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
                    Juniors Camps
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      For participants aged 12 to 16, the camp experience is built around discovery, confidence,
                      creativity, and simple practical skills.
                    </p>
                    <p>Activities are designed to be light, interactive, and easy to follow.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Age-friendly activities
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Confidence-building exercises
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Fun learning challenges
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Senior Teens Camps
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      <span className="tw:font-normal! tw:text-[14px]! tw:text-black!">
                        For participants aged 17 to 21, the camp becomes more future-focused and practical.
                      </span>
                    </p>
                    <p>
                      <span className="tw:font-normal! tw:text-[14px]! tw:text-black!">
                        Participants explore ideas linked to university life, career readiness, entrepreneurship, and
                        personal growth.
                      </span>
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Career and future readiness
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Leadership and communication skills
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Practical project-based learning
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Custom Themed Camps
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      Each camp can be designed around a specific theme, learning outcome, or organizational message.
                    </p>
                    <p>The theme shapes the activities, visuals, challenges, games, and final experience.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Custom camp theme
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Tailored learning journey
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Interactive camp design
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Employees’ Children Camps
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      HNI designs camps for organisations that want to offer a meaningful experience for employees’
                      children.
                    </p>
                    <p>
                      These camps help companies create a positive family-focused initiative while giving young
                      participants a useful and enjoyable learning journey.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Branded company experience
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Safe and engaging environment
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Meaningful employee benefit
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
                        width={1080}
                        height={1350}
                        src="/media/2026/07/empty_office_1080x1350.jpg"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1080px) 100vw, 1080px"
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
                        width={1080}
                        height={1350}
                        src="/media/2026/07/students_2_1080x1350.jpg"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="auto, (max-width: 1080px) 100vw, 1080px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Column className="offset-lg-0 col-lg-6 offset-md-1 design-7cbfcdf">
              <SectionTitle>
                <h2>Camp Themes Delivered</h2>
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
                      Ideas That Open New Possibilities
                      <br /> HNI has delivered camp themes for 500+ youth, helping participants explore important future
                      skills and real-world topics through creative and interactive formats
                    </p>
                  </TextBlock>
                </Column>
              </Reveal>
              <ul className="site-info-list">
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">Sustainability</span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">Entrepreneurship</span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">
                        STEM Skills
                        <br />
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">
                        Green Design
                        <br />
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">
                        Smart Future City
                        <br />
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">
                        Explorer Initiation
                        <br />
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">
                        Engineering, biology, circuits, and coding
                        <br />
                      </span>
                    </span>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-check" />
                  <div className="site-info-list-item-desc">
                    <span className="tw:text-black!">
                      <span className="tw:font-normal!">
                        Personal and professional foundations
                        <br />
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
          className="section-row layout-row row top-row bgCover design-77a3d1f section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-md-6" />
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Helping Youth Think, Build, and Present</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-ab594b1">
                    <div className="column-content">
                      <p>
                        <span className="tw:font-normal! tw:text-white!">
                          Many young people have ideas, but they do not always know how to shape them. HNI camps help
                          participants move from a simple idea to something they can explain, build, test, or present.
                        </span>
                      </p>
                      <p>
                        <span className="tw:font-normal! tw:text-white!">
                          For example, in a start up business themed camp, participants can explore how ideas become
                          projects, how teams divide roles, how a product or service is presented, and how communication
                          skills can make the idea stronger. The experience stays simple and age-appropriate, but it
                          gives them a real taste of how future skills work in practice.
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
                      <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]!">
                        <strong>Youth Camp Marketing Campaign</strong>
                      </h4>
                      <div className="block-text_column block-content_element design-a038920">
                        <div className="column-content">
                          <p>Building Excitement Before the Camp Starts</p>
                          <p>
                            A strong camp experience begins before the first day. HNI can design a marketing campaign
                            that builds excitement, creates visibility, and gives the camp its own identity.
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
                    Camp Naming and Branding
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>Each camp can have its own name, theme, logo, and visual direction.</p>
                    <p>This gives the experience a clear identity and makes it feel more memorable for participants.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Camp naming
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Logo direction
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Visual identity
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Social Media Content
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      <span className="tw:font-normal! tw:text-[14px]! tw:text-black!">
                        HNI can create social media content to announce the camp, build anticipation, and share moments
                        during the experience.
                      </span>
                    </p>
                    <p>This can include teaser posts, daily highlights, stories, and recap content.</p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Teaser content
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Daily highlights
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Camp recap ideas
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row tw:mb-[20px]! tw:pt-[40px]! tw:pr-[20px]! tw:pb-[20px]! tw:pl-[20px]! tw:bg-[#ffffff]! tw:rounded-[25px]! section-row-has-fill">
                <Column>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-secondary-color)]! tw:font-medium!">
                    Supporting Materials
                  </h4>
                  <Divider />
                  <TextBlock>
                    <p>
                      The camp can be supported with simple branded materials that make the experience feel complete.
                    </p>
                    <p>
                      These may include digital flyers, welcome kits, banners, certificates, and other camp visuals.
                    </p>
                    <p>
                      <strong>Key Features:</strong>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Digital flyers
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Welcome kits
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <br /> Banners and certificates
                      </li>
                    </ul>
                  </TextBlock>
                </Column>
              </div>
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
                    Create a Camp They Will Remember
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-f148075 design-3ab3ada tw:mb-[20px]! tw:pb-0!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading tw:[color:var(--site-light-color)]!">
                      HNI helps organisations design camps that are engaging, safe, branded, and built around skills
                      young people can use in the future.
                    </div>
                  </Reveal>
                  <div className="ui-btn3-container but-left ui-btn3-center tw:mb-0! ui-do_btn">
                    <Reveal
                      as="a"
                      data-appear-animation="fadeInUp"
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-borders btn-md btn-light tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Let’s Design Your Youth Camp">
                        Let’s Design Your Youth Camp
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
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-2a4b33f">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-a3774c9 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                className="ui-single_image-img"
                                src="/media/2026/07/students_4_1080x1350-1080x1080.jpg"
                                width={1080}
                                height={1080}
                                alt="students_4_1080x1350"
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
                <h2>Why Choose HNI Youth Camps?</h2>
              </SectionTitle>
              <Divider />
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column>
                  <div className="block-text_column block-content_element tw:mb-[20px]! design-f234b75">
                    <div className="column-content">
                      <p>Built With Learning, Energy, and Care</p>
                      <p>
                        HNI brings together learning design, gamification, youth engagement, and creative delivery to
                        build camps that feel fresh, organised, and meaningful.
                      </p>
                    </div>
                  </div>
                  <ul className="site-info-list">
                    <li className="site-info-list-item">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-black!">
                          <b>
                            Experience Since 2019
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            HNI has been designing and delivering youth camps and employees’ children camps since 2019
                            <br />
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-black!">
                          <b>Built for Different Age Groups</b>
                          <b>
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Camps can be designed for juniors aged 12 to 16 and senior teens aged 17 to 21.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-black!">
                          <b>
                            Gamified Learning Format
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Bite-sized sessions, games, challenges, and activities keep participants involved and
                            active.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-black!">
                          <b>
                            Future-Focused Themes
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            Camp themes can cover sustainability, STEM, entrepreneurship, communication skills, green
                            design, and personal development.
                          </span>
                        </span>
                      </div>
                    </li>
                    <li className="site-info-list-item">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <span className="tw:text-black!">
                          <b>
                            End-to-End Camp Support
                            <br />
                          </b>
                          <span className="tw:font-normal!">
                            HNI can support the camp concept, content, activities, branding, marketing materials, and
                            delivery.
                          </span>
                        </span>
                      </div>
                    </li>
                  </ul>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-d2c45f1 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Camps Delivered for Leading Organisations</h2>
                  </SectionTitle>
                  <Divider light className="tw:mb-[30px]!" />
                  <div className="block-text_column block-content_element design-a038920">
                    <div className="column-content">
                      <p>
                        HNI has designed and delivered youth camp experiences for organisations that wanted to offer
                        something valuable, engaging, and future-focused.
                      </p>
                    </div>
                  </div>
                  <ul className="site-info-list design-7942833">
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <strong>
                          SABIC
                          <br />
                        </strong>
                        <br />
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <strong>TAQA</strong>
                      </div>
                    </li>
                    <li className="site-info-list-item design-0a15f41">
                      <i className="site-info-icon fas fa-check" />
                      <div className="site-info-list-item-desc">
                        <strong>JPP</strong>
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-b200811 no-padding section-row-has-fill">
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
                                src="/media/2026/10/youth-camps-kids-11-faq-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Smiling camp coordinator holding a tablet at a children's camp"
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
                    title: "What age groups can join HNI summer camps?",
                    content: (
                      <>
                        <p>
                          HNI designs camps for juniors aged 12 to 16 and senior teens aged 17 to 21. The content,
                          activities, and level of complexity are adapted to each age group.
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Can HNI customise the camp theme?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can customise the theme, activities, branding, learning content, and final camp
                          experience based on the organisation’s goals and the age group of participants.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "What skills can youth learn during the camps?",
                    content: (
                      <>
                        <p>
                          Participants can develop communication skills, teamwork, creativity, problem-solving,
                          presentation skills, future readiness, entrepreneurship basics, and practical project
                          thinking.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Can the camp include a start up business theme?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can design a startup business-themed camp where participants explore ideas, teamwork,
                          simple business thinking, pitching, and presentation skills.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Does HNI support camp marketing materials?",
                    content: (
                      <>
                        <p>
                          Yes. HNI can support camp naming, branding, social media content, teaser posts, daily
                          highlights, digital flyers, welcome kits, banners, and certificates.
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
