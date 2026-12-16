import { Column, ContainerRow, TextBlock, SectionImage, Accordion } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import Link from "next/link";
export function Faqs() {
  return (
    <PageFrame article="post-660 page type-page hentry" sidebar="category">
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
                   /  FAQs
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                FAQs
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                Frequently Asked Questions
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                Answers to common questions about HNI’s corporate training, HR consulting and learning solutions in
                Saudi Arabia.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="/get-in-touch/"
                      title="Ask Our Team"
                    >
                      Ask Our Team <i className="ui-btn3-icon fas fa-arrow-right"></i>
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
                src="/media/2026/12/ksa-faqs-hero.webp"
                alt="Participants asking questions during a training session, hands raised."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Training in Saudi Arabia
              </p>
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
                    id: "ksa-82966730811090",
                    title: "What does HNI do?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            HNI is a corporate training and HR consulting company. We design and deliver training
                            programs, signature leadership tracks, assessment centers, coaching, e-learning, onboarding
                            and other learning solutions for organizations in Saudi Arabia and the region.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811091",
                    title: "Where is HNI located in Saudi Arabia?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Our office is at Office 1, Building No. 2698, Abi Bakr Al Siddiq Rd., Al Narjis District,
                            Riyadh. You can call or WhatsApp us on +966 55 175 0906 or email cr@hni.com.sa.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811092",
                    title: "Do you deliver training outside Riyadh?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. We deliver programs anywhere in the Kingdom, including Jeddah, Dammam and the Eastern
                            Province, at your premises or a venue of your choice, as well as live online.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811093",
                    title: "Are your programs available in Arabic?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. Programs are delivered in Arabic, English or a bilingual format, with materials
                            prepared for your participants.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811094",
                    title: "Can programs be customized for our organization?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. We adapt the content, examples, case studies and exercises to your sector, culture and
                            goals, so participants practice on situations they recognize.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811095",
                    title: "How do we get started?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Contact our Riyadh team with your goals. We usually begin with a short needs discussion or a
                            training needs analysis, then share a proposal with the recommended program, format and
                            timeline.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811096",
                    title: "How do you measure the impact of training?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            We agree objectives at the start and use assessments, participant feedback, follow-up
                            activities and manager input to track how learning is applied on the job.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811097",
                    title: "Which sectors do you work with?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            We work with government entities, banks, energy and petrochemical companies, aviation,
                            telecom, healthcare, education, hospitality, retail and multinational organizations.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811098",
                    title: "Do you offer AI training programs?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. We offer 17 AI programs at Basic, Intermediate and Advanced levels, from AI for
                            Everyone to AI strategy for boards, with attention to SDAIA guidance and Arabic content.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811099",
                    title: "Can HNI build a corporate academy for us?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. Our L&amp;D academy service covers academy strategy, learning paths, content, delivery
                            and measurement, so you can build capability at scale.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82966730811100",
                    title: "I am a trainer or consultant. How can I work with HNI?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Visit our Join Us page and share your details through the form. Our team reviews
                            applications for freelance trainers, consultants and internships.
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
                Still Have a Question?
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                Our Riyadh team is happy to help you find the right solution.
              </p>
            </Column>
            <Column className="col-md-4">
              <div className="ui-btn3-container ui-btn3-right ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/get-in-touch/"
                  title="Contact Us"
                >
                  Contact Us <i className="ui-btn3-icon fas fa-arrow-right"></i>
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
