import { Column, ContainerRow, SectionTitle, Divider, ClientQuote } from "@/app/components/Sections";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import { RelatedPrograms, ProgramBreadcrumb } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function SignatureFreshGraduatesDevelopment() {
  return (
    <PageFrame
      title="Fresh Graduates Development"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-8349 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-534c947 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Fresh Graduates Development</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Turn capable managers into leaders your organization can rely on, through a structured blend of
                    digital learning, live workshops, and hands-on practice.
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
              </div>
            </Column>
          </ContainerRow>
        </div>
        <Reveal
          as="div"
          className="section-row layout-row row top-row design-3f35485 site_stretch_css stretch_row_css section-row-has-fill design-f46b441"
          data-appear-animation="fadeInDown"
        >
          <Column className="col-md-6">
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
                          width={1162}
                          height={1353}
                          src="/media/2025/06/Fresh-Graduates-Development-3.png"
                          className="ui-single_image-img attachment-full"
                          alt="Fresh Graduates Development"
                          sizes="(max-width: 1162px) 100vw, 1162px"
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
                        width={1632}
                        height={2464}
                        src="/media/2025/06/Fresh-Graduates-Development-2.png"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 1632px) 100vw, 1632px"
                      />
                    </div>
                  </div>
                </Reveal>
              </Column>
            </div>
          </Column>
          <Column className="col-md-6">
            <SectionTitle>
              <h2>ABC Success</h2>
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
                      <strong>Guiding National Fresh Graduates Towards Professional and Personal Success.</strong>
                    </p>
                    <p>
                      The program offers essential and elective modules, on-the-job assignments, coaching support, and a
                      graduation program. The curriculum is customized based on individual career paths within the
                      organization, with an emphasis on interactivity and gamification.
                      <br /> Participants will learn about their personality styles, emotional intelligence,
                      organizational behavior, creative problem-solving techniques, conflict resolution skills, time
                      management, and team performance abilities.
                    </p>
                  </div>
                </div>
              </Column>
            </Reveal>
          </Column>
        </Reveal>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of Fresh Graduates Development."}
          links={[{ href: "/trainingprograms/the-digital-savvy/", label: "Digital Skills Course" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function SignatureLeadershipDevelopment() {
  return (
    <PageFrame
      title="Leadership Development"
      breadcrumbs={<ProgramBreadcrumb signature />}
      boxed
      article="post-8205 signatureprograms type-signatureprograms format-standard has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-2f8c196 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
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
                      <h1 className="tw:text-white!">Leadership Development</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Turn capable managers into leaders your organization can rely on, through a structured blend of
                    digital learning, live workshops, and hands-on practice.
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
              </div>
            </Column>
          </ContainerRow>
        </div>
        <Reveal
          as="div"
          className="section-row layout-row row top-row design-3f35485 site_stretch_css stretch_row_css section-row-has-fill design-f46b441"
          data-appear-animation="fadeInDown"
        >
          <Column className="col-md-6">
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
                          width={1162}
                          height={1353}
                          src="/media/2025/06/Leadership-Development-1-1.png"
                          className="ui-single_image-img attachment-full"
                          alt="Leadership Development"
                          sizes="(max-width: 1162px) 100vw, 1162px"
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
                        width={1038}
                        height={1516}
                        src="/media/2025/06/Leadership-Development-1.png"
                        className="ui-single_image-img attachment-full"
                        alt="Leadership Development"
                        sizes="(max-width: 1038px) 100vw, 1038px"
                      />
                    </div>
                  </div>
                </Reveal>
              </Column>
            </div>
          </Column>
          <Column className="col-md-6">
            <SectionTitle>
              <h2>Leading Self, Leading Others: Your Path to Success.</h2>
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
                      <span className="tw:text-[#333333]!">
                        HNI’s leadership development track, 2Lead, is the ultimate solution for middle management and
                        aspiring leaders. Our blended approach combines e-learning modules, in-person training, VR-based
                        activities, and accelerated techniques to provide a comprehensive roadmap for leaders to
                        effectively lead themselves and their teams, manage the business, and align with corporate
                        objectives in daily operations. Our design methodology ensures all learning pillars are
                        effectively implemented.
                      </span>
                    </p>
                  </div>
                </div>
              </Column>
            </Reveal>
          </Column>
        </Reveal>
        <RelatedPrograms
          title="Related Training Programs"
          intro={"A shorter program that goes deeper into one part of the Leadership Development track."}
          links={[{ href: "/trainingprograms/resilient-leader/", label: "Resilient Leadership" }]}
        />
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
