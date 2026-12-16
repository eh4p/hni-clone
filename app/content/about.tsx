import {
  Column,
  ContainerRow,
  TextBlock,
  SectionImage,
  Accordion,
  InfoList,
  IconCard,
} from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
export function About() {
  return (
    <PageFrame article="post-2004 page type-page hentry" sidebar="category">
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
                   /  About HNI
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                About HNI
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                About HNI Saudi Arabia
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                Human Network International (HNI) designs and delivers corporate training, HR consulting and learning
                solutions for organizations across Saudi Arabia, from our office in Riyadh.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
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
                src="/media/2026/12/ksa-about-hero.webp"
                alt="The HNI Riyadh team in a bright modern office, smiling and collaborating."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Developing people since 2010
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-facts spacing-8fe5366 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-3 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left text-uppercase type-dd84a88">
                    Founded
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-3754be8">
                    2010
                  </p>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left text-uppercase type-dd84a88">
                    Our team
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-3754be8">
                    100+ professionals
                  </p>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left text-uppercase type-dd84a88">
                    Clients
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-3754be8">
                    500+ organizations
                  </p>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left text-uppercase type-dd84a88">
                    Offices
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-3754be8">
                    KSA, UAE, Egypt, Qatar
                  </p>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-split spacing-fc0df97 section-row-has-fill section-row-o-equal-height section-row-flex site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-6 spacing-454c27f">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                Our Story
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd align-left type-71e982a">
                From Two People to a Regional Learning Partner
              </h2>
              <TextBlock className="design-31c9290">
                <p>
                  HNI started in 2010 with two people and a single project. Today we are a team of more than 100
                  professionals of different nationalities, including L&amp;D experts, certified trainers and senior
                  consultants, working from offices in Saudi Arabia, the UAE, Egypt and Qatar.
                </p>
                <p>
                  Our Riyadh office serves organizations across the Kingdom, from government entities and banks to
                  energy, healthcare and retail companies. We combine international best practice with a clear
                  understanding of Saudi workplace culture and the skills organizations need to deliver on Vision 2030.
                </p>
              </TextBlock>
              <InfoList
                className="site-info-list list-b91fef7 design-4c8a7e1"
                itemClass="site-info-list-item design-26e5de5"
                icon="site-info-icon fas fa-check-circle"
                items={[
                  "Corporate training in Arabic and English",
                  "HR consulting and assessment centers",
                  "E-learning, gamification and digital learning",
                  "Youth programs and corporate L&D academies",
                ]}
              />
            </Column>
            <Column className="col-md-6">
              <SectionImage
                className="spacing-662ab52 ksa-img-overview"
                src="/media/2026/12/Saudi-Managers-Are-Working-Nonstop.jpg-1-scaled-1.jpeg"
                alt="Management Training"
                width={1024}
                height={576}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-cards spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Who We Are
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Mission, Vision and Values
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Our Mission" icon="fas fa-lightbulb" className="">
                    To deliver a remarkable experience for our clients’ HR and learning needs through the highest level
                    of quality and customization.
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Our Vision" icon="fas fa-lightbulb" className="">
                    To be a trusted partner in transforming organizations through effective HR consulting and
                    best-in-class learning solutions.
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Our Values" icon="fas fa-heart" className="">
                    Quality, ethics, passion, customer centricity and innovation guide how we work with every client and
                    every participant.
                  </IconCard>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-team spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Leadership
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Meet Our Leadership
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-6 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c4aec92 design-ea06de1">
                    <div className="column-content">
                      <h2 className="block-heading block-singleimage_heading">
                        Hanan Nagi, Chief Executive Officer at HNI
                      </h2>
                      <Link href="/member/hanan-nagi/" aria-label="Zoom the image">
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="2560"
                            height="2361"
                            src="/media/2022/04/1121.jpg"
                            className="ui-single_image-img attachment-full"
                            alt="HANAN NAGI"
                            title="1121"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-04d2c78 design-43bb8bd type-bb7ff10">
                    <Link href="/member/hanan-nagi/" title="Hanan Nagi">
                      Hanan Nagi
                    </Link>
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-09a33c7 design-43bb8bd type-f1863d0">
                    Chief Executive Officer
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd type-1eca75d">
                    Founder and CEO of HNI, with more than 20 years of experience in HR and learning and development.
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd type-3d266f3">
                    <Link href="/member/hanan-nagi/" title="View Profile →">
                      View Profile →
                    </Link>
                  </p>
                </Column>
                <Column className="col-md-6 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c4aec92 design-ea06de1">
                    <div className="column-content">
                      <h2 className="block-heading block-singleimage_heading">Andrew Mayo, Board Advisor at HNI</h2>
                      <Link href="/member/andrew-mayo/" aria-label="Zoom the image">
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="2560"
                            height="2361"
                            src="/media/2025/07/88.jpg"
                            className="ui-single_image-img attachment-full"
                            alt="Andrew Mayo"
                            title="Andrew Mayo"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-04d2c78 design-43bb8bd type-bb7ff10">
                    <Link href="/member/andrew-mayo/" title="Andrew Mayo">
                      Andrew Mayo
                    </Link>
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-09a33c7 design-43bb8bd type-f1863d0">
                    Board Advisor
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd type-1eca75d">
                    Author and Professor of Human Capital Management at Middlesex University, UK, with decades of
                    experience developing people and organizations.
                  </p>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd type-3d266f3">
                    <Link href="/member/andrew-mayo/" title="View Profile →">
                      View Profile →
                    </Link>
                  </p>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-chips-row spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Industries
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Sector Experience Across the Kingdom
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd type-bcf9f24">
                We have designed and delivered programs for organizations in a wide range of sectors.
              </p>
              <InfoList
                className="site-info-list ksa-chips list-d7a412c design-754d11f"
                itemClass="site-info-list-item design-26e5de5"
                icon="site-info-icon fas fa-check-circle"
                items={[
                  "Government",
                  "Banking & Finance",
                  "Petrochemicals",
                  "Aviation",
                  "Oil & Gas",
                  "Mining",
                  "Education",
                  "Healthcare",
                  "Hospitality & Tourism",
                  "Telecom",
                  "FMCG & Retail",
                  "Media & Advertising",
                  "Automotive",
                  "Pharma",
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-cards spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Why HNI
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Why Organizations Choose HNI
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Honest, Expert Advice" icon="fas fa-lightbulb" className="">
                    We recommend what your teams actually need, not a standard catalogue.
                  </IconCard>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Fully Customized Programs" icon="fas fa-lightbulb" className="">
                    Every program is adapted to your sector, culture and goals.
                  </IconCard>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Engaging Delivery" icon="fas fa-gamepad" className="">
                    Activities, simulations and games keep participants involved.
                  </IconCard>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Bilingual Delivery" icon="fas fa-lightbulb" className="">
                    Programs delivered in Arabic, English or both.
                  </IconCard>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Local Understanding" icon="fas fa-users" className="">
                    Trainers and consultants who understand Saudi workplace culture.
                  </IconCard>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Quality Guarantee" icon="fas fa-lightbulb" className="">
                    Our programs are backed by a 100% money-back quality guarantee.
                  </IconCard>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Continuous Follow-Up" icon="fas fa-lightbulb" className="">
                    Follow-up after training helps make sure learning is applied on the job.
                  </IconCard>
                </Column>
                <Column className="col-md-3 spacing-aec7d2f">
                  <IconCard title="Return on Investment" icon="fas fa-lightbulb" className="">
                    Clear objectives and measurement show the value of your investment.
                  </IconCard>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-faq spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-5 spacing-4d46119">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                FAQs
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd align-left type-71e982a">
                Frequently Asked Questions
              </h2>
              <TextBlock className="design-31c9290">
                <p>
                  Still have a question? <Link href="/get-in-touch/">Talk to our Riyadh team</Link>.
                </p>
              </TextBlock>
            </Column>
            <Column className="col-md-7">
              <Accordion
                panels={[
                  {
                    id: "ksa-82963502710511",
                    title: "Where is HNI located in Saudi Arabia?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Our Saudi office is at Office 1, Building No. 2698, Abi Bakr Al Siddiq Rd., Al Narjis
                            District, Riyadh. We deliver programs in Riyadh and across the Kingdom.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82963502710512",
                    title: "What services does HNI provide?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            HNI provides corporate training programs, signature leadership tracks, HR consulting,
                            assessment centers, coaching, e-learning, gamification, onboarding, team building, youth
                            camps and corporate L&amp;D academies.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82963502710513",
                    title: "Does HNI deliver training in Arabic?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. Our programs are delivered in Arabic, English or a bilingual format, in person or live
                            online.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                ]}
              />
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
                Let’s Build Your Team’s Capability
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                Talk to our Riyadh team about your training and development goals.
              </p>
            </Column>
            <Column className="col-md-4">
              <div className="ui-btn3-container ui-btn3-right ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/get-in-touch/"
                  title="Get in Touch"
                >
                  Get in Touch <i className="ui-btn3-icon fas fa-arrow-right"></i>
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
