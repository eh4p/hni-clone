import {
  Column,
  ContainerRow,
  SectionTitle,
  Divider,
  StatsBanner,
  CircleBackdrop,
  ClientQuote,
} from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import { PageFrame } from "@/app/components/PageFrame";

export function ServiceTeamBuilding() {
  return (
    <PageFrame
      title="Team Building"
      breadcrumbs={
        <li>
          <Link href="/service/">
            <span>Services</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="service"
      active="/service/team-building/"
      article="post-6924 service type-service format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-cf6a1b9 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12">
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-lg-6">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-3ab3ada design-784c0ea"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Team Building</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Strengthen team connections, build trust, enhance collaboration, and drive sustainable performance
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
                        <span className="btn-text" data-text="Build A Stronger Team Today">
                          Build A Stronger Team Today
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
                            src="/media/2026/10/team-building-03-collage-small.webp"
                            className="ui-single_image-img attachment-full"
                            alt="Emirati team members solving a floor puzzle together during a team-building activity"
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
                          height={1755}
                          src="/media/2026/10/team-building-04-collage-large.webp"
                          className="ui-single_image-img attachment-full"
                          alt="Colleagues stacking hands together in a team huddle"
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
                <h2>Team Building &amp; Retreats</h2>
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
                        <span className="tw:text-black!">
                          HNI has the experience and resources to create an unforgettable high-impact event for you,
                          whether it’s a team-building day out, a strategy retreat for senior executives or a
                          company-wide annual gathering. Our innovation team constantly designs team-building activities
                          that are unique, exciting and dynamic to encourage participants to connect and improve areas
                          of collaboration and communication.
                        </span>
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-f5bf943 no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                width={800}
                                height={800}
                                src="/media/2026/10/team-building-06-personality-circle.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Emirati colleagues comparing personality profile cards in a workshop"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Skills-based</h2>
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
                        Skills-based team building is a type of corporate training that focuses on the development of
                        skills and abilities and how those skills can be used to achieve common goals within a team.
                        It’s designed to help teams understand their strengths and weaknesses, as well as how they can
                        work together to reach their targets. This type of training is becoming more popular as
                        businesses recognize the need for teams to collaborate effectively in order to stay competitive.
                      </p>
                      <p>
                        By utilizing skills-based teambuilding training, teams can learn how to better communicate and
                        work together in order to achieve their goals.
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
          className="section-row layout-row row top-row bgCover design-65eb316 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-md-6" />
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">Personality-Based</h2>
                  </SectionTitle>
                  <Divider light />
                  <div className="block-text_column block-content_element tw:mb-0! design-ab594b1">
                    <div className="column-content">
                      <p>
                        Personality-based team building is an effective corporate training program designed to help
                        teams collaborate better, improve communication, and develop their personalities. It helps teams
                        understand each other’s personality traits and find ways to work together more effectively. When
                        friction between personalities has already turned into conflict, our{" "}
                        <Link href="/trainingprograms/team-conflict-management/">
                          team conflict management training
                        </Link>{" "}
                        is a useful companion to these sessions.
                      </p>
                      <p>
                        This type of training focuses on understanding the different personalities of team members,
                        building trust, and developing a shared vision for success.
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
                <h2>Team Bonding</h2>
              </SectionTitle>
              <Divider />
              <div className="block-text_column block-content_element tw:mb-0! design-b6c591b">
                <div className="column-content">
                  <p>Team bonding training is an important part of creating a positive corporate culture and values.</p>
                  <p>
                    It helps to build relationships between employees, create a sense of unity and inclusion, and foster
                    team spirit. Team bonding activities can range from team sports to group problem-solving activities,
                    or even just having lunch together. The goal is to create an atmosphere where everyone feels
                    comfortable and included, regardless of their background or job title.
                  </p>
                </div>
              </div>
            </Column>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="300"
              >
                <Column />
              </Reveal>
              <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-4b0e406 no-padding section-row-has-fill">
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
                            src="/media/2025/06/Team-Building.png"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            sizes="auto, (max-width: 1254px) 100vw, 1254px"
                          />
                        </div>
                      </div>
                    </div>
                    <CircleBackdrop />
                  </div>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote />
      </div>
    </PageFrame>
  );
}
