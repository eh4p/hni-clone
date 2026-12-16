import { Column, ContainerRow, TextBlock, SectionImage, IconCard } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import Link from "next/link";
export function HniServices() {
  return (
    <PageFrame article="post-6585 page type-page hentry" sidebar="category">
      <div className="sections">
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-hero spacing-6ed7bf9 section-row-has-fill section-row-o-equal-height section-row-flex site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-7 spacing-4d46119">
              <TextBlock className="spacing-dac3a74 design-31c9290">
                <p style={{ color: "#ffffff", fontSize: "14px" }}>
                  <Link href="/" style={{ color: "#ffffff" }}>
                    Home
                  </Link>{" "}
                   /  Our Solutions
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                Our Solutions
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                HR and Learning Solutions in Saudi Arabia
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                From training needs analysis and assessment centers to e-learning, coaching and corporate academies, HNI
                helps organizations across the Kingdom build capability.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="/get-in-touch/"
                      title="Request a Proposal"
                    >
                      Request a Proposal <i className="ui-btn3-icon fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </Column>
                <Column className="col-md-3-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-outline-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ borderColor: "#ffffff", color: "#ffffff" }}
                      href="https://wa.me/966551750906"
                      title="Talk on WhatsApp"
                      target="_blank"
                    >
                      Talk on WhatsApp <i className="ui-btn3-icon fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </Column>
              </div>
            </Column>
            <Column className="col-md-5">
              <SectionImage
                className="spacing-b28e1d7 ksa-img-hero"
                src="/media/2026/12/ksa-hni-services-hero.webp"
                alt="HNI consultants working with a Saudi client team on a learning plan."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Ten integrated solutions
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-links spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                What We Do
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Our Solutions
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd type-bcf9f24">
                Each solution can stand alone or be combined into an end-to-end learning and development program.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Training Needs Analysis" icon="fas fa-lightbulb" className="">
                    Identify the skills gaps that matter and build a training plan around real business priorities.
                    <Link
                      className="site-sicon-read xx"
                      href="/service/training-needs-analysis/"
                      title="Training Needs Analysis"
                    >
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="HR Consulting" icon="fas fa-desktop" className="">
                    Organization design, competency frameworks, policies and HR systems that support growth.
                    <Link className="site-sicon-read xx" href="/service/hr-consulting/" title="HR Consulting">
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Assessment Centers" icon="fas fa-lightbulb" className="">
                    Objective, competency-based assessment for hiring, promotion and development decisions.
                    <Link className="site-sicon-read xx" href="/service/assessment-centers/" title="Assessment Centers">
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Coaching" icon="fas fa-comments" className="">
                    Executive and team coaching that turns insight into lasting changes in behaviour.
                    <Link className="site-sicon-read xx" href="/service/coaching/" title="Coaching">
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Team Building" icon="fas fa-users" className="">
                    Purposeful team experiences that strengthen trust, collaboration and morale.
                    <Link className="site-sicon-read xx" href="/service/team-building/" title="Team Building">
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Onboarding Programs" icon="fas fa-users" className="">
                    Structured onboarding that helps new joiners become productive and committed faster.
                    <Link
                      className="site-sicon-read xx"
                      href="/service/onboarding-programs/"
                      title="Onboarding Programs"
                    >
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="E-Learning" icon="fas fa-desktop" className="">
                    Bilingual digital courses and learning platforms that reach every employee.
                    <Link className="site-sicon-read xx" href="/service/e-learning/" title="E-Learning">
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Content Design &amp; Gamification" icon="fas fa-gamepad" className="">
                    Engaging learning content, games and simulations designed around your objectives.
                    <Link
                      className="site-sicon-read xx"
                      href="/service/content-design-and-gamifications/"
                      title="Content Design &amp; Gamification"
                    >
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Corporate L&amp;D Academies" icon="fas fa-building" className="">
                    Design and run a corporate academy that builds capability across your organization.
                    <Link
                      className="site-sicon-read xx"
                      href="/service/ld-academy/"
                      title="Corporate L&amp;D Academies"
                    >
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Youth Camps" icon="fas fa-lightbulb" className="">
                    Leadership, STEM and sustainability camps that build confidence and future skills in young people.
                    <Link className="site-sicon-read xx" href="/service/youth-camps/" title="Youth Camps">
                      Explore<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-links spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Training
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Explore Our Training Programs
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Signature Tracks" icon="fas fa-star" className="">
                    Flagship leadership and development journeys designed by HNI.
                    <Link className="site-sicon-read xx" href="/signatureprograms/" title="Signature Tracks">
                      View Tracks<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="AI Programs" icon="fas fa-lightbulb" className="">
                    Seventeen AI programs at basic, intermediate and advanced levels.
                    <Link className="site-sicon-read xx" href="/trainingprograms/hni-ai-programs/" title="AI Programs">
                      View Programs<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Leadership &amp; Management" icon="fas fa-lightbulb" className="">
                    Courses that develop managers and leaders at every level.
                    <Link
                      className="site-sicon-read xx"
                      href="/trainingprograms/leadership-management/"
                      title="Leadership &amp; Management"
                    >
                      View Courses<span> »</span>
                    </Link>
                  </IconCard>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-steps spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                How We Work
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                From Need to Measurable Impact
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-3 spacing-aec7d2f">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-58566a0">
                    01
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-b3fe09b">
                    Diagnose
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-cfd08fd">
                    We start with your goals and analyse the skills and performance gaps that matter.
                  </p>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-58566a0">
                    02
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-b3fe09b">
                    Design
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-cfd08fd">
                    We design a solution around your culture, sector and people.
                  </p>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-58566a0">
                    03
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-b3fe09b">
                    Deliver
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-cfd08fd">
                    In-house across the Kingdom or online, in Arabic or English.
                  </p>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-58566a0">
                    04
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-b3fe09b">
                    Measure
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-cfd08fd">
                    We track application and results, and recommend next steps.
                  </p>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-cta spacing-3cb9dd0 section-row-has-fill section-row-o-equal-height section-row-flex site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-8">
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-09a33c7 design-43bb8bd align-left type-479a186">
                Let’s Design Your Solution
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                Tell us about your organization and our Riyadh team will recommend the right mix.
              </p>
            </Column>
            <Column className="col-md-4">
              <div className="ui-btn3-container ui-btn3-right ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/get-in-touch/"
                  title="Request a Proposal"
                >
                  Request a Proposal <i className="ui-btn3-icon fas fa-arrow-right"></i>
                </Link>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
      </div>
    </PageFrame>
  );
}
