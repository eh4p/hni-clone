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
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import { ProgramBreadcrumb } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function CourseAiForEveryone() {
  return (
    <PageFrame
      title="AI For Everyone"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20882 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-basic-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-673e8ed site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">AI For Everyone: The Starting Point for Every GCC Workforce</h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Close the AI confidence gap with a hands-on program that gives every employee the knowledge they
                    need to use AI responsibly. Most organizations don't have an AI adoption problem, they have an AI
                    confidence problem. Some employees already use ChatGPT daily, others have never opened it, and that
                    gap slows down every rollout that follows. AI For Everyone closes that gap in three days, with no
                    coding, no technical jargon, and no assumption that participants have touched an AI tool before. It
                    exists because before any department can build function-specific AI skills, every employee needs the
                    same baseline: knowing what AI actually is, what it can be trusted with, and what it can't.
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
                              Any employee, at any level, who is new to AI or uses it inconsistently, from frontline
                              staff to office managers across UAE and KSA workplaces.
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
          className="section-row layout-row row top-row bgCover design-93e6570 section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify what AI is in plain language and name three ways it already affects their daily work. Use
                      AI tools to draft, summarize, and translate real work tasks, producing outputs they can apply
                      immediately, not just examples from a slide. Apply a simple 3-question check: is this appropriate,
                      is this accurate, is this safe to share, before trusting or forwarding any AI output. Tell the
                      difference between tasks where AI genuinely helps and tasks where human judgement has to lead.
                      Produce a bilingual Arabic and English output relevant to their own GCC role.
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
          className="section-row layout-row row top-row bgCover design-4cab233 section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one strips away the jargon: what AI is without the maths, the AI tools employees already use
                        without realizing it, and their first hands-on prompts in ChatGPT, Copilot, or Gemini. Day two
                        moves into the workplace itself: what their organization’s AI rules actually allow, what data
                        should never go into a public AI tool, and how to translate and check bilingual Arabic and
                        English content without losing accuracy. Day three is personal: mapping exactly where AI helps
                        in their specific role and where it wastes more time than it saves, ending with a written plan
                        naming three tasks to try that week.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          This is the program every other AI program at HNI assumes participants have already completed,
                          the shared foundation that makes department-specific training land faster and stick longer.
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-5.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI For Everyone"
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

export function CourseAiForLeaders() {
  return (
    <PageFrame
      title="AI For Leaders"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20906 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-basic-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-673e8ed site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        AI For Leaders: Making the Adoption Calls a Team Actually Needs
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Build the leadership capability needed to make confident AI decisions, align teams, and move from
                    experimentation to practical adoption. A team lead doesn't need to become the most skilled AI user
                    on the team. They need to know which AI use cases are safe to greenlight, which ones need a second
                    look, and where their team actually stands before investing in a bigger rollout. AI For Leaders is
                    built for exactly that decision layer, not another hands-on tool tutorial, but a program that gives
                    managers and department leads a defensible way to screen, prioritize, and plan AI adoption for the
                    people who report to them.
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
                                        People managers and department leaders making AI adoption decisions for a team,
                                        not only using AI themselves.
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
          className="section-row layout-row row top-row bgCover design-146d56e section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify the core AI application categories, language models, predictive analytics, and
                      automation, and map one relevant GCC example to each. Use a structured prompt framework to produce
                      AI-assisted briefings and decision summaries in a realistic leadership scenario. Distinguish
                      high-risk from low-risk AI use cases in a GCC environment using an ethical screening checklist
                      rather than gut instinct. Apply an AI readiness self-assessment to identify two priority adoption
                      areas within their own team. Build a 30-day AI experimentation plan for one leadership function
                      using a guided template.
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
          className="section-row layout-row row top-row bgCover design-1c51066 section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one covers what AI can and cannot responsibly do in a leadership context, GCC government and
                        corporate adoption examples worth learning from, structured prompting for executive briefings,
                        and the UAE AI Ethics Principles from TDRA alongside Saudi SDAIA governance guidance for
                        screening high-risk use cases. Day two turns to the participant’s own team, running a
                        four-dimension AI readiness self-assessment, prioritizing use cases by impact and feasibility,
                        and working through what actually changes for a leader once their team starts using AI day to
                        day, including guardrails and accountability for AI-assisted outputs. Day three is building the
                        plan itself, selecting one leadership function, defining success metrics and checkpoints, and
                        finishing with a peer-reviewed 30-day AI experimentation plan ready to run.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          Leaders leave with a plan they can defend to their own leadership, not just an opinion about
                          AI.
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-5.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI For Everyone"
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
                        When a team lead doesn’t have a structured way to evaluate AI use cases, adoption either stalls
                        out of caution or moves too fast into genuinely risky territory; both outcomes are expensive.
                        This program gives leaders a shared vocabulary and a repeatable screening process, so decisions
                        about what their team can and can’t do with AI stop being made ad hoc, one request at a time,
                        and start being made against a consistent standard the leader can explain and defend upward, and
                        repeat consistently as new requests come in.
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
          className="section-row layout-row row top-row tw:m-0! tw:p-0! site_stretch_css stretch_row_content_no_spaces_css section-row-no-padding design-f46b441"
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

export function CourseAiForProductivity() {
  return (
    <PageFrame
      title="AI for Productivity"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20896 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-basic-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-9a6e802 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        AI for Productivity: Turning Everyday AI Tools Into Measurable Time Saved
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Help your teams use AI tools more effectively to streamline daily tasks, reduce wasted time, and
                    improve workplace productivity. Giving an employee access to Microsoft Copilot doesn't make them
                    productive with it, most people use less than a fraction of what these tools can actually do, and
                    default to the same three or four prompts regardless of the task in front of them. AI for
                    Productivity is built around the tasks that eat the most time in a typical GCC office role:
                    summarizing long documents, drafting communications, and producing structured reports, and teaches a
                    repeatable method for getting consistently better results rather than relying on trial and error.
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
                                      <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
                                        <Column>
                                          <TextBlock>
                                            <p>
                                              Any employee, at any level, who is new to AI or uses it inconsistently,
                                              from frontline staff to office managers across UAE and KSA workplaces.
                                            </p>
                                          </TextBlock>
                                        </Column>
                                      </div>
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
          className="section-row layout-row row top-row bgCover design-9934bb9 section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify five AI tools relevant to their specific role, covering text, image, and data AI, and
                      describe a real use case for each one. Operate Microsoft Copilot plus at least one additional AI
                      tool to summarize a document, draft a communication, and generate a structured report from
                      scratch. Apply a four-part prompt structure, context, instruction, format, and constraint, to
                      noticeably improve output quality on a task they actually do. Examine an AI-generated output for
                      accuracy, bias, and compliance with workplace standards using a verification checklist before it
                      goes anywhere near a colleague or a client.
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
          className="section-row layout-row row top-row bgCover design-7a22f88 section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one maps the AI productivity landscape specific to GCC offices, which tools exist, how fast
                        adoption is moving by sector, and which five tools matter most for the participant’s own role,
                        before moving into hands-on summarizing, drafting, and reporting with direct before-and-after
                        comparisons against traditional approaches. Day two is quality control: recognizing AI
                        hallucinations, bias, and outdated information, running outputs through a five-question
                        verification checklist, and applying UAE and KSA ethical use guidelines to decide which tasks
                        are actually appropriate for AI assistance. Day three closes with each participant selecting
                        three tasks in their own role, building an integration plan covering tools, prompts,
                        verification, and ethics, and committing to it with peer accountability.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          The result is not general AI awareness; it’s a specific, personal productivity plan
                          participants start using the same week.
                          <br />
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-4.webp"
                                className="ui-single_image-img attachment-full"
                                alt="AI for Productivity"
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
                        Productivity gains from AI tools that rarely show up in adoption statistics alone, a license
                        count going up doesn’t mean output is actually improving. What moves the needle is employees who
                        know exactly which of their recurring tasks to hand to AI, how to prompt for a usable first
                        draft instead of a generic one, and how to check that draft before it goes out. Teams that
                        complete this program report spending less time re-doing AI output from scratch, because the
                        quality problem gets solved at the prompting stage instead of the editing stage.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseAiSkillsForBusiness() {
  return (
    <PageFrame
      title="AI Skills for Business"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20901 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-basic-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-4892426 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">AI Skills for Business: From AI Draft to Business-Ready Output</h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Help your workforce move beyond AI-generated drafts to producing polished, accurate, and
                    business-ready work. The gap between 'AI wrote something' and 'this is ready to be sent to a client
                    or executive' is where most AI-assisted business writing fails, drafts come back too generic,
                    wrongly toned, or simply inaccurate, and employees either over-edit everything or under-check
                    nothing. AI Skills for Business is built specifically around four outputs business professionals
                    produce constantly, executive summaries, professional emails, meeting minutes, and status reports,
                    and trains participants to get from AI draft to send-ready fast, without losing accuracy or
                    professional tone.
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
                                        Business professionals responsible for regular written communication, reporting,
                                        and research-driven presentations.{" "}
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
          className="section-row layout-row row top-row bgCover design-894907c section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify the most useful AI tools across text, data, presentation, and image AI for common
                      business functions. Generate executive summaries, professional emails, meeting minutes, and
                      structured status reports with AI, then edit them for professional tone and cultural fit in a GCC
                      business context. Apply prompt engineering basics, context, task, format, and constraint, to
                      sharply improve AI output quality for a defined business task. Apply a four-point quality check,
                      covering accuracy, tone, relevance, and safety, before sharing any AI-generated content with a
                      stakeholder. Run a full AI-assisted research and presentation task, from a written brief through
                      to a first-draft presentation, using a documented workflow.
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
          className="section-row layout-row row top-row bgCover design-e765d59 section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one builds the toolkit, matching AI tools to specific business tasks, generating business
                        communications with AI, and learning the prompt structure that consistently produces better
                        business results while avoiding the formality and cultural-fit errors that make AI writing sound
                        generic. Day two is a checking day: running every output through a four-point quality check and
                        reviewing common AI failure patterns specific to GCC professional contexts, before moving into
                        AI-assisted research, structuring information, and generating a presentation from brief to draft
                        deck. Day three turns the week into a personal workflow: three business tasks selected for AI
                        integration, a documented tool-plus-prompt-plus-check process, and peer accountability to follow
                        through.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          Participants leave with communication that reads as professional first, AI-assisted second.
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
                                className="ui-single_image-img"
                                src="/media/2026/08/7678-1-30-5-12-23-600x600.webp"
                                width={600}
                                height={600}
                                alt="AI Skills for Business"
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
                        A single poorly-toned AI-drafted email to a client, or a status report that misses a critical
                        caveat, costs more credibility than the time saved by drafting it with AI in the first place.
                        This program exists to make sure that trade never happens, participants aren’t just faster at
                        producing business documents, they’ve internalized a checking habit that catches tone, accuracy,
                        and relevance problems before a client, executive, or regulator ever sees them. That’s the
                        difference between AI as a writing shortcut and AI as a genuine business communication upgrade,
                        and it’s a difference stakeholders notice quickly
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseIntroToClaude() {
  return (
    <PageFrame
      title="Intro to Claude"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20908 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-basic-level"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-673e8ed site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                        Intro to Claude: The Right Tool When the Document Is the Problem
                      </h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Give your teams a practical way to use Claude for reviewing, analyzing, and working with documents
                    that would otherwise take hours to process. Most AI training treats every AI tool as
                    interchangeable, but the moment a professional needs to analyze a fifty-page policy document, a
                    dense contract, or a multi-report research task, tool choice stops being a preference and starts
                    being the difference between a usable answer and a wasted afternoon. Intro to Claude exists for that
                    specific gap, professionals who regularly work with long or complex documents and need a tool built
                    to hold and reason across that much context, rather than losing track halfway through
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
                                        Professionals who regularly analyze long documents, contracts, policy papers, or
                                        multi-step reports as part of their role.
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
          className="section-row layout-row row top-row bgCover design-5f5d489 section-row-has-fill section-row-no-padding design-f46b441"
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
                      Identify Claude’s core capabilities, extended context, coding, analysis, writing, and reasoning,
                      and explain how they differ from general-purpose AI tools. Use Claude for three professional
                      tasks, long-document analysis, structured reasoning, and multi-step research synthesis. Apply
                      Claude’s prompt structure, role assignment, context setting, and output formatting, to produce
                      noticeably higher-quality outputs than a default query. Use Claude’s extended context window to
                      analyze a document longer than ten pages and produce a structured executive summary. Operate
                      Claude’s project memory, file upload, and conversation continuity features to build a workflow
                      they can reuse without re-explaining context every time.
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
          className="section-row layout-row row top-row bgCover design-e6d0532 section-row-has-fill section-row-no-padding design-f46b441"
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
                        Day one compares Claude against Chat GPT and Gemini in plain language, identifies the GCC use
                        cases where Claude’s strengths matter most, policy analysis, research, and complex documents,
                        then goes hands-on with role assignment and context-setting prompts before uploading and
                        querying a genuinely long document to produce a structured executive summary. Day two covers
                        multi-step research, structuring a complex investigation into stages Claude can work through,
                        and checking Claude’s reasoning to catch and correct errors, before building a repeatable Claude
                        workflow using Projects, file uploads, and conversation continuity across sessions. Day three is
                        entirely about responsible use, what should never go into Claude, confidential data, personal
                        information, IP, how Claude’s data handling actually works, and what GCC organizational policies
                        to check before using it at work.
                      </p>
                      <p className="tw:text-white!">
                        <strong>
                          This is the program for the person whose real bottleneck is documents, not drafting.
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
                                src="/media/2026/08/The-Service-Code-—-Customer-Service-Skills-4-6.webp"
                                className="ui-single_image-img attachment-full"
                                alt="Intro to Claude"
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
                        A general AI tool that loses track of a document’s earlier sections halfway through an analysis
                        doesn’t just produce a slightly worse summary; it produces a confidently wrong one, and the
                        professional reading it often has no way to catch the gap. For roles built around policy review,
                        contract analysis, or multi-report research, that failure mode is expensive in a way it isn’t
                        for a quick email draft. This program exists because the tool matters as much as the prompt when
                        the input is genuinely long and genuinely complex.
                      </p>
                    </div>
                  </div>
                </Column>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
