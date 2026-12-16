import { Column, ContainerRow, TextBlock, SectionImage, LogoRow, IconCard } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import { ContactForm } from "@/app/components/Interactions";
import { ArticleCards } from "@/app/components/Catalog";
import Image from "next/image";
import Link from "next/link";
import Carousel from "@/app/components/Carousel";
import Reveal from "@/app/components/Reveal";
export function Home() {
  return (
    <PageFrame article="post-24198 page type-page hentry" sidebar="category">
      <div className="sections">
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-hero ksa-home-hero spacing-7cf8a30 section-row-has-fill section-row-o-equal-height section-row-flex site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-7 spacing-4d46119">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                HNI Saudi Arabia
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-8009551 design-43bb8bd align-left type-549af87">
                Corporate Training Built for Saudi Organizations
              </h1>
              <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/get-in-touch/"
                  title="Get in Touch"
                >
                  Get in Touch <i className="ui-btn3-icon fas fa-arrow-right"></i>
                </Link>
              </div>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                People at the heart. Impact at the core.
              </p>
            </Column>
            <Column className="col-md-5">
              <SectionImage
                className="spacing-b28e1d7 ksa-img-hero"
                src="/media/2026/09/17867.jpg"
                alt=""
                width={2000}
                height={1333}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Human connection. Lasting impact.
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-intro spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-7">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    HNI Learning
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-71e982a">
                    Learning &amp; Development Partner in Saudi Arabia
                  </h2>
                </Column>
                <Column className="col-md-5">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e8a10ea design-43bb8bd align-left type-cfd08fd">
                    From our office in Riyadh's Al Narjis district, HNI works with private companies, semi-government
                    entities and public-sector teams across Saudi Arabia to build skills that show up in day-to-day
                    work. We shape every program around your people and your targets, deliver it in Arabic or English,
                    and align it with the workforce capability goals of Saudi Vision 2030.
                  </p>
                </Column>
              </div>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-3">
                  <div className="stats-block stats-top ksa-stat design-783c911 spacing-647da56">
                    <div className="stats-desc">
                      <div className="counter_prefix mycust" style={{ color: "#91195A" }}>
                        +
                      </div>
                      <Reveal
                        className="stats-number"
                        style={{ color: "#91195A" }}
                        data-speed="3"
                        data-counter-value="16"
                        data-separator=","
                        as="div"
                      >
                        0
                      </Reveal>
                      <div className="stats-text" style={{ color: "#231F20" }}>
                        Years of experience
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-3">
                  <div className="stats-block stats-top ksa-stat design-783c911 spacing-647da56">
                    <div className="stats-desc">
                      <div className="counter_prefix mycust" style={{ color: "#91195A" }}>
                        +
                      </div>
                      <Reveal
                        className="stats-number"
                        style={{ color: "#91195A" }}
                        data-speed="3"
                        data-counter-value="500"
                        data-separator=","
                        as="div"
                      >
                        0
                      </Reveal>
                      <div className="stats-text" style={{ color: "#231F20" }}>
                        Companies served
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-3">
                  <div className="stats-block stats-top ksa-stat design-783c911 spacing-647da56">
                    <div className="stats-desc">
                      <div className="counter_prefix mycust" style={{ color: "#91195A" }}>
                        +
                      </div>
                      <Reveal
                        className="stats-number"
                        style={{ color: "#91195A" }}
                        data-speed="3"
                        data-counter-value="100"
                        data-separator=","
                        as="div"
                      >
                        0
                      </Reveal>
                      <div className="counter_suffix mycust" style={{ color: "#91195A" }}>
                        K
                      </div>
                      <div className="stats-text" style={{ color: "#231F20" }}>
                        Participants trained
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-3">
                  <div className="stats-block stats-top ksa-stat design-783c911 spacing-647da56">
                    <div className="stats-desc">
                      <div className="counter_prefix mycust" style={{ color: "#91195A" }}>
                        +
                      </div>
                      <Reveal
                        className="stats-number"
                        style={{ color: "#91195A" }}
                        data-speed="3"
                        data-counter-value="10"
                        data-separator=","
                        as="div"
                      >
                        0
                      </Reveal>
                      <div className="stats-text" style={{ color: "#231F20" }}>
                        Countries served
                      </div>
                    </div>
                  </div>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-awards spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-8">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Recognized for Excellence
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-71e982a">
                    Trusted by 2000+ L&amp;D Professionals
                  </h2>
                </Column>
                <Column className="col-md-4">
                  <div className="ui-btn3-container ui-btn3-right ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-outline-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ borderColor: "#91195A", color: "#91195A" }}
                      href="/get-in-touch/"
                      title="Request a Proposal"
                    >
                      Request a Proposal <i className="ui-btn3-icon fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </Column>
              </div>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 ksa-awards-car design-f0b5470 nav-pos-outside rounded-nav"
                options={{
                  margin: 24,
                  autoplay: true,
                  autoplayTimeout: 5000,
                  items: 1,
                  xl: 1,
                  lg: 1,
                  md: 1,
                  sm: 1,
                  xs: 1,
                  nav: true,
                  dots: true,
                  loop: true,
                }}
              >
                <div className="site-sicon-box spacing-9bf8435 ksa-award-slide design-cd0b6e6 style_1 left-icon">
                  <div className="site-sicon-left">
                    <div
                      className="site-just-icon-wrapper site-sicon-img site-icon-9f5d1cfb45d27d96b50bf473aebba227"
                      style={{ fontSize: "300px" }}
                    >
                      <Image
                        className="img-icon"
                        alt=""
                        src="/media/2026/10/Picture4.png"
                        width="820"
                        height="1024"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className="site-sicon-body">
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title">CEO of the Year</h3>
                      <p style={{ color: "#91195A" }}>World CSR Day</p>
                    </div>
                    <div className="site-sicon-description">
                      Recognition of leadership and social responsibility at HNI.
                    </div>
                  </div>
                </div>
                <div className="site-sicon-box spacing-9bf8435 ksa-award-slide design-cd0b6e6 style_1 left-icon">
                  <div className="site-sicon-left">
                    <div
                      className="site-just-icon-wrapper site-sicon-img site-icon-9f5d1cfb45d27d96b50bf473aebba227"
                      style={{ fontSize: "300px" }}
                    >
                      <Image
                        className="img-icon"
                        alt=""
                        src="/media/2026/10/Picture5.png"
                        width="820"
                        height="1024"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className="site-sicon-body">
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title">Visionary of the Year 2025</h3>
                      <p style={{ color: "#91195A" }}>E-Business Awards</p>
                    </div>
                    <div className="site-sicon-description">
                      Honoring a forward-looking vision for learning and business growth.
                    </div>
                  </div>
                </div>
                <div className="site-sicon-box spacing-9bf8435 ksa-award-slide design-cd0b6e6 style_1 left-icon">
                  <div className="site-sicon-left">
                    <div
                      className="site-just-icon-wrapper site-sicon-img site-icon-9f5d1cfb45d27d96b50bf473aebba227"
                      style={{ fontSize: "300px" }}
                    >
                      <Image
                        className="img-icon"
                        alt=""
                        src="/media/2026/10/Picture3.png"
                        width="820"
                        height="1024"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className="site-sicon-body">
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title">Women in Tech Award</h3>
                      <p style={{ color: "#91195A" }}>ICT Awards</p>
                    </div>
                    <div className="site-sicon-description">
                      Celebrating women’s leadership in technology and innovation.
                    </div>
                  </div>
                </div>
                <div className="site-sicon-box spacing-9bf8435 ksa-award-slide design-cd0b6e6 style_1 left-icon">
                  <div className="site-sicon-left">
                    <div
                      className="site-just-icon-wrapper site-sicon-img site-icon-9f5d1cfb45d27d96b50bf473aebba227"
                      style={{ fontSize: "300px" }}
                    >
                      <Image
                        className="img-icon"
                        alt=""
                        src="/media/2026/10/Picture1.png"
                        width="820"
                        height="1024"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className="site-sicon-body">
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title">Silver: Best Use of Technology to Drive Learning</h3>
                      <p style={{ color: "#91195A" }}>Employee Happiness Summit &amp; Awards</p>
                    </div>
                    <div className="site-sicon-description">
                      Recognizing how HNI uses technology to make learning more engaging.
                    </div>
                  </div>
                </div>
                <div className="site-sicon-box spacing-9bf8435 ksa-award-slide design-cd0b6e6 style_1 left-icon">
                  <div className="site-sicon-left">
                    <div
                      className="site-just-icon-wrapper site-sicon-img site-icon-9f5d1cfb45d27d96b50bf473aebba227"
                      style={{ fontSize: "300px" }}
                    >
                      <Image
                        className="img-icon"
                        alt=""
                        src="/media/2026/10/Picture2.png"
                        width="820"
                        height="1024"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className="site-sicon-body">
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title">Silver: Best Flexible Work Program</h3>
                      <p style={{ color: "#91195A" }}>Employee Happiness Summit &amp; Awards</p>
                    </div>
                    <div className="site-sicon-description">Recognizing a flexible, people-first way of working.</div>
                  </div>
                </div>
                <div className="site-sicon-box spacing-9bf8435 ksa-award-slide design-cd0b6e6 style_1 left-icon">
                  <div className="site-sicon-left">
                    <div
                      className="site-just-icon-wrapper site-sicon-img site-icon-9f5d1cfb45d27d96b50bf473aebba227"
                      style={{ fontSize: "300px" }}
                    >
                      <Image
                        className="img-icon"
                        alt=""
                        src="/media/2026/10/Picture6.png"
                        width="820"
                        height="1024"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className="site-sicon-body">
                    <div className="site-sicon-header">
                      <h3 className="site-sicon-title">Human Development Leader of the Year</h3>
                      <p style={{ color: "#91195A" }}>Entrepreneur Middle East</p>
                    </div>
                    <div className="site-sicon-description">
                      Recognition for leadership in human capital development.
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-darkbg ksa-services spacing-c19702b section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-b40e2b9">
                HNI Services
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-510d13c design-43bb8bd type-649c3f7">
                Corporate Training Services Across Saudi Arabia
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-9cbdb15 design-43bb8bd type-03d183b">
                Whether you need a one-day workshop in Riyadh or a year-long capability program across several regions,
                our team runs the full cycle for you: needs analysis, content design, delivery, assessment and follow-up
                coaching, all shaped around your sector and your people.
              </p>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-4 ccols-lg-3 ccols-md-2 ccols-sm-1 ccols-1 ksa-services-car design-f0b5470 nav-pos-outside rounded-nav"
                options={{
                  margin: 24,
                  autoplay: true,
                  autoplayTimeout: 4500,
                  items: 4,
                  xl: 4,
                  lg: 3,
                  md: 2,
                  sm: 1,
                  xs: 1,
                  nav: true,
                  dots: true,
                  loop: true,
                }}
              >
                <IconCard title="Team Building" icon="fas fa-users" className="spacing-49a8cd6 ksa-card">
                  Indoor and outdoor experiences that build trust, communication and shared goals across departments,
                  planned around the way Saudi teams work together.
                  <Link className="site-sicon-read xx" href="/service/team-building/" title="Team Building">
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard title="E-Learning" icon="fas fa-desktop" className="spacing-49a8cd6 ksa-card">
                  Bilingual digital courses and blended journeys that let employees learn at their own pace from any
                  branch or region, with progress you can track.
                  <Link className="site-sicon-read xx" href="/service/e-learning/" title="E-Learning">
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard title="Assessment Center" icon="fas fa-chart-line" className="spacing-49a8cd6 ksa-card">
                  Simulations, structured exercises and psychometric tools that show who is ready to lead, where the
                  skill gaps are and what to develop next.
                  <Link className="site-sicon-read xx" href="/service/assessment-centers/" title="Assessment Center">
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard
                  title="Marketing Services for L&amp;D Projects"
                  icon="fas fa-bullhorn"
                  className="spacing-49a8cd6 ksa-card"
                >
                  Launch campaigns, internal communication and learning content that get employees interested in your
                  programs and keep attendance high.
                  <Link
                    className="site-sicon-read xx"
                    href="/service/ld-academy/"
                    title="Marketing Services for L&amp;D Projects"
                  >
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard title="Coaching" icon="fas fa-comments" className="spacing-49a8cd6 ksa-card">
                  One-to-one and group coaching for managers and senior leaders, focused on real workplace challenges
                  and progress you can see between sessions.
                  <Link className="site-sicon-read xx" href="/service/coaching/" title="Coaching">
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard
                  title="Content Design &amp; Gamification"
                  icon="fas fa-gamepad"
                  className="spacing-49a8cd6 ksa-card"
                >
                  Learning materials, simulations and game-based activities that turn complex topics into something
                  people understand, practice and remember.
                  <Link
                    className="site-sicon-read xx"
                    href="/service/content-design-and-gamifications/"
                    title="Content Design &amp; Gamification"
                  >
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard title="Onboarding" icon="fas fa-users" className="spacing-49a8cd6 ksa-card">
                  Structured onboarding journeys that help new hires settle in, understand your culture and become
                  productive in their first months.
                  <Link className="site-sicon-read xx" href="/service/onboarding-programs/" title="Onboarding">
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard title="Youth Camps" icon="fas fa-lightbulb" className="spacing-49a8cd6 ksa-card">
                  Interactive camps that build confidence, teamwork and future-ready skills for young learners during
                  school breaks.
                  <Link className="site-sicon-read xx" href="/service/youth-camps/" title="Youth Camps">
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
                <IconCard title="Training Needs Analysis" icon="fas fa-lightbulb" className="spacing-49a8cd6 ksa-card">
                  A clear review of skill gaps across roles and departments, so every riyal of your training budget goes
                  where it makes the biggest difference.
                  <Link
                    className="site-sicon-read xx"
                    href="/service/training-needs-analysis/"
                    title="Training Needs Analysis"
                  >
                    Learn More<span> »</span>
                  </Link>
                </IconCard>
              </Carousel>
              <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/service/"
                  title="All Services"
                >
                  All Services <i className="ui-btn3-icon fas fa-arrow-right"></i>
                </Link>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-tracks spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-5 spacing-5f360cd">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                HNI Signature Tracks
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-aadfb04">
                Most Popular Signature Tracks
              </h2>
              <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/signatureprograms/"
                  title="All Tracks"
                >
                  All Tracks <i className="ui-btn3-icon fas fa-arrow-right"></i>
                </Link>
              </div>
            </Column>
            <Column className="col-md-7">
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-6 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left type-e684d45">
                    01
                  </p>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-b3fe09b">
                    <Link href="/signatureprograms/hni-connect-communication-skills/" title="HNI Connect">
                      HNI Connect
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-6 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left type-e684d45">
                    02
                  </p>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-b3fe09b">
                    <Link href="/signatureprograms/masterclass-train-the-trainer/" title="HNI TOT Masterclass">
                      HNI TOT Masterclass
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-6 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left type-e684d45">
                    03
                  </p>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-b3fe09b">
                    <Link
                      href="/signatureprograms/finance-simplified-finance-for-non-financials/"
                      title="Finance Simplified"
                    >
                      Finance Simplified
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-6 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left type-e684d45">
                    04
                  </p>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-b3fe09b">
                    <Link href="/signatureprograms/sell-smart-sales-skills/" title="Sell Smart">
                      Sell Smart
                    </Link>
                  </h3>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-darkbg ksa-testimonials spacing-b4720b7 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-4c8d2d5">
                HNI Testimonials
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-9cbdb15 design-43bb8bd align-left type-47fa3c8">
                Success Stories
              </h2>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-3 ccols-lg-2 ccols-md-2 ccols-sm-1 ccols-1 ksa-testi-car design-1f294d5 nav-pos-outside rounded-nav"
                options={{
                  margin: 30,
                  autoplay: true,
                  autoplayTimeout: 6000,
                  items: 3,
                  xl: 3,
                  lg: 2,
                  md: 2,
                  sm: 1,
                  xs: 1,
                  nav: true,
                  dots: true,
                  loop: true,
                }}
              >
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>
                    HNI’s collaborative and authentic leadership makes them a true partner, delivering on their
                    promises.
                  </p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Hani Al-Ahdal</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>Organizational Transformation Expert</span>
                  </p>
                </TextBlock>
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>
                    HNI’s team is thorough, engaged, patient &amp; adaptive in identifying the right training solutions.
                  </p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Damodar V Bhatkalkar</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>HR Director</span>
                  </p>
                </TextBlock>
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>
                    Highly Recommended. Outstanding L&amp;D experience, amazing use of simulations &amp; digital
                    gadgets/games.
                  </p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Ayman A. Al Ghamdi</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>VP HR</span>
                  </p>
                </TextBlock>
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>
                    Admirable high level of integrity and professionalism. Very flexible with innovative approach to
                    learning.
                  </p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Ahmed Basfar</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>L&amp;D Manager</span>
                  </p>
                </TextBlock>
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>
                    Highly engaging and enjoyable business experience with significant contributions &amp; amazing
                    service.
                  </p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Mostafa Emam</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>Group Business Strategy Director</span>
                  </p>
                </TextBlock>
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>
                    HNI delivers the best learning solutions to facilitate employee development. A true learning
                    partner.
                  </p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Suja Harish</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>HR Talent</span>
                  </p>
                </TextBlock>
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>Trusted partner for learning journey, maximizing value with practical, engaging events.</p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Abdelhamid Bencheikh</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>Talent Management Manager</span>
                  </p>
                </TextBlock>
                <TextBlock className="spacing-607a841 ksa-quote design-31c9290">
                  <p>
                    <span style={{ color: "#91195A", fontSize: "44px", lineHeight: "1", fontWeight: "700" }}>“</span>
                  </p>
                  <p>
                    Many successful projects from assessment to design to e-learning to leadership program delivery.
                  </p>
                  <p>
                    <strong style={{ color: "#231F20" }}>Bassam Arab</strong>
                    <br />
                    <span style={{ color: "#91195A", fontSize: "14px" }}>Talent Management Manager</span>
                  </p>
                </TextBlock>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-darkbg ksa-clients spacing-0dd9dc4 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-b40e2b9">
                HNI Clients
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-510d13c design-43bb8bd type-649c3f7">
                Join 500+ Clients Who Trust HNI
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-0163eb4"></p>
              <LogoRow
                className="section-row layout-row inner-row row ksa-mq ksa-mq--l ksa-mq--first"
                logos={[
                  { src: "/media/2026/12/client-ksa-01-sabic.png", alt: "SABIC logo", width: 236, height: 131 },
                  { src: "/media/2026/12/client-ksa-02-tasnee.png", alt: "Tasnee logo", width: 464, height: 75 },
                  {
                    src: "/media/2026/12/client-ksa-03-saudi-energy.png",
                    alt: "Saudi Energy logo",
                    width: 265,
                    height: 224,
                  },
                  { src: "/media/2026/12/client-ksa-04-stc.png", alt: "stc logo", width: 423, height: 224 },
                  { src: "/media/2026/12/client-ksa-05-maaden.png", alt: "Maaden logo", width: 464, height: 108 },
                  {
                    src: "/media/2026/12/client-ksa-06-al-rajhi-bank.png",
                    alt: "Al Rajhi Bank logo",
                    width: 400,
                    height: 158,
                  },
                  {
                    src: "/media/2026/12/client-ksa-07-riyadh-airports.png",
                    alt: "Riyadh Airports logo",
                    width: 190,
                    height: 81,
                  },
                  {
                    src: "/media/2026/12/client-ksa-08-saudi-arabia-railways-sar.png",
                    alt: "Saudi Arabia Railways (SAR) logo",
                    width: 383,
                    height: 224,
                  },
                  {
                    src: "/media/2026/12/client-ksa-09-royal-commission-for-makkah-city-and-hol.png",
                    alt: "Royal Commission for Makkah City and Holy Sites logo",
                    width: 464,
                    height: 130,
                  },
                  { src: "/media/2026/12/client-ksa-01-sabic.png", alt: "SABIC logo", width: 236, height: 131 },
                  { src: "/media/2026/12/client-ksa-02-tasnee.png", alt: "Tasnee logo", width: 464, height: 75 },
                  {
                    src: "/media/2026/12/client-ksa-03-saudi-energy.png",
                    alt: "Saudi Energy logo",
                    width: 265,
                    height: 224,
                  },
                  { src: "/media/2026/12/client-ksa-04-stc.png", alt: "stc logo", width: 423, height: 224 },
                  { src: "/media/2026/12/client-ksa-05-maaden.png", alt: "Maaden logo", width: 464, height: 108 },
                  {
                    src: "/media/2026/12/client-ksa-06-al-rajhi-bank.png",
                    alt: "Al Rajhi Bank logo",
                    width: 400,
                    height: 158,
                  },
                  {
                    src: "/media/2026/12/client-ksa-07-riyadh-airports.png",
                    alt: "Riyadh Airports logo",
                    width: 190,
                    height: 81,
                  },
                  {
                    src: "/media/2026/12/client-ksa-08-saudi-arabia-railways-sar.png",
                    alt: "Saudi Arabia Railways (SAR) logo",
                    width: 383,
                    height: 224,
                  },
                  {
                    src: "/media/2026/12/client-ksa-09-royal-commission-for-makkah-city-and-hol.png",
                    alt: "Royal Commission for Makkah City and Holy Sites logo",
                    width: 464,
                    height: 130,
                  },
                ]}
              />
              <LogoRow
                className="section-row layout-row inner-row row ksa-mq ksa-mq--r"
                logos={[
                  { src: "/media/2026/12/client-ksa-10-stc-bank.png", alt: "STC Bank logo", width: 464, height: 134 },
                  { src: "/media/2026/12/client-ksa-11-sgs.png", alt: "SGS logo", width: 214, height: 95 },
                  { src: "/media/2026/12/client-ksa-12-modon.png", alt: "MODON logo", width: 353, height: 177 },
                  {
                    src: "/media/2026/12/client-ksa-13-alinma-bank.png",
                    alt: "Alinma Bank logo",
                    width: 464,
                    height: 128,
                  },
                  {
                    src: "/media/2026/12/client-ksa-14-saudi-air-navigation-services-sans.png",
                    alt: "Saudi Air Navigation Services (SANS) logo",
                    width: 228,
                    height: 224,
                  },
                  { src: "/media/2026/12/client-ksa-15-kafd.png", alt: "KAFD logo", width: 125, height: 224 },
                  {
                    src: "/media/2026/12/client-ksa-16-sal-saudi-logistics-services.png",
                    alt: "SAL Saudi Logistics Services logo",
                    width: 464,
                    height: 201,
                  },
                  {
                    src: "/media/2026/12/client-ksa-17-gulf-international-bank-gib.png",
                    alt: "Gulf International Bank (GIB) logo",
                    width: 459,
                    height: 224,
                  },
                  {
                    src: "/media/2026/12/client-ksa-18-saudi-tourism-authority.png",
                    alt: "Saudi Tourism Authority logo",
                    width: 464,
                    height: 143,
                  },
                  { src: "/media/2026/12/client-ksa-10-stc-bank.png", alt: "STC Bank logo", width: 464, height: 134 },
                  { src: "/media/2026/12/client-ksa-11-sgs.png", alt: "SGS logo", width: 214, height: 95 },
                  { src: "/media/2026/12/client-ksa-12-modon.png", alt: "MODON logo", width: 353, height: 177 },
                  {
                    src: "/media/2026/12/client-ksa-13-alinma-bank.png",
                    alt: "Alinma Bank logo",
                    width: 464,
                    height: 128,
                  },
                  {
                    src: "/media/2026/12/client-ksa-14-saudi-air-navigation-services-sans.png",
                    alt: "Saudi Air Navigation Services (SANS) logo",
                    width: 228,
                    height: 224,
                  },
                  { src: "/media/2026/12/client-ksa-15-kafd.png", alt: "KAFD logo", width: 125, height: 224 },
                  {
                    src: "/media/2026/12/client-ksa-16-sal-saudi-logistics-services.png",
                    alt: "SAL Saudi Logistics Services logo",
                    width: 464,
                    height: 201,
                  },
                  {
                    src: "/media/2026/12/client-ksa-17-gulf-international-bank-gib.png",
                    alt: "Gulf International Bank (GIB) logo",
                    width: 459,
                    height: 224,
                  },
                  {
                    src: "/media/2026/12/client-ksa-18-saudi-tourism-authority.png",
                    alt: "Saudi Tourism Authority logo",
                    width: 464,
                    height: 143,
                  },
                ]}
              />
              <LogoRow
                className="section-row layout-row inner-row row ksa-mq ksa-mq--l ksa-mq--last"
                logos={[
                  { src: "/media/2026/12/client-ksa-19-spimaco.png", alt: "SPIMACO logo", width: 147, height: 163 },
                  {
                    src: "/media/2026/12/client-ksa-20-social-development-bank.png",
                    alt: "Social Development Bank logo",
                    width: 464,
                    height: 159,
                  },
                  { src: "/media/2026/12/client-ksa-21-sdaia.png", alt: "SDAIA logo", width: 406, height: 156 },
                  {
                    src: "/media/2026/12/client-ksa-22-arab-national-bank-anb.png",
                    alt: "Arab National Bank (anb) logo",
                    width: 370,
                    height: 170,
                  },
                  {
                    src: "/media/2026/12/client-ksa-23-national-water-company.png",
                    alt: "National Water Company logo",
                    width: 464,
                    height: 142,
                  },
                  {
                    src: "/media/2026/12/client-ksa-24-princess-nourah-bint-abdulrahman-univers.png",
                    alt: "Princess Nourah Bint Abdulrahman University logo",
                    width: 354,
                    height: 224,
                  },
                  { src: "/media/2026/12/client-ksa-25-gaca.png", alt: "GACA logo", width: 464, height: 200 },
                  {
                    src: "/media/2026/12/client-ksa-26-altanfeethi.png",
                    alt: "Altanfeethi logo",
                    width: 161,
                    height: 125,
                  },
                  {
                    src: "/media/2026/12/client-ksa-27-ministry-of-human-resources-and-social-d.png",
                    alt: "Ministry of Human Resources and Social Development logo",
                    width: 464,
                    height: 147,
                  },
                  { src: "/media/2026/12/client-ksa-19-spimaco.png", alt: "SPIMACO logo", width: 147, height: 163 },
                  {
                    src: "/media/2026/12/client-ksa-20-social-development-bank.png",
                    alt: "Social Development Bank logo",
                    width: 464,
                    height: 159,
                  },
                  { src: "/media/2026/12/client-ksa-21-sdaia.png", alt: "SDAIA logo", width: 406, height: 156 },
                  {
                    src: "/media/2026/12/client-ksa-22-arab-national-bank-anb.png",
                    alt: "Arab National Bank (anb) logo",
                    width: 370,
                    height: 170,
                  },
                  {
                    src: "/media/2026/12/client-ksa-23-national-water-company.png",
                    alt: "National Water Company logo",
                    width: 464,
                    height: 142,
                  },
                  {
                    src: "/media/2026/12/client-ksa-24-princess-nourah-bint-abdulrahman-univers.png",
                    alt: "Princess Nourah Bint Abdulrahman University logo",
                    width: 354,
                    height: 224,
                  },
                  { src: "/media/2026/12/client-ksa-25-gaca.png", alt: "GACA logo", width: 464, height: 200 },
                  {
                    src: "/media/2026/12/client-ksa-26-altanfeethi.png",
                    alt: "Altanfeethi logo",
                    width: 161,
                    height: 125,
                  },
                  {
                    src: "/media/2026/12/client-ksa-27-ministry-of-human-resources-and-social-d.png",
                    alt: "Ministry of Human Resources and Social Development logo",
                    width: 464,
                    height: 147,
                  },
                ]}
              />
              <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/our-clients/"
                  title="View Our Clients"
                >
                  View Our Clients <i className="ui-btn3-icon fas fa-arrow-right"></i>
                </Link>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-news spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-8">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    HNI News
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-71e982a">
                    Latest Updates
                  </h2>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-c6ff37a design-43bb8bd align-left type-cfd08fd">
                    Practical ideas on leadership, workforce skills and learning strategy from the HNI team, written for
                    HR and L&amp;D leaders in Saudi Arabia.
                  </p>
                </Column>
                <Column className="col-md-4">
                  <div className="ui-btn3-container ui-btn3-right ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-outline-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ borderColor: "#91195A", color: "#91195A" }}
                      href="/blog/"
                      title="All Articles"
                    >
                      All Articles <i className="ui-btn3-icon fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </Column>
              </div>
              <div className="site-posts-grid site-posts-grid-75121fa532f6c490d02770d2b728412e design-0824fee site-blogglto">
                <div className="posts-wrap posts-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ArticleCards
                    links={[
                      "/blog/hni-wins-silver-prize-at-employee-happiness-summit-awards/",
                      "/blog/human-network-international-launches-ksa-branch/",
                      "/blog/hni-launches-metaverse-training-programme/",
                    ]}
                  />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-darkbg ksa-partners spacing-0dd9dc4 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-510d13c design-43bb8bd type-649c3f7">
                Our Partners
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-9cbdb15 design-43bb8bd type-03d183b">
                We work alongside internationally recognized accreditation bodies and assessment providers, so every
                program we run in Saudi Arabia meets a clear global standard.
              </p>
              <LogoRow
                className="section-row layout-row inner-row row ksa-mq ksa-mq--l ksa-mq--first"
                logos={[
                  { src: "/media/2026/10/images.png", alt: "", width: 363, height: 139 },
                  { src: "/media/2026/10/image.png", alt: "", width: 891, height: 450 },
                  { src: "/media/2026/10/PMI-authorized-training-partner.png", alt: "", width: 900, height: 900 },
                  { src: "/media/2025/03/CIPD-logo-1.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2026/10/image-1.jpg", alt: "", width: 1080, height: 492 },
                  { src: "/media/2025/03/11.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2026/10/images.png", alt: "", width: 363, height: 139 },
                  { src: "/media/2026/10/image.png", alt: "", width: 891, height: 450 },
                  { src: "/media/2026/10/PMI-authorized-training-partner.png", alt: "", width: 900, height: 900 },
                  { src: "/media/2025/03/CIPD-logo-1.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2026/10/image-1.jpg", alt: "", width: 1080, height: 492 },
                  { src: "/media/2025/03/11.png", alt: "", width: 250, height: 106 },
                ]}
              />
              <LogoRow
                className="section-row layout-row inner-row row ksa-mq ksa-mq--r ksa-mq--last"
                logos={[
                  { src: "/media/2026/10/image-4.png", alt: "", width: 1229, height: 479 },
                  { src: "/media/2026/10/image-2.png", alt: "", width: 500, height: 250 },
                  { src: "/media/2025/03/Six-Seconds-Logo-1.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2026/10/CPD-Member-logo.jpg", alt: "", width: 397, height: 364 },
                  { src: "/media/2025/03/ISO-9001-1.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2025/03/Phoenix-2-1.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2026/10/image-4.png", alt: "", width: 1229, height: 479 },
                  { src: "/media/2026/10/image-2.png", alt: "", width: 500, height: 250 },
                  { src: "/media/2025/03/Six-Seconds-Logo-1.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2026/10/CPD-Member-logo.jpg", alt: "", width: 397, height: 364 },
                  { src: "/media/2025/03/ISO-9001-1.png", alt: "", width: 250, height: 106 },
                  { src: "/media/2025/03/Phoenix-2-1.png", alt: "", width: 250, height: 106 },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-network spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Connected for Growth
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-510d13c design-43bb8bd type-44bea37">
                Professional Network
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-0163eb4"></p>
              <LogoRow
                className="section-row layout-row inner-row row ksa-mq ksa-mq--l ksa-mq--first ksa-mq--last"
                logos={[
                  { src: "/media/2026/10/gr8-wordmark-black-01-scaled.png", alt: "", width: 2560, height: 631 },
                  { src: "/media/2026/10/image-2-1.png", alt: "", width: 500, height: 250 },
                  { src: "/media/2026/10/image-1-scaled.png", alt: "", width: 2560, height: 1051 },
                  { src: "/media/2026/10/image34-scaled.png", alt: "", width: 2560, height: 756 },
                  { src: "/media/2026/10/gr8-wordmark-black-01-scaled.png", alt: "", width: 2560, height: 631 },
                  { src: "/media/2026/10/image-2-1.png", alt: "", width: 500, height: 250 },
                  { src: "/media/2026/10/image-1-scaled.png", alt: "", width: 2560, height: 1051 },
                  { src: "/media/2026/10/image34-scaled.png", alt: "", width: 2560, height: 756 },
                  { src: "/media/2026/10/gr8-wordmark-black-01-scaled.png", alt: "", width: 2560, height: 631 },
                  { src: "/media/2026/10/image-2-1.png", alt: "", width: 500, height: 250 },
                  { src: "/media/2026/10/image-1-scaled.png", alt: "", width: 2560, height: 1051 },
                  { src: "/media/2026/10/image34-scaled.png", alt: "", width: 2560, height: 756 },
                  { src: "/media/2026/10/gr8-wordmark-black-01-scaled.png", alt: "", width: 2560, height: 631 },
                  { src: "/media/2026/10/image-2-1.png", alt: "", width: 500, height: 250 },
                  { src: "/media/2026/10/image-1-scaled.png", alt: "", width: 2560, height: 1051 },
                  { src: "/media/2026/10/image34-scaled.png", alt: "", width: 2560, height: 756 },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-newsletter spacing-b12b8f5 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-3 spacing-03f6a85">
                  <TextBlock className="spacing-9b2fa14 design-31c9290">
                    <p style={{ textAlign: "center", margin: "0" }}>
                      <i className="far fa-envelope" style={{ fontSize: "44px", color: "#ffffff" }}></i>
                    </p>
                  </TextBlock>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd type-f9c73f1">
                    HNI Newsletter
                  </p>
                </Column>
                <Column className="col-md-9 spacing-8639678">
                  <h2 className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-f16f973">
                    Sign up for our Newsletter!
                  </h2>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-cfd08fd">
                    Get new articles, program dates and L&amp;D ideas from HNI Saudi Arabia in your inbox.
                  </p>
                  <TextBlock className="hni-nl__form design-31c9290">
                    <div className="contact-form no-js">
                      <div className="screen-reader-response">
                        <p></p>
                        <ul></ul>
                      </div>
                      <ContactForm method="post" className="contact-form-form init" aria-label="Contact form">
                        <fieldset className="hidden-fields-container"></fieldset>
                        <div className="widget_wysija_cont widget_wysija">
                          <div className="wysija-paragraph">
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-email contact-form-validates-as-required contact-form-text contact-form-validates-as-email form-control wysija-input"
                                aria-label="Email address"
                                placeholder="Email address"
                                defaultValue=""
                                type="email"
                                name="your-email"
                              />
                            </span>
                          </div>
                          <div className="d-table-cell">
                            <input
                              className="contact-form-form-control contact-form-submit has-spinner btn btn-modern wysija-submit"
                              type="submit"
                              value="Subscribe"
                            />
                          </div>
                        </div>
                        <div className="contact-form-response-output" aria-hidden="true"></div>
                      </ContactForm>
                    </div>
                  </TextBlock>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
      </div>
    </PageFrame>
  );
}
