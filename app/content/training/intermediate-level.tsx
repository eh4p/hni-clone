import {
  Column,
  ContainerRow,
  TextBlock,
  SectionTitle,
  Divider,
  ExpertLink,
  CircleBackdrop,
  ClientQuote,
} from "@/app/components/Sections";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import { RelatedPrograms, ProgramBreadcrumb } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function CourseAiForHr() {
  return (
    <PageFrame
      title="AI for HR"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20928 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-intermediate-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-a8fa370 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">AI for HR: Applying AI to Hiring Without Encoding Bias Into It</h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Help your HR team use AI to support hiring decisions while spotting potential bias before it affects
                    candidates. HR sits closer to legal and reputational risk than almost any other AI use case in an
                    organization, an AI-assisted CV screen that quietly favors one nationality or gender doesn't just
                    produce a bad hire, it creates a compliance and trust problem. AI for HR is built around that
                    reality directly, teaching participants to use AI for real HR tasks while running every one of those
                    tools through a structured bias review before it ever touches a candidate or employee decision.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column>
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
                          loading="eager"
                          fetchPriority="high"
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
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                        <Column>
                          <TextBlock>
                            <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                              <Column>
                                <TextBlock>
                                  <div className="block-element_wrapper">
                                    <div className="block-column_container ui-container_for_children">
                                      <div className="block-ui-column_text block-content_element block-sortable">
                                        <div className="block-element_wrapper clearfix">
                                          <div className="block-ui-param_value content textarea_html">
                                            <p>
                                              HR professionals responsible for talent acquisition, onboarding,
                                              performance management, learning and development, or succession planning.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </TextBlock>
                              </Column>
                            </div>
                          </TextBlock>
                        </Column>
                      </div>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-cf02d61 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What participants can do by the end</h2>
                  </SectionTitle>
                  <Divider light />
                  <TextBlock>
                    <p className="tw:text-white!">
                      Identify AI tools applicable across the HR lifecycle, talent acquisition, onboarding, performance,
                      learning and development, and succession, with a specific GCC example for each. Apply AI tools to
                      job description drafting, C.V. screening setup, and engagement survey analysis, producing outputs
                      genuinely ready for review. Examine AI-assisted talent acquisition tools for bias in screening
                      criteria, candidate scoring, and decision support using a structured bias review checklist.
                      Analyze the impact of AI on the HR function itself, which roles are enhanced, which are at risk,
                      and what new skills HR professionals need. Evaluate a full AI HR implementation proposal against
                      data privacy, GCC labor law compliance, and employee trust criteria before recommending approval.
                    </p>
                  </TextBlock>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-8ef58e2 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">How the three days build</h2>
                    </SectionTitle>
                    <Divider light />
                    <TextBlock>
                      <p className="tw:text-white!">
                        Day one covers AI across the HR lifecycle, screening, matching, and scheduling in talent
                        acquisition, continuous feedback and analytics in performance management, personalized learning
                        paths in L&amp;D, then moves into inclusive job description writing and C.V. screening criteria
                        design, before a dedicated session on where bias actually enters AI hiring tools, training data,
                        feature selection, proxy variables, with specific attention to gender, nationality, and age bias
                        in GCC hiring contexts. Day two covers which HR roles are enhanced versus at risk as AI adoption
                        grows, what people analytics can reveal from HR data, and GCC labour law compliance requirements
                        for HR analytics. Day three is evaluation and business-case building, assessing a proposed AI HR
                        implementation against privacy, compliance, and employee trust, and building the case for AI HR
                        investment.
                      </p>
                      <p className="tw:text-white!">
                        <strong>Participants leave able to use AI in HR and defend that use if questioned</strong>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-16.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI for HR"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why this matters specifically for HR</h2>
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
                        No other function combines this much AI opportunity with this much regulatory and reputational
                        exposure in one place; screening criteria, candidate scoring, and engagement analytics all touch
                        protected characteristics whether HR intends it or not. An HR team using AI without a bias
                        review process isn’t saving time, it’s building risk into every hire it makes. This program is
                        designed so AI becomes a genuine efficiency gain for HR without quietly becoming a compliance
                        liability the function discovers only after a complaint or audit.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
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

export function CourseArtificialIntelligenceInMarketingAndEvents() {
  return (
    <PageFrame
      title="Artificial Intelligence in Marketing and Events"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20937 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-intermediate-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-dd0bf3c site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        AI in Marketing and Events: Speed Without Losing Brand and Cultural Fit
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Equip your marketing and events teams to use AI for faster content, planning, and ideation without
                    losing the human side of the brand. AI can generate a campaign draft in seconds, but a
                    brand-damaging, culturally tone-deaf, or mistranslated piece of content moves just as fast once it's
                    published, and marketing teams rarely have a structured way to catch that before it goes out. AI in
                    Marketing and Events pairs AI content generation directly with a content audit discipline, so
                    participants leave not just producing faster content, but producing content that's actually been
                    checked for accuracy, cultural fit, and brand compliance before publication.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column>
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
                          loading="eager"
                          fetchPriority="high"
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
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                        <Column>
                          <TextBlock>
                            <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                              <Column>
                                <TextBlock>
                                  <div className="block-element_wrapper">
                                    <div className="block-column_container ui-container_for_children">
                                      <div className="block-ui-column_text block-content_element block-sortable">
                                        <div className="block-element_wrapper clearfix">
                                          <div className="block-ui-param_value content textarea_html">
                                            <p>
                                              Marketing, communications, and events professionals producing content,
                                              campaigns, and multi-language assets.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </TextBlock>
                              </Column>
                            </div>
                          </TextBlock>
                        </Column>
                      </div>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-4a1e854 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What participants can do by the end</h2>
                  </SectionTitle>
                  <Divider light />
                  <TextBlock>
                    <p className="tw:text-white!">
                      Identify AI tools applicable to marketing and events, content, analytics, visuals, translation,
                      and map each to a specific GCC use case. Apply structured prompt techniques to generate campaign
                      copy, event communications, and multi-language content assets using AI tools. Examine AI-generated
                      marketing content for accuracy, cultural alignment, tone, and brand compliance using a structured
                      content audit checklist. Analyze AI-driven analytics outputs to identify audience trends, content
                      gaps, and performance signals relevant to a campaign. Evaluate AI-enabled collaboration workflows
                      for suitability, risk, and compliance before recommending implementation to a marketing team.
                    </p>
                  </TextBlock>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-b1acbbe section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">How the three days build</h2>
                    </SectionTitle>
                    <Divider light />
                    <TextBlock>
                      <p className="tw:text-white!">
                        Day one maps AI tools to marketing functions, content, analytics, visuals, events, and CRM,
                        covers which GCC sectors are leading AI marketing adoption, then goes hands-on with prompt
                        engineering for copy, headlines, and CTAs, multi-language and Arabic content generation, and
                        iterating outputs for genuine brand voice fit, before a dedicated content audit session covering
                        cultural sensitivity, tone, brand compliance, and where AI translation most commonly fails in
                        GCC language contexts. Day two covers reading AI analytics outputs, dashboards, trend reports,
                        audience segments, distinguishing which signals are actionable from which are noise, then moves
                        into AI tools for event planning, scheduling, logistics, vendor coordination, and registration,
                        and how to evaluate those workflow tools for risk and data compliance. Day three brings it
                        together into one campaign where AI adds measurable value, with a commitment to pilot and
                        review.
                      </p>
                      <p className="tw:text-white!">
                        <strong>Participants leave faster and more careful, not just faster.</strong>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-20.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI in Marketing and Events"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why this matters specifically for marketing</h2>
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
                        An AI investment decision made without a readiness assessment or a governance framework in place
                        tends to look reasonable in the boardroom and expensive eighteen months later, once the data
                        infrastructure gap, the talent shortfall, or the governance omission becomes visible. Boards
                        that ask the right readiness and governance questions upfront catch these gaps before capital is
                        committed, not after. This program exists so board-level AI decisions get the same rigor applied
                        to any other major capital or strategic commitment the board is asked to approve.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Artificial Intelligence in Marketing and Events."}
          links={[{ href: "/trainingprograms/digital-marketing/", label: "Digital Marketing Course" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseDataAnalysisAiIntegration() {
  return (
    <PageFrame
      title="Data Analysis &amp; AI Integration"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20939 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-intermediate-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-e575613 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        Data Analysis &amp; AI Integration: AI-Assisted Analysis That Still Holds Up
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Help your teams move from raw data to reliable insights faster, using AI without treating every
                    pattern it finds as a conclusion. AI can find a pattern in a dataset in seconds. The problem is that
                    it can identify patterns with the same confidence in bad data as it does in good data, and business
                    analysts who skip data quality checks can end up presenting spurious correlations as insights. Data
                    Analysis &amp; AI Integration is built around this risk, starting with how to audit a dataset before
                    AI ever touches it, then applying AI tools for querying and pattern detection, and finally
                    validating the patterns AI identifies before they reach a stakeholder.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column>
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
                          loading="eager"
                          fetchPriority="high"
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
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                        <Column>
                          <TextBlock>
                            <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                              <Column>
                                <TextBlock>
                                  <div className="block-element_wrapper">
                                    <div className="block-column_container ui-container_for_children">
                                      <div className="block-ui-column_text block-content_element block-sortable">
                                        <div className="block-element_wrapper clearfix">
                                          <div className="block-ui-param_value content textarea_html">
                                            <p>
                                              Business analysts who want AI to speed up analysis without sacrificing
                                              rigor.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </TextBlock>
                              </Column>
                            </div>
                          </TextBlock>
                        </Column>
                      </div>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-8164761 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What participants can do by the end</h2>
                  </SectionTitle>
                  <Divider light />
                  <TextBlock>
                    <p className="tw:text-white!">
                      Identify AI tools that can support data analysis, ask questions in plain language, explore data
                      automatically, and help predict trends, then match each tool to a practical business task. Use AI
                      to analyze a GCC business dataset and identify useful patterns, unusual results, and relationships
                      related to a specific business question. Check the quality and completeness of the data before
                      using AI, including missing information, unusual values, and structural issues that could affect
                      the results. Review AI-generated findings for accuracy, relevance, and reliability before
                      presenting them to stakeholders. Build a practical AI-assisted workflow for one recurring analysis
                      task, including the data needed, AI tools used, quality checks, and final output.
                    </p>
                  </TextBlock>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-2968ff9 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">How the three days build</h2>
                    </SectionTitle>
                    <Divider light />
                    <TextBlock>
                      <p className="tw:text-white!">
                        Day one covers natural language data querying without SQL, automated exploratory data analysis
                        for pattern and correlation detection, and AI forecasting for business analysts, then works
                        through framing the business question before touching the data, applying AI-assisted pattern
                        detection, and running a full data quality audit for the missing values, duplicates, and format
                        inconsistencies common in GCC data environments. Day two examines AI analytical errors directly,
                        spurious correlation, overfit patterns, misleading aggregations, and how to validate AI insights
                        against actual business logic, before covering how to communicate uncertainty and confidence
                        levels to non-technical stakeholders and structure a recommendation as insight, so-what, and
                        recommended action. Day three has participants design a repeatable AI-integrated workflow for
                        one of their own recurring tasks, with quality gates specifying exactly where human review has
                        to happen before output goes out.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          The output is a workflow the analyst trusts enough to run every month, not just once.
                        </strong>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-18.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Data Analysis &amp; AI Integration"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why this matters before anything else:</h2>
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
                        An AI tool that surfaces a correlation doesn’t know or care whether that correlation is
                        meaningful, spurious, or the result of a data quality problem upstream, it will present all
                        three with the same confident tone. Analysts who skip the quality-check step end up presenting
                        insights that don’t survive a second look from a stakeholder who knows the business. This
                        program is built so AI becomes a genuine speed advantage in analysis, without quietly lowering
                        the bar for what counts as a validated insight.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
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

export function CourseHumanAiCollaboration() {
  return (
    <PageFrame
      title="Human-AI Collaboration"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20923 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-intermediate-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-b830f7a site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Human-AI Collaboration: Deciding What Actually Belongs to AI</h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Turn AI into a practical partner by helping your teams decide what to automate, what to augment, and
                    what should remain human-led. The hardest AI adoption question isn't 'which tool should we use,'
                    it's 'which parts of this job should AI touch at all,' and most teams answer it inconsistently, task
                    by task, person by person, with no shared framework. Human-AI Collaboration gives participants that
                    framework directly, a structured way to decide what AI executes alone, what AI and a person build
                    together, and what stays entirely human, based on the actual characteristics of the task rather than
                    habit or comfort.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column>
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
                          loading="eager"
                          fetchPriority="high"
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
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                        <Column>
                          <TextBlock>
                            <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                              <Column>
                                <TextBlock>
                                  <div className="block-element_wrapper">
                                    <div className="block-column_container ui-container_for_children">
                                      <div className="block-ui-column_text block-content_element block-sortable">
                                        <div className="block-element_wrapper clearfix">
                                          <div className="block-ui-param_value content textarea_html">
                                            <p>
                                              Managers and teams actively redesigning how work is divided between people
                                              and AI tools.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </TextBlock>
                              </Column>
                            </div>
                          </TextBlock>
                        </Column>
                      </div>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-55c38ef section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What participants can do by the end</h2>
                  </SectionTitle>
                  <Divider light />
                  <TextBlock>
                    <p className="tw:text-white!">
                      Describe the three human-AI collaboration models, AI as tool, AI as partner, AI as autonomous
                      agent, and identify which applies to their own current work. Apply a task delegation framework,
                      based on volume, structure, exception rate, accountability, and data sensitivity, to determine
                      what’s appropriate for AI, what needs collaboration, and what needs human-only judgement.
                      Differentiate effective from ineffective human-AI collaboration by examining five documented GCC
                      case studies against a structured quality rubric. Examine their own workflow for collaboration
                      design gaps, over-reliance or under-utilization, and propose two specific adjustments. Identify
                      who owns the decision when AI contributes to a consequential outcome.
                    </p>
                  </TextBlock>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-3ae1322 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">How the three days build</h2>
                    </SectionTitle>
                    <Divider light />
                    <TextBlock>
                      <p className="tw:text-white!">
                        Day one covers the three collaboration models in practical terms, what humans do that AI
                        genuinely cannot, moral judgement, lived experience, cultural empathy, and builds a task
                        delegation framework the participant tests against their own team’s edge cases. Day two examines
                        five GCC collaboration case studies against a five-dimension quality rubric to see what worked
                        and what failed, then dives into why humans over-trust AI, automation bias, the authority
                        effect, cognitive offloading, and equally, why humans sometimes ignore valid AI recommendations
                        they shouldn’t. Day three tackles accountability directly, who owns a decision when AI provided
                        the recommendation, and how to document the human contribution to an AI-augmented decision in a
                        way that holds up under scrutiny.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          Teams leave with a shared, defensible answer to a question most are still improvising.
                        </strong>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-15.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Human-AI Collaboration"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why this matters before anything else:</h2>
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
                        As AI tools get more capable, the collaboration question only gets harder, not easier, because
                        the temptation to hand over more of a task grows even where accountability shouldn’t move with
                        it. Teams that never build a shared delegation framework end up with inconsistent practice, one
                        person double-checking everything AI touches, another trusting it blindly, and no shared
                        standard for either. This program gives the team a common language for that decision, so
                        collaboration design becomes deliberate instead of accidental, and repeatable across every new
                        AI tool the team adopts afterward.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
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

export function CourseIntroductionToAiInFinancialServices() {
  return (
    <PageFrame
      title="Introduction to AI in Financial Services"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20935 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-intermediate-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-7c90d91 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        Introduction to AI in Financial Services: AI Where the Data Is Regulated
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Build practical AI skills for financial teams working with sensitive data, regulated processes, and
                    decisions where accuracy matters. Financial services professionals in the GCC can't approach AI the
                    way a marketing or admin team does, every use case sits inside fraud detection, credit decisions, or
                    customer data that's already tightly regulated by CBUAE, SAMA, or equivalent bodies. Introduction to
                    AI in Financial Services is built entirely around that constraint, grounded in how GCC banks and
                    insurers are actually deploying AI today, not financial AI taught as an abstract concept borrowed
                    from another industry.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column>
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
                          loading="eager"
                          fetchPriority="high"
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
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                        <Column>
                          <TextBlock>
                            <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                              <Column>
                                <TextBlock>
                                  <div className="block-element_wrapper">
                                    <div className="block-column_container ui-container_for_children">
                                      <div className="block-ui-column_text block-content_element block-sortable">
                                        <div className="block-element_wrapper clearfix">
                                          <div className="block-ui-param_value content textarea_html">
                                            <p>
                                              {" "}
                                              Banking, insurance, and financial services professionals working inside
                                              GCC institutions.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </TextBlock>
                              </Column>
                            </div>
                          </TextBlock>
                        </Column>
                      </div>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-9e417c8 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What participants can do by the end</h2>
                  </SectionTitle>
                  <Divider light />
                  <TextBlock>
                    <p className="tw:text-white!">
                      Identify AI applications across financial services functions relevant to their institution.
                      Describe how AI is changing three core banking and insurance functions in GCC institutions
                      specifically. Apply AI tools to complete real financial services tasks, transaction anomaly
                      identification, report summarization, and financial analysis. Use a responsible AI checklist to
                      assess whether a proposed AI financial services tool is genuinely fit for purpose. Identify data
                      privacy, accuracy, and fairness considerations relevant to AI use in their specific role.
                    </p>
                  </TextBlock>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-6999764 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">How the three days build</h2>
                    </SectionTitle>
                    <Divider light />
                    <TextBlock>
                      <p className="tw:text-white!">
                        Day one covers the GCC AI landscape in financial services, then goes deep on how AI is changing
                        banking specifically, fraud detection and anti-money-laundering with fewer false positives,
                        credit scoring moving from rules-based to model-based decisions, and customer analytics in GCC
                        retail banking, before applying AI hands-on to transaction anomaly identification, report
                        summarization, and internal financial analysis. Day two defines what responsible AI actually
                        means in a financial services context, accuracy, transparency, and accountability, walks through
                        common failure modes in AI-driven financial decisions, and builds an eight-question practical
                        checklist for screening any AI tool before it’s trusted with a financial decision. Day three
                        covers data privacy basics for AI in financial institutions, what personal data these tools can
                        and cannot process, the real limits of model accuracy in daily use, and algorithmic bias
                        implications specific to credit and insurance in GCC markets.
                      </p>
                      <p className="tw:text-white!">
                        <strong>This is AI training that assumes the regulator is already in the room.</strong>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-17.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Introduction to AI in Financial Services: AI Where the Data Is Regulated"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why this matters specifically for financial services</h2>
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
                        A fraud detection model with a false positive rate that frustrates good customers, or a credit
                        scoring tool that can’t explain its own decision to a regulator, isn’t a technical footnote,
                        it’s a business and compliance failure with direct financial consequences. Institutions that
                        train staff to screen AI tools before deployment catch these problems in review, not in an audit
                        finding. This program exists so financial services professionals can use AI’s genuine advantages
                        in fraud detection, analysis, and reporting, without inheriting risks the institution can’t
                        defend in front of a regulator or an auditor
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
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

export function CourseLeadingAiChangeManagement() {
  return (
    <PageFrame
      title="Leading AI Change Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20941 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-intermediate-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-56b5232 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        Leading AI Change Management: How to Manage Resistance That Generic Training Overlooks
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Equip leaders with practical tools to understand resistance, communicate change clearly, and help
                    their teams adopt AI with greater confidence. AI changes the conversation around change. An employee
                    may accept a new software system but react very differently when the technology can perform part of
                    their job. Others may worry about being left behind, question whether AI-generated work can be
                    trusted, or simply avoid using the tools altogether. Treating all of these reactions as “resistance”
                    misses the reason behind them. Leading AI Change Management helps leaders identify what is actually
                    holding a team back, assess its readiness, and choose a response based on the problem rather than
                    applying the same change approach to everyone.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column>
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
                          loading="eager"
                          fetchPriority="high"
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
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                        <Column>
                          <TextBlock>
                            <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                              <Column>
                                <TextBlock>
                                  <div className="block-element_wrapper">
                                    <div className="block-column_container ui-container_for_children">
                                      <div className="block-ui-column_text block-content_element block-sortable">
                                        <div className="block-element_wrapper clearfix">
                                          <div className="block-ui-param_value content textarea_html">
                                            <p>
                                              Managers and change leads are responsible for driving AI adoption through
                                              a team that isn’t fully on board yet.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </TextBlock>
                              </Column>
                            </div>
                          </TextBlock>
                        </Column>
                      </div>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-62c98fd section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What participants can do by the end</h2>
                  </SectionTitle>
                  <Divider light />
                  <TextBlock>
                    <p className="tw:text-white!">
                      Describe the specific change dynamics AI adoption introduces, resistance types, adoption patterns,
                      and workforce impact, in a GCC organizational context. Apply a structured AI change readiness
                      assessment to identify adoption risks, capability gaps, and resistance sources within a team.
                      Diagnose the root causes of resistance to AI adoption in a GCC workplace scenario, distinguishing
                      fear-based, skills-based, and culture-based resistance. Examine AI change communication strategies
                      across three channels and identify which is most effective for a given GCC audience. Build a
                      60-day AI adoption roadmap for one team function, incorporating readiness findings, communication
                      strategy, and capability-building steps.
                    </p>
                  </TextBlock>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-546a6aa section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">How the three days build</h2>
                    </SectionTitle>
                    <Divider light />
                    <TextBlock>
                      <p className="tw:text-white!">
                        Day one covers what makes AI Change genuinely different, pace, ambiguity, job displacement fear,
                        patterns of AI adoption resistance specific to GCC workplaces, then runs a four-dimension
                        readiness assessment, awareness, skills, culture, infrastructure, before diagnosing which of
                        three resistance types, fear-based, skills-based, culture-based, a specific team is actually
                        showing and matching the right intervention to each. Day two covers communication strategy
                        across leadership, peer, and digital channels, crafting messages that address resistance without
                        creating panic, then moves into building AI change champions, who should take the role, how to
                        brief and support them, and how to measure whether they’re actually working. Day three is the
                        roadmap itself, using readiness, resistance, and communication findings to build a 60-day plan
                        structured around awareness, skills, pilot, and review, ending with how to present it to
                        leadership for buy-in.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          This is change management built for the specific fears AI adoption creates, not a generic
                          template with “AI” added to it.
                        </strong>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-19.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Leading AI Change Management"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why this matters specifically for AI rollouts:</h2>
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
                        a change program built for a system migration or a policy update doesn’t map cleanly onto AI
                        adoption, because AI adoption uniquely triggers job security fears that a new expense system
                        never will, and a manager who treats that resistance as generic pushback typically picks the
                        wrong intervention and loses the team’s trust. This program gives change leads a diagnosis-first
                        approach, so the intervention actually matches the resistance instead of guessing and hoping
                        engagement improves.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Leading AI Change Management."}
          links={[{ href: "/trainingprograms/lead-the-change/", label: "Lead the Change Training" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CoursePromptEngineering() {
  return (
    <PageFrame
      title="Prompt Engineering"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20918 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-intermediate-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-a62560d site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        Prompt Engineering: The Skill That Makes Every Other AI Program Work Better
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Build the practical prompting skills your teams need to get more accurate, useful, and consistent
                    results from AI. Two people can type the same request into the same AI tool and get wildly different
                    quality back, and the difference almost never comes down to the tool, it comes down to the prompt.
                    Prompt Engineering treats that gap as a learnable skill with a defined structure, not an intuition
                    some people happen to have, and gives participants six distinct techniques to reach for depending on
                    the task, instead of one generic list of 'tips' that stops working the moment the task changes.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! section-row-o-content-middle section-row-flex design-f46b441">
          <Column>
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
                          loading="eager"
                          fetchPriority="high"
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
                      Who
                    </h4>
                    <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-[15px]! design-9dbdf06 align-left tw:text-[20px]! tw:[color:var(--site-primary-color)]!">
                      <strong>Should Attend</strong>
                    </h4>
                    <TextBlock>
                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                        <Column>
                          <TextBlock>
                            <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                              <Column>
                                <TextBlock>
                                  <div className="block-element_wrapper">
                                    <div className="block-column_container ui-container_for_children">
                                      <div className="block-ui-column_text block-content_element block-sortable">
                                        <div className="block-element_wrapper clearfix">
                                          <div className="block-ui-param_value content textarea_html">
                                            <p>
                                              Professionals who already use AI regularly and want outputs that are
                                              reliably good, not a matter of luck.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="ui-controls ui-control-column ui-controls-visible bottom-controls" />
                                </TextBlock>
                              </Column>
                            </div>
                          </TextBlock>
                        </Column>
                      </div>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-f6110cc section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0!">
              <div className="bgBlurRed column col-lg-6 design-dca087c">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">What participants can do by the end</h2>
                  </SectionTitle>
                  <Divider light />
                  <TextBlock>
                    <p className="tw:text-white!">
                      Identify the structural components of an effective prompt, instruction, context, role, examples,
                      output format, and constraints, and explain how each one changes output quality. Apply six prompt
                      engineering patterns, zero-shot, few-shot, chain-of-thought, role-based, template-based, and
                      iterative, to produce professional AI outputs for defined tasks. Build a reusable prompt template
                      for one of their own recurring tasks, with a quality review step built in. Use few-shot prompting
                      to guide AI output style, format, and terminology for a GCC business communication context.
                      Improve an initial AI output through at least three targeted follow-up prompts to meet a defined
                      quality standard.
                    </p>
                  </TextBlock>
                </div>
              </div>
              <Column className="col-lg-6 tw:pt-[120px]! tw:pb-[120px]!" />
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-9a367ac section-row-has-fill section-row-no-padding design-f46b441"
        >
          <div className="m-bg-0 column col-lg-12 tw:mt-0! tw:mr-0! tw:mb-0! tw:ml-0! tw:pt-0! tw:pr-0! tw:pb-0! tw:pl-0!">
            <div className="column-content column-inner">
              <div className="section-row layout-row inner-row row m-bg-0 tw:m-0! tw:p-0!">
                <Column className="col-md-6" />
                <div className="bgBlur column col-lg-6 design-ff4af61">
                  <div className="column-content column-inner">
                    <SectionTitle>
                      <h2 className="tw:[color:var(--site-light-color)]!">How the three days build</h2>
                    </SectionTitle>
                    <Divider light />
                    <TextBlock>
                      <p className="tw:text-white!">
                        Day one breaks down what a prompt actually communicates to an AI system, signal, context, and
                        constraint, walks through all six structural components with before-and-after examples, then
                        covers zero-shot, few-shot, and chain-of-thought patterns before moving into role-based and
                        template prompting for repeatable, consistent outputs. Day two is GCC-specific, designing
                        few-shot examples that guide AI toward the right Arabic terminology, cultural tone, and
                        professional register, then covering iterative refinement, narrowing, specifying, constraining,
                        expanding, and how to know when an output is actually good enough to stop iterating. Day three
                        has participants build a personal prompt library for their own role, learn how to share it as a
                        team resource, and cover how to keep prompts working as the underlying AI tools continue to
                        update.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          By the end, “the AI didn’t understand what I meant” stops being an explanation participants
                          reach for.
                        </strong>
                      </p>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-13.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Prompt Engineering"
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
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Why this matters before anything else:</h2>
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
                        Prompt engineering isn’t a standalone skill, it’s the multiplier underneath every
                        function-specific AI program in this catalog, an HR professional screening CVs, a marketing team
                        drafting bilingual campaigns, and an analyst querying a dataset all depend on the same
                        underlying prompting discipline to get reliable output. Participants who complete this program
                        get noticeably more out of every AI tool they touch afterward, because they’ve stopped treating
                        the prompt as an afterthought and started treating it as the actual lever they’re pulling.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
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
