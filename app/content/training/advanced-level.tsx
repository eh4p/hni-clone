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

export function CourseAiChampionMasterclass() {
  return (
    <PageFrame
      title="AI Champion Masterclass"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20952 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-advanced-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-9439349 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">AI Champion Masterclass: A Defined Role, Not an Informal Favor</h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Most organizations already have an unofficial "AI person" colleagues go to for help, and that
                    informal arrangement burns out fast because the role has no boundaries, no structure, and no way to
                    measure whether it's actually working. AI Champion Masterclass turns that informal habit into a
                    defined role, with clear boundaries against IT support and line management, a real peer-coaching
                    structure, and adoption metrics that tell a champion when something is working and when it's time to
                    escalate.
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
                            <p>Employees selected or volunteering to lead peer AI adoption within their function.</p>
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
          className="section-row layout-row row top-row bgCover design-46e819e section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify the core responsibilities and boundaries of the AI Champion role, advocacy, peer
                      coaching, adoption tracking, and escalation. Apply a peer-coaching structure to guide a colleague
                      through their first AI-assisted task, addressing hesitation, skill gaps, and tool selection.
                      Examine adoption blockers in a peer’s specific role, fear-based, skills-based, workflow-based, and
                      select the intervention appropriate to the blocker type. Evaluate the health of an AI adoption
                      effort within their function using defined adoption indicators, usage, output quality, sentiment,
                      and identify when escalation to leadership is warranted. Build a 90-day AI Champion action plan
                      for their function, specifying coaching cadence, community-building activities, and success
                      metrics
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
          className="section-row layout-row row top-row bgCover design-5f9cecb section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one defines what a champion actually does day to day, advocacy, first-line support, a
                        feedback loop to leadership, and how the role differs from IT support, governance, and line
                        management, then covers the credibility factors that earn peer trust, the AI fluency baseline a
                        champion needs before coaching others, and diagnosing three blocker types, fear-based,
                        skills-based, workflow-based, before a colleague even asks for help. Day two is entirely
                        practical, a coaching conversation structure for a colleague’s first AI task, the difference
                        between coaching and rescuing, guiding without doing the task for them, running a full peer
                        coaching session end to end, then planning a lunch-and-learn or micro-demo session and building
                        a peer community around AI use without creating comparison pressure. Day three covers adoption
                        health indicators, usage frequency, output quality, sentiment, distinguishing genuine adoption
                        from compliance theatre, and knowing when to escalate a stalled effort, before building a 90-day
                        champion plan with coaching cadence, community touchpoints, and success metrics.
                      </p>
                      <p className="tw:text-white!">
                        <strong>Participants leave as a supported, bounded role, not an unofficial help desk.</strong>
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-8.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI Champion Masterclass"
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
                        Rolling out function-specific AI training, for HR, for finance, for marketing, onto a workforce
                        with wildly uneven AI literacy means half the room is lost before the department content even
                        starts. Organizations that run AI For Everyone first see faster completion and stronger
                        engagement in every program that follows, because participants arrive already comfortable
                        opening the tool, already primed to ask the right questions, and already aware of the boundaries
                        their organization expects. It’s the cheapest, fastest way to raise an entire workforce’s AI
                        floor at once, rather than leaving adoption to whichever employees happened to experiment on
                        their own.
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

export function CourseAiInBigDataAnalytics() {
  return (
    <PageFrame
      title="AI in Big Data Analytics"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20947 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-advanced-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-5b59f18 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        AI in Big Data Analytics: Building Pipelines That Meet GCC Data Requirements
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Machine learning applied to GCC business data carries constraints most generic data science training
                    ignores entirely, data localization requirements, TDRA and SDAIA compliance obligations, and
                    sector-specific data sensitivities that shape architecture decisions from the first stage of the
                    pipeline, not as an afterthought. AI in Big Data Analytics is built around the full pipeline with
                    those regulatory constraints embedded at every stage, from ingestion through to the final
                    architecture recommendation.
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
                            <p>
                              Data professionals and analytics leads building or overseeing machine learning-driven
                              analytics pipelines in a regulated GCC environment.
                            </p>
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
          className="section-row layout-row row top-row bgCover design-2ea066c section-row-has-fill section-row-no-padding design-f46b441"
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
                      Describe the AI-powered big data analytics pipeline: ingestion, processing, modelling, and
                      visualization, and identify the GCC regulatory constraints at each stage. Apply machine learning
                      techniques to a structured GCC dataset to identify patterns, segment populations, or forecast
                      outcomes. Analyze the quality, completeness, and bias of a GCC analytics dataset before using it
                      to train or inform an AI model. Validate the outputs of an AI analytics model using held-out data,
                      cross-validation, and stakeholder-defined accuracy thresholds. Recommend an AI analytics
                      architecture for a GCC data use case, justifying model selection, pipeline design, and governance
                      controls.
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
          className="section-row layout-row row top-row bgCover design-c274bda section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one covers big data pipeline stages and where machine learning adds value at each one, the
                        GCC data landscape specifically, data localization, TDRA and SDAIA requirements, and
                        sector-specific datasets, then works through data quality dimensions, completeness, accuracy,
                        consistency, timeliness, and common GCC data problems, before AI-assisted exploratory data
                        analysis for pattern detection and hypothesis generation. Day two applies supervised,
                        unsupervised, and time-series machine learning to real GCC business problems, churn prediction,
                        fraud detection, demand forecasting, then covers validation methods, train and test splits,
                        cross-validation, held-out sets, how to set accuracy thresholds with stakeholders, and where
                        bias enters GCC analytics through demographic representation, proxy variables, and feedback
                        loops. Day three covers architecture decisions, cloud versus on-premise, batch versus real-time,
                        and GCC data sovereignty implications; how to translate model outputs into decisions a board can
                        act on, and finishes with a one-page architecture recommendation for a real GCC analytics use
                        case, peer-reviewed and ready to implement.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          This is machine learning training that treats GCC compliance as a design constraint, not a
                          footnote.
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-11.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI in Big Data Analytics"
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
                <h2>Why this matters specifically for GCC data teams:</h2>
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
                        An analytics architecture designed without data localization and sovereignty requirements in
                        mind often works perfectly in a proof of concept and then has to be substantially rebuilt before
                        it can go into production in a regulated GCC environment. Teams that build these constraints in
                        from the ingestion stage avoid that costly rework entirely. This program exists so machine
                        learning capability and GCC regulatory reality are designed together, not reconciled after the
                        fact.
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

export function CourseAiRiskBiasModelGovernance() {
  return (
    <PageFrame
      title="AI Risk, Bias &amp; Model Governance"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20950 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-advanced-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-3736a4c site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        AI Risk, Bias &amp; Model Governance: Oversight That Satisfies a GCC Regulator
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    An AI model that performs well in testing can still fail a regulator's audit if the institution
                    can't demonstrate how bias was assessed, how risk was tiered, or how the model is monitored after
                    deployment, and that documentation gap is where GCC financial institutions most often get caught
                    out. AI Risk, Bias &amp; Model Governance is built specifically for that oversight layer, mapping
                    bias sources and model risk directly to CBUAE, SAMA, and SDAIA expectations rather than teaching
                    governance as a generic best-practice framework.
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
                            <p>
                              Risk, compliance, and governance professionals responsible for AI oversight in regulated
                              GCC institutions.{" "}
                            </p>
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
          className="section-row layout-row row top-row bgCover design-2488238 section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify the sources of bias in AI systems, data, algorithmic, and deployment bias, and map each
                      to a GCC regulatory risk. Apply a bias detection methodology to a model output and document the
                      source, type, and potential impact of identified bias. Analyze an AI model’s risk profile using a
                      structured model risk assessment framework appropriate for GCC regulated industries. Assess the
                      governance model of an existing AI deployment against CBUAE, SAMA, or SDAIA guidance and identify
                      compliance gaps. Recommend a model governance policy for an AI system, justifying oversight
                      controls, audit schedule, and remediation process.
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
          className="section-row layout-row row top-row bgCover design-53c50d8 section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one covers data bias, selection, historical, representation, algorithmic bias in model
                        architecture and training choices, and deployment bias from context, then moves into bias
                        detection methods, statistical parity, equal opportunity, individual fairness, available
                        tooling, and documenting findings for GCC regulatory reporting, before covering a model risk
                        taxonomy, accuracy, robustness, drift, interpretability, adapted for GCC financial institutions.
                        Day two covers CBUAE AI and machine learning risk management guidance in detail, how SAMA,
                        SDAIA, and TDRA frameworks compare across GCC jurisdictions, then assesses governance models
                        across three types, centralized, federated, and embedded, using a six-dimension scoring
                        framework, and covers incident classification and response protocols for AI failures,
                        performance degradation, bias amplification, and adversarial attack. Day three covers
                        independent model validation, challenger models, shadow deployment, ongoing drift and
                        performance monitoring, then has participants design a full governance policy, scope, risk
                        tiering, validation, monitoring, audit, remediation, and build an implementation roadmap with
                        quick wins and 90-day priorities.
                      </p>
                      <p className="tw:text-white!">
                        Participants leave with a policy document, not just an understanding of what governance should
                        look like.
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-10.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI Risk, Bias &amp; Model Governance"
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
                        a model that performs well but has no documented bias assessment, risk tier, or monitoring
                        schedule doesn’t pass a CBUAE, SAMA, or SDAIA review just because its accuracy is high,
                        examiners are asking about process and documentation as much as outcomes. Institutions that
                        build governance policy alongside model development, rather than retrofitting it before an
                        audit, move through regulatory review with far less friction. This program exists to close that
                        documentation gap before a regulator finds it first.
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

export function CourseAiStrategyForBoardsCSuite() {
  return (
    <PageFrame
      title="AI Strategy for Boards &amp; C-Suite"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20943 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-advanced-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-1699880 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        AI Strategy for Boards &amp; C-Suite: The Questions a Board Actually Has to Answer
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Boards and C-suite executives don't need to learn how to prompt an AI tool, they need to be able to
                    evaluate a multi-million-dirham AI investment proposal, judge whether a governance model is actually
                    adequate, and defend an AI strategy decision under stakeholder scrutiny. AI Strategy for Boards
                    &amp; C-Suite is built entirely at that altitude, the strategic and governance decisions a board is
                    actually asked to make, not an operational tool tutorial repackaged for a senior audience.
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
                                  <p>
                                    Board members and C-suite executives evaluating or overseeing AI investment and
                                    governance{" "}
                                  </p>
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
          className="section-row layout-row row top-row bgCover design-b73524a section-row-has-fill section-row-no-padding design-f46b441"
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
                      Describe the strategic impact of AI on business models, competitive positioning, and workforce
                      requirements in GCC industries. Assess an organization’s AI strategic readiness across four
                      dimensions: data, talent, governance, and infrastructure. Evaluate AI investment proposals against
                      risk-adjusted return, governance compliance, and strategic alignment criteria before board
                      approval. Judge whether a proposed AI governance model adequately addresses accountability,
                      transparency, regulatory compliance, and reputational risk. Recommend a prioritized AI strategy
                      for one business function, justifying the investment rationale and risk mitigation approach to a
                      board.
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
          className="section-row layout-row row top-row bgCover design-6d33989 section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one covers how AI is reshaping competitive advantage across GCC industries, the difference
                        between strategic value and strategic risk that boards specifically need to understand, then
                        runs a four-dimension strategic readiness assessment, benchmarks where the participant’s sector
                        sits on the readiness curve, and works through what a board-quality AI business case actually
                        has to include, including risk-adjusted return calculation for regulated GCC sectors. Day two
                        covers AI governance from the board’s perspective specifically, not the IT team’s, GCC
                        regulatory expectations from TDRA, SDAIA, and CBUAE at board-level obligation, and what
                        AI-driven workforce change means for Emiratization and Saudi Vision 2030 targets. Day three has
                        participants build a board-ready AI strategy brief with four required components, practice
                        presenting investment and governance decisions under stakeholder scrutiny, and commit to
                        30-60-90-day board priorities.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          Participants leave with a brief they could put in front of their own board tomorrow.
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
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover tw:bg-[rgba(166,35,103,0.8)]! tw:bg-[rgb(166,35,103)]! no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-35559a2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                width={1254}
                                height={1254}
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-7.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI Strategy for Boards &amp; C-Suite"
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
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseBpmn20ForProcessAutomation() {
  return (
    <PageFrame
      title="BPMN 2.0 for Process Automation"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20945 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-advanced-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-a0ca5ac site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        BPMN 2.0 for Process Automation: Notation That Actually Survives Automation
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    A BPMN diagram that looks correct on screen often falls apart the moment it meets automation,
                    missing exception handling, ambiguous gateway logic, and task assignments that don't map cleanly to
                    RPA, BPM, or AI automation tooling. BPMN 2.0 for Process Automation is built for that gap
                    specifically, teaching participants not just to draw correct notation, but to review a process model
                    for automation-readiness before it's handed to an implementation team.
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
                            <div className="block-element_wrapper">
                              <div className="block-column_container ui-container_for_children">
                                <div className="block-ui-column_text block-content_element block-sortable">
                                  <div className="block-element_wrapper clearfix">
                                    <div className="block-ui-param_value content textarea_html">
                                      <p>
                                        Process owners, automation leads, and business analysts designing or reviewing
                                        automated workflows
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
                  </div>
                </div>
              </div>
            </Carousel>
          </Column>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-f1ae0d7 section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify the core BPMN 2.0 notation elements, events, tasks, gateways, pools, and lanes, and apply
                      correct notation to a given process description. Apply BPMN 2.0 to model a complex, multi-lane
                      business process including exception handling, parallel flows, and boundary events. Examine a BPMN
                      process model for correctness errors, automation readiness gaps, and missing exception handling
                      using a structured review checklist. Critique the automation design decisions embedded in a BPMN
                      model, task assignment, subprocess use, and event handling, against RPA and BPM platform
                      requirements. Recommend improvements to a flawed BPMN process model, justifying changes against
                      automation efficiency, exception handling, and GCC compliance requirements.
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
          className="section-row layout-row row top-row bgCover design-48b0b7d section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one covers core BPMN elements, events, tasks, and the three gateway types, how pools and
                        lanes represent organizational boundaries, and which notation choices actually affect
                        implementation, before modelling multi-lane processes with cross-functional handoffs, boundary
                        events, error events, compensation, and reusable subprocess patterns, then reviewing models
                        against syntactic, semantic, and pragmatic correctness criteria using a ten-point quality
                        checklist built from common GCC process automation errors. Day two covers automation decision
                        points, which tasks to automate, augment, or keep human, and how RPA, BPM, and AI automation
                        each map to different BPMN task types, then moves into critiquing automation design quality,
                        efficiency, exception handling, compliance, gateway logic against reality, and testing models
                        for path coverage and exception scenario validation. Day three synthesizes review and critique
                        findings into a formal recommendation, addresses GCC compliance considerations for automated
                        process models, and covers presenting the improved model to both business and technical
                        stakeholders.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          Participants leave able to catch automation failures on paper, before they become production
                          incidents.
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-12.webp"
                                className="ui-single_image-img attachment-full"
                                alt="BPMN 2.0 for Process Automation"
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
                <h2>Why this matters specifically for automation projects</h2>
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
                        an ambiguous gateway or a missing exception path costs almost nothing to fix on a BPMN diagram,
                        and considerably more once it’s been built into an RPA bot or a live BPM deployment handling
                        real transactions. Organizations that review models against a structured checklist before
                        implementation catch these gaps at the cheapest possible point in the project. This program
                        exists so BPMN stops being a documentation exercise and starts being the quality gate automation
                        projects actually need.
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
          intro={"Programs that pair well with BPMN 2.0 for Process Automation."}
          links={[{ href: "/trainingprograms/process-management/", label: "Business Process Management Course" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
