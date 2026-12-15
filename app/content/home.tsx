import { Column, ContainerRow, CompanyStats, VideoBanner } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import { PageFrame } from "@/app/components/PageFrame";

export function Home() {
  return (
    <PageFrame article="post-21785 page type-page hentry">
      <div className="sections">
        <div className="section-row layout-row row top-row design-f46b441">
          <Column>
            <VideoBanner />
          </Column>
        </div>
        <div className="section-row layout-row top-row p-t-xl pb-5 tw:bg-[#f4f4f4]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-f02af10">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h1"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase heading-primary tw:text-[1.2em]! tw:text-[#969696]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI Learning: Corporate Training Company in the UAE
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Learning &amp; Development Architect</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider6f34d15dca3ca7ff77e735148f55475f tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                  <Reveal
                    as="div"
                    className="site-u-heading design-f577d8a design-39713dd tw:mb-[40px]!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading">
                      <section className="elementor-section elementor-inner-section elementor-element elementor-element-14a0dfe2 elementor-section-boxed elementor-section-height-default">
                        <div className="elementor-container elementor-column-gap-default">
                          <div className="elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-7d8fc8a1">
                            <div className="elementor-widget-wrap elementor-element-populated">
                              <div className="elementor-element elementor-element-31fe9acb elementor-widget elementor-widget-text-editor">
                                <div className="elementor-widget-container">
                                  <p>
                                    HNI has made a name for itself as one of the leading training companies in Dubai and
                                    the MENA region. To empower businesses and organizations around the area, we offer
                                    top-notch corporate training solutions and human capital development services that
                                    are provided in both Arabic and English.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </section>
                      <p />
                    </div>
                  </Reveal>
                </Column>
              </Reveal>
              <CompanyStats />
              <Reveal
                as="div"
                className="site-u-heading design-a077afb design-39713dd tw:mt-[40px]! tw:mb-0!"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="site-u-main-heading">
                  <h2 className="tw:mb-[24px]!">Trusted by 2000+ L&amp;D Professionals</h2>
                </div>
              </Reveal>
              <Reveal
                as="div"
                className="site-animation"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                  <Link
                    className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                    href="/get-in-touch/"
                  >
                    <span className="btn-text" data-text="Request a Proposal">
                      Request a Proposal
                    </span>
                    <i className="ui-btn3-icon fas fa-arrow-right" />
                  </Link>
                </div>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row img-cen-sec design-7ab5081 site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 stage-margin design-1f457e2 nav-pos-outside show-nav-hover"
                options={{
                  stagePadding: 40,
                  margin: 10,
                  autoplay: true,
                  autoplayTimeout: 5000,
                  items: 1,
                  xl: 1,
                  lg: 1,
                  md: 1,
                  sm: 1,
                  xs: 1,
                  nav: true,
                  loop: true,
                }}
              >
                <div className="dis">
                  <div className="section-row layout-row inner-row row wid no-padding">
                    <Column>
                      <div
                        className="site-ultimate-content-box-container w-auto d-inline-block gsap-content-marker"
                        data-marker-content="World-b"
                      >
                        <div className="site-ultimate-content-box">
                          <div className="block-single_image block-content_element ui-align_left tw:mb-0! design-e8d33e3">
                            <div className="column-content">
                              <div className="ui-single_image-wrapper">
                                <Image
                                  loading="eager"
                                  fetchPriority="high"
                                  decoding="async"
                                  width={820}
                                  height={1024}
                                  src="/media/2026/10/Picture5.png"
                                  className="ui-single_image-img attachment-full"
                                  alt=""
                                  sizes="(max-width: 820px) 100vw, 820px"
                                />
                              </div>
                            </div>
                          </div>
                          <h4 className="ui-custom_heading ui-do_custom_heading text-uppercase rotated-text rotated-text-2 design-70c7da3 tw:text-[1.35rem]! tw:[color:var(--site-primary-color)]! tw:leading-[1em]! tw:text-center! tw:font-semibold! tw:tracking-[0.1em]!">
                            E-Business Awards
                          </h4>
                        </div>
                      </div>
                    </Column>
                  </div>
                  <div className="section-row layout-row inner-row row wid design-3aafdfd no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div className="block-single_image block-content_element ui-align_left AwardLogo">
                        <div className="column-content">
                          <div className="ui-single_image-wrapper">
                            <Image
                              decoding="async"
                              width={150}
                              height={117}
                              src="/media/2025/03/4-1-150x117.png"
                              className="ui-single_image-img attachment-thumbnail"
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                      <div className="site-sicon-box design-9a6a3e5 style_1 default-icon">
                        <div className="site-sicon-header">
                          <h3 className="site-sicon-title">World CSR Day</h3>
                          <p>CEO of the Year</p>
                        </div>
                      </div>
                    </Column>
                  </div>
                </div>
                <div className="dis">
                  <div className="section-row layout-row inner-row row wid no-padding">
                    <Column>
                      <div
                        className="site-ultimate-content-box-container w-auto d-inline-block gsap-content-marker"
                        data-marker-content="World-c"
                      >
                        <div className="site-ultimate-content-box">
                          <div className="block-single_image block-content_element ui-align_center tw:mb-0! design-e8d33e3">
                            <div className="column-content">
                              <div className="ui-single_image-wrapper">
                                <Image
                                  loading="lazy"
                                  decoding="async"
                                  width={820}
                                  height={1024}
                                  src="/media/2026/10/Picture3.png"
                                  className="ui-single_image-img attachment-large"
                                  alt=""
                                  sizes="auto, (max-width: 820px) 100vw, 820px"
                                />
                              </div>
                            </div>
                          </div>
                          <h4 className="ui-custom_heading ui-do_custom_heading text-uppercase rotated-text rotated-text-2 design-59d4ff9 tw:text-[1.35rem]! tw:[color:var(--site-primary-color)]! tw:leading-[1em]! tw:text-center! tw:font-semibold! tw:tracking-[0.1em]!">
                            ICT Awards
                          </h4>
                        </div>
                      </div>
                    </Column>
                  </div>
                  <div className="section-row layout-row inner-row row wid design-90acd85 no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div className="block-single_image block-content_element ui-align_left tw:mb-[10px]! AwardLogo">
                        <div className="column-content">
                          <div className="ui-single_image-wrapper">
                            <Image
                              loading="lazy"
                              decoding="async"
                              width={2560}
                              height={833}
                              src="/media/2026/09/E-Business4-1-scaled.png"
                              className="ui-single_image-img attachment-full"
                              alt=""
                              sizes="auto, (max-width: 2560px) 100vw, 2560px"
                            />
                          </div>
                        </div>
                      </div>
                      <Link aria-label="E-Business Awards" className="site-sicon-box-link" href="/member/andrew-mayo/">
                        <div className="site-sicon-box tw:mb-[20px]! design-5f0aaf3 style_1 default-icon">
                          <div className="site-sicon-header">
                            <h3 className="site-sicon-title">E-Business Awards</h3>
                            <p>The Visionary of the Year 2025 by entrepreneur Middle East</p>
                          </div>
                        </div>
                      </Link>
                      <div className="site-u-heading design-19de290 design-3ab3ada tw:mb-[1.55rem]!" />
                    </Column>
                  </div>
                </div>
                <div className="dis">
                  <div className="section-row layout-row inner-row row wid no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div
                        className="site-ultimate-content-box-container w-auto d-inline-block gsap-content-marker"
                        data-marker-content="World-d"
                      >
                        <div className="site-ultimate-content-box">
                          <div className="block-single_image block-content_element ui-align_left tw:mb-0! design-e8d33e3">
                            <div className="column-content">
                              <div className="ui-single_image-wrapper">
                                <Image
                                  loading="lazy"
                                  decoding="async"
                                  width={820}
                                  height={1024}
                                  src="/media/2026/10/Picture1.png"
                                  className="ui-single_image-img attachment-full"
                                  alt=""
                                  sizes="auto, (max-width: 820px) 100vw, 820px"
                                />
                              </div>
                            </div>
                          </div>
                          <h4 className="ui-custom_heading ui-do_custom_heading text-uppercase rotated-text rotated-text-2 design-bb881fb tw:text-[1.35rem]! tw:[color:var(--site-primary-color)]! tw:leading-[1em]! tw:text-center! tw:font-semibold! tw:tracking-[0.1em]!">
                            EHSA Awards
                          </h4>
                        </div>
                      </div>
                    </Column>
                  </div>
                  <div className="section-row layout-row inner-row row wid design-3a80810 no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div className="block-single_image block-content_element ui-align_left tw:mb-[10px]! AwardLogo">
                        <div className="column-content">
                          <div className="ui-single_image-wrapper">
                            <Image
                              loading="lazy"
                              decoding="async"
                              width={200}
                              height={117}
                              src="/media/2025/03/2.png"
                              className="ui-single_image-img attachment-full"
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                      <Link aria-label="ICT Awards" className="site-sicon-box-link" href="/member/andrew-mayo/">
                        <div className="site-sicon-box tw:mb-[20px]! design-5f0aaf3 style_1 default-icon">
                          <div className="site-sicon-header">
                            <h3 className="site-sicon-title">ICT Awards</h3>
                            <p>the Women in Tech Award</p>
                          </div>
                        </div>
                      </Link>
                    </Column>
                  </div>
                </div>
                <div className="dis">
                  <div className="section-row layout-row inner-row row wid no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div
                        className="site-ultimate-content-box-container w-auto d-inline-block gsap-content-marker"
                        data-marker-content="World-e"
                      >
                        <div className="site-ultimate-content-box">
                          <div className="block-single_image block-content_element ui-align_left tw:mb-0! design-e8d33e3">
                            <div className="column-content">
                              <div className="ui-single_image-wrapper">
                                <Image
                                  loading="lazy"
                                  decoding="async"
                                  width={820}
                                  height={1024}
                                  src="/media/2026/10/Picture2.png"
                                  className="ui-single_image-img attachment-full"
                                  alt=""
                                  sizes="auto, (max-width: 820px) 100vw, 820px"
                                />
                              </div>
                            </div>
                          </div>
                          <h4 className="ui-custom_heading ui-do_custom_heading text-uppercase rotated-text rotated-text-2 design-bb881fb tw:text-[1.35rem]! tw:[color:var(--site-primary-color)]! tw:leading-[1em]! tw:text-center! tw:font-semibold! tw:tracking-[0.1em]!">
                            EHSA Awards
                          </h4>
                        </div>
                      </div>
                    </Column>
                  </div>
                  <div className="section-row layout-row inner-row row wid design-0e372a7 no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div className="block-single_image block-content_element ui-align_left tw:mb-[10px]! AwardLogo">
                        <div className="column-content">
                          <div className="ui-single_image-wrapper">
                            <Image
                              loading="lazy"
                              decoding="async"
                              width={200}
                              height={117}
                              src="/media/2025/03/1.png"
                              className="ui-single_image-img attachment-full"
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                      <Link aria-label="EHSA Silver Awards" className="site-sicon-box-link" href="/member/andrew-mayo/">
                        <div className="site-sicon-box tw:mb-[20px]! design-5f0aaf3 style_1 default-icon">
                          <div className="site-sicon-header">
                            <h3 className="site-sicon-title">EHSA Silver Awards</h3>
                            <p>
                              Employee Happiness Summit &amp; Awards Best use of technology to drive learning
                              initiatives
                            </p>
                          </div>
                        </div>
                      </Link>
                      <div className="site-u-heading design-19de290 design-3ab3ada tw:mb-[1.55rem]!" />
                    </Column>
                  </div>
                </div>
                <div className="dis">
                  <div className="section-row layout-row inner-row row wid no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div
                        className="site-ultimate-content-box-container w-auto d-inline-block gsap-content-marker"
                        data-marker-content="World-f"
                      >
                        <div className="site-ultimate-content-box">
                          <div className="block-single_image block-content_element ui-align_left tw:mb-0! design-e8d33e3">
                            <div className="column-content">
                              <div className="ui-single_image-wrapper">
                                <Image
                                  loading="lazy"
                                  decoding="async"
                                  width={820}
                                  height={1024}
                                  src="/media/2026/10/Picture6.png"
                                  className="ui-single_image-img attachment-full"
                                  alt=""
                                  sizes="auto, (max-width: 820px) 100vw, 820px"
                                />
                              </div>
                            </div>
                          </div>
                          <h4 className="ui-custom_heading ui-do_custom_heading text-uppercase rotated-text rotated-text-2 design-951fd8d tw:text-[1.35rem]! tw:[color:var(--site-primary-color)]! tw:leading-[1em]! tw:text-center! tw:font-semibold! tw:tracking-[0.1em]!">
                            Entreprise Agility Awards
                          </h4>
                        </div>
                      </div>
                    </Column>
                  </div>
                  <div className="section-row layout-row inner-row row wid design-a8c94a2 no-padding section-row-o-content-middle section-row-flex">
                    <Column>
                      <div className="block-single_image block-content_element ui-align_left tw:mb-[10px]! AwardLogo">
                        <div className="column-content">
                          <div className="ui-single_image-wrapper">
                            <Image
                              loading="lazy"
                              decoding="async"
                              width={200}
                              height={117}
                              src="/media/2025/03/3.png"
                              className="ui-single_image-img attachment-full"
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                      <Link
                        aria-label="Award by entrepreneur Middle East"
                        className="site-sicon-box-link"
                        href="/member/andrew-mayo/"
                      >
                        <div className="site-sicon-box tw:mb-[20px]! design-5f0aaf3 style_1 default-icon">
                          <div className="site-sicon-header">
                            <h3 className="site-sicon-title">Award by entrepreneur Middle East</h3>
                            <p>Human Development Leader of the Year</p>
                          </div>
                        </div>
                      </Link>
                      <div className="site-u-heading design-19de290 design-3ab3ada tw:mb-[1.55rem]!" />
                    </Column>
                  </div>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row displayNone tw:pt-[40px]! tw:pb-[40px]! tw:bg-[#f7f8f8]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <Carousel
                className="site-gallery has-ccols ccols-2 ccols-md-3 ccols-lg-4 design-fdb77e2 site-carousel owl-carousel align-items-center"
                options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 2 }}
              >
                <figure>
                  <Image
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={117}
                    src="/media/2025/03/1.png"
                    className="attachment-full size-full"
                    alt=""
                  />
                </figure>
                <figure>
                  <Image
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={117}
                    src="/media/2025/03/3.png"
                    className="attachment-full size-full"
                    alt=""
                  />
                </figure>
                <figure>
                  <Image
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={117}
                    src="/media/2025/03/2.png"
                    className="attachment-full size-full"
                    alt=""
                  />
                </figure>
                <figure>
                  <Image
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={117}
                    src="/media/2025/03/4-1.png"
                    className="attachment-full size-full"
                    alt=""
                  />
                </figure>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row p-t-xxl pb-5 fixed_background overlay design-7477275 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-058be1a">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[8%]! tw:pl-[8%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase tw:text-[1.2em]! tw:[color:var(--site-light-color)]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI Services
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-fe1cec7 design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:[color:var(--site-light-color)]! tw:mb-[24px]!">Explore our Services</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <hr className="separator-line tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center solid tw:bg-[#bb2774]! tw:h-[1px]! tw:w-[10%]!" />
                  </div>
                  <Reveal
                    as="div"
                    className="site-u-heading ml-auto mr-auto m-b-xxl pb-2 design-a3021ed design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading tw:[color:var(--site-light-color)]!">
                      HNI specializes in designing, developing, and delivering customized L&amp;D and corporate training
                      solutions tailored to your organization’s specific needs. Through interactive, future-ready
                      learning materials and practical approaches, we create engaging learning experiences that support
                      meaningful development across your workforce.
                    </div>
                  </Reveal>
                </Column>
              </Reveal>
              <Carousel
                className="site-carousel owl-carousel has-ccols has-ccols-spacing ccols-xl-3 ccols-lg-2 ccols-md-1 ccols-sm-1 ccols-1 IconServ service-cards stage-margin design-b1f81bd nav-pos-outside rounded-nav show-nav-hover"
                options={{
                  stagePadding: 30,
                  margin: 10,
                  autoplayTimeout: 5000,
                  items: 3,
                  xl: 3,
                  lg: 2,
                  md: 1,
                  sm: 1,
                  xs: 1,
                  nav: true,
                  dots: false,
                }}
              >
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Team Building</h3>
                        <p>
                          Strengthen collaboration, trust, and communication within your teams through immersive
                          team-building experiences designed to improve engagement and workplace performance.
                        </p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/team-building/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/elearning.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">E-Learning</h3>
                        <p>
                          Deliver flexible and scalable learning experiences through digital solutions that help
                          employees develop skills anytime, anywhere, while supporting continuous organizational growth.
                        </p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/e-learning/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/hr-3.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Assessment Center</h3>
                        <p>
                          Identify leadership potential, evaluate capabilities, and make informed talent decisions
                          through structured assessment methods designed around your organization’s goals.
                        </p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/assessment-centers/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/Business-essential-signature-programs-copy.png-Retail.png-Services.png-Training-Programs.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Marketing Services for L&amp;D projects</h3>
                        <p>
                          Build long-term organizational capability through customized learning journeys that develop
                          leaders, managers, and employees with skills aligned with your business strategy.
                        </p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/ld-academy/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/First-time-manager-1.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Coaching</h3>
                        <p>
                          Support leaders and professionals in reaching their full potential through personalized
                          coaching that enhances self-awareness, decision-making, and performance.
                        </p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/coaching/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/Digitalisation.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Content Design &amp; Gamifications</h3>
                        <p>
                          HNI designs learning content and gamified experiences that make training easier to understand,
                          practice, and remember.
                        </p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/content-design-and-gamifications/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/Training-Programs.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Onboarding</h3>
                        <p>HNI helps new employees feel welcomed, guided, and ready to start with confidence.</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/onboarding-programs/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Youth Camps</h3>
                        <p>Elevate your skills and have a blast: Interactive workshops for young learners.</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/youth-camps/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
                <div className="section-row layout-row inner-row row hni-card-container">
                  <Column>
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-white tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[font-size:var(--site-icon-img-width,48px)]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt=""
                            src="/media/2025/03/Training-Programs.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Training Needs Analysis</h3>
                        <p>Know what your teams really need to learn before you build the course.</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/service/training-needs-analysis/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                  </Column>
                </div>
              </Carousel>
              <Reveal
                as="div"
                className="site-animation"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                  <Reveal
                    as="a"
                    data-appear-animation="fadeInUp"
                    className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-borders btn-xl btn-light tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                    href="/service/"
                  >
                    <span className="btn-text" data-text="Learn More">
                      Learn More
                    </span>
                    <i className="ui-btn3-icon fas fa-arrow-right" />
                  </Reveal>
                </div>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row design-c9931f6 section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-6">
              <Reveal as="div" className="section-row layout-row inner-row row" data-appear-animation="fadeInUp">
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! align-left text-uppercase heading-primary tw:text-[1.2em]! tw:text-[#969696]! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI Signature Tracks
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-3ab3ada"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Most Popular Signature Tracks</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="hr"
                      data-appear-animation="fadeInUp"
                      className="separator-line tw:mt-[25px]! tw:mb-[25px]! block-content_element align_left solid tw:bg-[var(--site-primary-color)]! tw:h-[2px]! tw:w-[15%]!"
                    />
                  </div>
                </Column>
              </Reveal>
              <ul className="site-info-list">
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-angle-right" />
                  <div className="site-info-list-item-desc">
                    <Link href="/signatureprograms/hni-connect-communication-skills/">HNI connect</Link>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-angle-right" />
                  <div className="site-info-list-item-desc">
                    <Link href="/signatureprograms/masterclass-train-the-trainer/">HNI TOT masterclass</Link>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-angle-right" />
                  <div className="site-info-list-item-desc">
                    <Link href="/signatureprograms/finance-simplified-finance-for-non-financials/">
                      Finance simplified
                    </Link>
                  </div>
                </li>
                <li className="site-info-list-item">
                  <i className="site-info-icon fas fa-angle-right" />
                  <div className="site-info-list-item-desc">
                    <Link href="/signatureprograms/sell-smart-sales-skills/">Sell smart</Link>
                  </div>
                </li>
              </ul>
              <Reveal
                as="div"
                className="site-animation"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="ui-btn3-container ui-btn3-inline tw:mb-[40px]! ui-do_btn">
                  <Link
                    className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-modern btn- btn-primary tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                    href="/signatureprograms/"
                  >
                    <span className="btn-text" data-text="All Tracks">
                      All Tracks
                    </span>
                    <i className="ui-btn3-icon fas fa-arrow-right" />
                  </Link>
                </div>
              </Reveal>
            </Column>
            <Reveal
              as="div"
              className="column col-md-6"
              data-appear-animation="fadeIn"
              data-appear-animation-delay="300"
              data-appear-animation-duration="500"
            >
              <div className="column-content column-inner">
                <div className="site-modal-input-wrapper">
                  <Image
                    tabIndex={0}
                    role="button"
                    loading="lazy"
                    decoding="async"
                    src="/media/2025/03/KCWC-Building.jpg"
                    alt=""
                    data-trigger-id="https://www.youtube.com/watch?v=lFbUSuogaz4"
                    data-type="iframe"
                    className="site-modal-trigger img-responsive"
                    width={576}
                    height={405}
                    data-overlay-class="mfp-fade"
                  />
                </div>
                <div id="https://www.youtube.com/watch?v=lFbUSuogaz4" className="mfp-hide">
                  <div className="site-modal-content" />
                </div>
              </div>
            </Reveal>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row overlay-dark fixed_background design-db57295 section section-default section-text-light mt-0 mb-0 section-no-borders section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6" />
            <Column className="col-md-6">
              <Reveal as="div" className="section-row layout-row inner-row row" data-appear-animation="fadeInUp">
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! align-left text-uppercase heading-light tw:text-[1.2em]! tw:text-[#969696]! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI Testimonials
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-3ab3ada"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Success Stories</h2>
                    </div>
                  </Reveal>
                </Column>
              </Reveal>
              <Carousel
                className="site-carousel owl-carousel has-ccols ccols-xl-1 ccols-lg-1 ccols-md-1 ccols-sm-1 ccols-1 testimonial-slider m-b-xlg design-62e5836"
                options={{
                  autoplay: true,
                  autoplayTimeout: 5000,
                  items: 1,
                  xl: 1,
                  lg: 1,
                  md: 1,
                  sm: 1,
                  xs: 1,
                  dots: true,
                }}
              >
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>
                        HNI’s collaborative and authentic leadership makes them a true partner, delivering on their
                        promises.
                      </p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Hani Al-Ahdal</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">Organizational Transformation expert</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>
                        HNI’s team is thorough, engaged, patient &amp; adaptive in identifying the right training
                        solutions
                      </p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Damodar V Bhatkalkar</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">HR Director</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>
                        Highly Recommended..Outstanding L&amp;D experience, amazing use of simulations &amp; digital
                        gadgets/games
                      </p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Ayman A. AL Ghamdi</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">VP HR</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>
                        Admirable high level of integrity and professionalism. Very flexible with innovative approach to
                        learning
                      </p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Ahmed Basfar</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">L&amp;D Manager</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>
                        Highly engaging and enjoyable business experience with significant contributions &amp; amazing
                        service
                      </p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Mostafa Emam</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">Group business Strategy Director</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>
                        HNI delivers the best learning solutions to facilitate employee development. A true learning
                        partner
                      </p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Suja Harish</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">HR Talent</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>Trusted partner for learning journey, maximizing value with practical, engaging events</p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Abdelhamid Bencheikh</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">Talent Management Manager</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="site-testimonial block-content_element">
                  <div className="testimonial testimonial-style-2 testimonial-with-quotes">
                    <blockquote className="testimonial-carousel tw:text-[rgba(255,255,255,0.9)]!">
                      <p>
                        Many successful projects from assessment to design to e-learning to leadership program delivery
                      </p>
                    </blockquote>
                    <div className="testimonial-author">
                      <p>
                        <Link prefetch={false} aria-label="Author Page" href="#">
                          <strong className="tw:text-white!">Bassam Arab</strong>
                        </Link>
                        <span className="tw:text-[rgba(255,255,255,0.9)]!">Talent Management Manager</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Carousel>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox client tw:bg-[#f7f8f8]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-6844a6a">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase heading-primary tw:text-[1.2em]! tw:text-[#969696]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI Clients
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Join 350+ Clients Who Trust HNI</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                </Column>
              </Reveal>
              <div className="section-row layout-row inner-row row tw:mb-[40px]! tw:pr-[5%]! tw:pl-[5%]!">
                <Column>
                  <Carousel
                    className="site-gallery has-ccols ccols-2 has-ccols-spacing ccols-md-3 ccols-lg-4 ccols-xl-7 design-cbd1ee2 site-carousel owl-carousel align-items-center site-ig-effect-4 logo-scrol gallary-width"
                    options={{
                      loop: true,
                      autoplayTimeout: 5000,
                      items: 7,
                      xl: 7,
                      lg: 4,
                      md: 3,
                      sm: 2,
                      xs: 2,
                      margin: 15,
                    }}
                  >
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/1.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/2.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/3.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/5.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/6.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/7.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/8.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/9.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/10.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={200}
                        src="/media/2025/03/11.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                  </Carousel>
                </Column>
              </div>
              <Reveal
                as="div"
                className="site-animation"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                  <Link
                    className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                    href="/our-clients/"
                  >
                    <span className="btn-text" data-text="Learn More">
                      Learn More
                    </span>
                    <i className="ui-btn3-icon fas fa-arrow-right" />
                  </Link>
                </div>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-07339a5">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase heading-primary tw:text-[1.2em]! tw:text-[#969696]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI News
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Latest Updates</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider6f69b9e2c221306db426eaf06d97d78b tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                  <Reveal
                    as="div"
                    className="site-u-heading design-f577d8a design-39713dd tw:mb-[40px]!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading">
                      Stay ahead with expert insights, industry trends, and practical strategies from our corporate
                      training specialists.
                    </div>
                  </Reveal>
                </Column>
              </Reveal>
              <div className="section-row layout-row inner-row row tw:mb-0!">
                <Column className="col-md-12 tw:mb-0!">
                  <div className="site-posts-grid design-d3e922f tw:mb-0! site-blogr90l">
                    <Carousel
                      className="posts-wrap posts-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 owl-carousel site-carousel dots-style-1 has-ccols-spacing"
                      options={{ items: 3, xl: 3, md: 2, xs: 1, margin: 20, dots: true }}
                    >
                      <div className="site-tb-item post post-24755 type-post format-standard has-post-thumbnail hentry category-blog">
                        <div className="site-section blog-type design-5a65587">
                          <div className="site-block-group position-relative">
                            <div className="site-block-group__inner-container is-layout-flow site-block-group-is-layout-flow">
                              <div
                                className="site-tb-featured-image tb-image-type-default design-ecb27d1"
                                data-title="8 Types of Leadership Styles and When Each One Works"
                              >
                                <Link
                                  aria-label="post featured image"
                                  href="/blog/types-of-leadership-styles/"
                                  className="img-thumbnail"
                                >
                                  <Image
                                    loading="lazy"
                                    decoding="async"
                                    width={1200}
                                    height={675}
                                    src="/media/2026/12/image-11.jpg"
                                    className="img-responsive"
                                    alt="Types of leadership styles: a leader in traditional dress standing before skyscrapers in Dubai"
                                    sizes="auto, (max-width: 1200px) 100vw, 1200px"
                                  />
                                </Link>
                                <div className="tb-hover-content with-link">
                                  <Link
                                    aria-label="post content"
                                    href="/blog/types-of-leadership-styles/"
                                    className="site-tb-link"
                                  ></Link>
                                  <p className="site-heading mb-0" />
                                </div>
                              </div>
                              <div className="site-section custom-btn-style-1 text-center design-29acebf">
                                <span className="site-tb-meta tb-meta-published_date d-block design-60a7b9b">13</span>
                                <span className="site-tb-meta tb-meta-published_date d-block design-0830753">Dec</span>
                              </div>
                            </div>
                          </div>
                          <div className="site-section design-925d212">
                            <h4 className="site-heading design-976fc7c post-title">
                              <Link aria-label="Post Title" href="/blog/types-of-leadership-styles/">
                                8 Types of Leadership Styles and When Each One Works
                              </Link>
                            </h4>
                            <Link
                              className="btn btn-md btn-primary blog-type-readmore design-2820115"
                              href="/blog/types-of-leadership-styles/"
                            >
                              <span>Read More...</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="site-tb-item post post-24754 type-post format-standard has-post-thumbnail hentry category-blog">
                        <div className="site-section blog-type design-5a65587">
                          <div className="site-block-group position-relative">
                            <div className="site-block-group__inner-container is-layout-flow site-block-group-is-layout-flow">
                              <div
                                className="site-tb-featured-image tb-image-type-default design-ecb27d1"
                                data-title="Negotiation Skills: 10 Techniques for Better Business Deals"
                              >
                                <Link
                                  aria-label="post featured image"
                                  href="/blog/negotiation-skills-business-deals/"
                                  className="img-thumbnail"
                                >
                                  <Image
                                    loading="lazy"
                                    decoding="async"
                                    width={1200}
                                    height={675}
                                    src="/media/2026/12/image-3.jpg"
                                    className="img-responsive"
                                    alt="Negotiation skills: two professionals in a serious business discussion by a window"
                                    sizes="auto, (max-width: 1200px) 100vw, 1200px"
                                  />
                                </Link>
                                <div className="tb-hover-content with-link">
                                  <Link
                                    aria-label="post content"
                                    href="/blog/negotiation-skills-business-deals/"
                                    className="site-tb-link"
                                  ></Link>
                                  <p className="site-heading mb-0" />
                                </div>
                              </div>
                              <div className="site-section custom-btn-style-1 text-center design-29acebf">
                                <span className="site-tb-meta tb-meta-published_date d-block design-60a7b9b">13</span>
                                <span className="site-tb-meta tb-meta-published_date d-block design-0830753">Dec</span>
                              </div>
                            </div>
                          </div>
                          <div className="site-section design-925d212">
                            <h4 className="site-heading design-976fc7c post-title">
                              <Link aria-label="Post Title" href="/blog/negotiation-skills-business-deals/">
                                Negotiation Skills: 10 Techniques for Better Business Deals
                              </Link>
                            </h4>
                            <Link
                              className="btn btn-md btn-primary blog-type-readmore design-2820115"
                              href="/blog/negotiation-skills-business-deals/"
                            >
                              <span>Read More...</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="site-tb-item post post-24753 type-post format-standard has-post-thumbnail hentry category-blog">
                        <div className="site-section blog-type design-5a65587">
                          <div className="site-block-group position-relative">
                            <div className="site-block-group__inner-container is-layout-flow site-block-group-is-layout-flow">
                              <div
                                className="site-tb-featured-image tb-image-type-default design-ecb27d1"
                                data-title="Employee Onboarding Process: A 90-Day Plan for UAE Companies"
                              >
                                <Link
                                  aria-label="post featured image"
                                  href="/blog/employee-onboarding-process-90-day-plan-uae/"
                                  className="img-thumbnail"
                                >
                                  <Image
                                    loading="lazy"
                                    decoding="async"
                                    width={1200}
                                    height={675}
                                    src="/media/2026/12/image-6.jpg"
                                    className="img-responsive"
                                    alt="Employee onboarding process: a handshake welcoming a new hire"
                                    sizes="auto, (max-width: 1200px) 100vw, 1200px"
                                  />
                                </Link>
                                <div className="tb-hover-content with-link">
                                  <Link
                                    aria-label="post content"
                                    href="/blog/employee-onboarding-process-90-day-plan-uae/"
                                    className="site-tb-link"
                                  ></Link>
                                  <p className="site-heading mb-0" />
                                </div>
                              </div>
                              <div className="site-section custom-btn-style-1 text-center design-29acebf">
                                <span className="site-tb-meta tb-meta-published_date d-block design-60a7b9b">13</span>
                                <span className="site-tb-meta tb-meta-published_date d-block design-0830753">Dec</span>
                              </div>
                            </div>
                          </div>
                          <div className="site-section design-925d212">
                            <h4 className="site-heading design-976fc7c post-title">
                              <Link aria-label="Post Title" href="/blog/employee-onboarding-process-90-day-plan-uae/">
                                Employee Onboarding Process: A 90-Day Plan for UAE Companies
                              </Link>
                            </h4>
                            <Link
                              className="btn btn-md btn-primary blog-type-readmore design-2820115"
                              href="/blog/employee-onboarding-process-90-day-plan-uae/"
                            >
                              <span>Read More...</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Carousel>
                  </div>
                </Column>
              </div>
              <Reveal
                as="div"
                className="site-animation"
                data-appear-animation="fadeInUp"
                data-appear-animation-delay="400"
              >
                <div className="ui-btn3-container ui-btn3-center ui-do_btn">
                  <Link
                    className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-modern btn-xl btn-primary tw:text-[0.95em]! tw:font-semibold! tw:[padding:16.5px_49px]!"
                    href="/blog/"
                  >
                    <span className="btn-text" data-text="Learn More">
                      Learn More
                    </span>
                    <i className="ui-btn3-icon fas fa-arrow-right" />
                  </Link>
                </div>
              </Reveal>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox tw:bg-[#f7f8f8]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-09cb6e3">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase heading-primary tw:text-[1.2em]! tw:text-[#969696]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI Partners
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Our Partners</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                  <Reveal
                    as="div"
                    className="site-u-heading design-f577d8a design-39713dd tw:mb-[40px]!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading">
                      We are proud to collaborate with leading organizations that share
                      <br />
                      our commitment to excellence and growth.
                    </div>
                  </Reveal>
                </Column>
              </Reveal>
              <div className="section-row layout-row inner-row row logo-scrol tw:mb-[40px]! tw:pr-[5%]! tw:pl-[5%]!">
                <Column>
                  <Carousel
                    className="site-gallery has-ccols ccols-2 has-ccols-spacing ccols-md-3 ccols-lg-4 design-cbd1ee2 site-carousel owl-carousel align-items-center site-ig-effect-4 gallary-width"
                    options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 2, margin: 15 }}
                  >
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={250}
                        height={106}
                        src="/media/2025/03/ISO-9001-1.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={900}
                        height={900}
                        src="/media/2026/10/PMI-authorized-training-partner.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 900px) 100vw, 900px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={363}
                        height={139}
                        src="/media/2026/10/images.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={2560}
                        height={1051}
                        src="/media/2026/10/image-1-scaled.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 2560px) 100vw, 2560px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={167}
                        height={148}
                        src="/media/2026/12/ILM.jpg"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={300}
                        height={300}
                        src="/media/2026/12/blancherd.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={512}
                        height={591}
                        src="/media/2026/12/WhatsApp-Image-2026-12-02-at-4.03.49-PM.jpeg"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 512px) 100vw, 512px"
                      />
                    </figure>
                  </Carousel>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-09cb6e3">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Professional Network</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                </Column>
              </Reveal>
              <div className="section-row layout-row inner-row row logo-scrol tw:mb-[40px]! tw:pr-[5%]! tw:pl-[5%]!">
                <Column>
                  <Carousel
                    className="site-gallery has-ccols ccols-2 has-ccols-spacing ccols-md-3 design-cbd1ee2 site-carousel owl-carousel align-items-center site-ig-effect-4 gallary-width"
                    options={{
                      loop: true,
                      autoplayTimeout: 5000,
                      items: 3,
                      xl: 3,
                      lg: 3,
                      md: 3,
                      sm: 2,
                      xs: 2,
                      margin: 15,
                    }}
                  >
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={2560}
                        height={1051}
                        src="/media/2026/10/image-1-scaled.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 2560px) 100vw, 2560px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={2560}
                        height={530}
                        src="/media/2026/12/SBP_Profiles_International_MENA_logo_standard-scaled.jpg"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 2560px) 100vw, 2560px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={1035}
                        height={408}
                        src="/media/2026/12/HOGAN_CERTIFIED_horizontal.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 1035px) 100vw, 1035px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={1505}
                        height={415}
                        src="/media/2026/12/gr8.jpg"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 1505px) 100vw, 1505px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={250}
                        height={106}
                        src="/media/2025/03/Six-Seconds-Logo-1.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                  </Carousel>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}
