import { Column, ContainerRow } from "@/app/components/Sections";
import { Sidebar } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/app/components/Reveal";
export function Test() {
  return (
    <>
      <section className="page-top page-header-2">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div>
                <h1 className="page-title">test</h1>
              </div>
              <nav aria-label="breadcrumb" className="breadcrumbs-wrap">
                <ul className="breadcrumb">
                  <li className="home">
                    <Link href="/" title="Go to Home Page">
                      <span>Home</span>
                    </Link>
                    <i className="delimiter"></i>
                  </li>
                  <li aria-current="page">test</li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <main id="main" className="column2 column2-right-sidebar wide clearfix">
        <div className="container-fluid">
          <div className="row main-content-wrap">
            <div className="main-content col-lg-9">
              <div id="content">
                <article className="post-21366 page type-page hentry">
                  <h2 className="entry-title" style={{ display: "none" }}>
                    test
                  </h2>
                  <span className="vcard" style={{ display: "none" }}>
                    <span className="fn">
                      <Link href="/author/heba-hni/" rel="author">
                        mohamed mabrouk
                      </Link>
                    </span>
                  </span>
                  <span className="updated" style={{ display: "none" }}>
                    2026-09-06T09:17:29+00:00
                  </span>
                  <div className="page-content">
                    <div className="sections">
                      <div
                        id="who-we-are"
                        className="section-row layout-row top-row spacing-c1eae53 section-row-has-fill site-inner-container design-f46b441"
                      >
                        <ContainerRow className="align-items-center">
                          <Column className="pe-lg-5 mb-5 mb-lg-0 col-md-12 col-lg-6">
                            <h3
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="100"
                              className="ui-custom_heading ui-do_custom_heading text-color-primary mb-0 design-43bb8bd align-left type-4bd503d"
                            >
                              ABOUT US
                            </h3>
                            <Reveal
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="200"
                              className="ui-custom_heading ui-do_custom_heading mb-3 design-43bb8bd align-left type-1b30d76"
                              as="h2"
                            >
                              Who We Are
                            </Reveal>
                            <Reveal
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="400"
                              className="ui-custom_heading ui-do_custom_heading m-b-md custom-font-lora design-43bb8bd align-left type-031036f"
                              as="p"
                            >
                              Lorem ipsum dolor sit a met, consectetur adipiscing elit morbi imperdiet libero.
                            </Reveal>
                            <Reveal
                              data-appear-animation="fadeInUp"
                              data-appear-animation-delay="600"
                              className="ui-custom_heading ui-do_custom_heading m-b-md design-43bb8bd align-left type-5401f3d"
                              as="p"
                            >
                              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed imperdiet libero id nisi
                              euismod, sed porta est consectetur lorem ipsum dolor sit amet, consectetur adipiscing
                              elit.
                            </Reveal>
                            <div className="ui-btn3-container custom-btn-effect-1 custom-btn-2 mb-0 ui-btn3-left ui-do_btn">
                              <a
                                data-appear-animation="fadeIn"
                                data-appear-animation-delay="800"
                                className="ui-general ui-btn3 ui-btn3-size-md ui-btn3-shape-default ui-btn3-style-classic text-color-primary border-0 p-0 bg-white design-a896861 ui-btn3-icon-right btn"
                                style={{
                                  backgroundColor: "#ebebeb",
                                  color: "#666",
                                  fontSize: "16.8px",
                                  fontWeight: "700",
                                }}
                                href="#what-we-do"
                                title=""
                              >
                                Find Out More <i className="ui-btn3-icon fas fa-long-arrow-alt-down"></i>
                              </a>
                            </div>
                          </Column>
                          <Column className="text-center position-relative col-md-12 col-lg-6">
                            <div className="block-single_image block-content_element ui-align_center custom-box-shadow-1 position-absolute mb-0 top-50 transform3dy-n50 custom-left-img custom-img-round design-ea06de1">
                              <div className="column-content">
                                <div className="ui-single_image-wrapper">
                                  <Image
                                    width="200"
                                    height="200"
                                    src="/media/2026/09/generic-2-small.jpg"
                                    className="ui-single_image-img attachment-full"
                                    alt=""
                                    title="generic-2-small"
                                    unoptimized
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="block-single_image block-content_element ui-align_center custom-box-shadow-1 mb-0 custom-img-width-1 mx-auto position-relative z-index-1 custom-img-round design-ea06de1">
                              <div className="column-content">
                                <div className="ui-single_image-wrapper ui-box_circle">
                                  <Image
                                    width="283"
                                    height="283"
                                    src="/media/2026/09/generic-3-small.jpg"
                                    className="ui-single_image-img attachment-full"
                                    alt=""
                                    title="generic-3-small"
                                    unoptimized
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="block-single_image block-content_element ui-align_center custom-box-shadow-1 position-absolute mb-0 top-50 transform3dy-n50 custom-right-img custom-img-round design-ea06de1">
                              <div className="column-content">
                                <div className="ui-single_image-wrapper ui-box_circle">
                                  <Image
                                    width="215"
                                    height="215"
                                    src="/media/2026/09/generic-1-small.jpg"
                                    className="ui-single_image-img attachment-full"
                                    alt=""
                                    title="generic-1-small"
                                    unoptimized
                                  />
                                </div>
                              </div>
                            </div>
                          </Column>
                        </ContainerRow>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <Sidebar section="category" />
          </div>
        </div>
      </main>
    </>
  );
}
