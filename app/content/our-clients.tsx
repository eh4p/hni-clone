import { Column, ContainerRow, TextBlock, SectionImage, InfoList } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
export function OurClients() {
  return (
    <PageFrame article="post-10969 page type-page hentry" sidebar="category">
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
                   /  Our Clients
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                Our Clients
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                Organizations That Trust HNI
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                More than 500 organizations trust HNI with their training and development, including leading Saudi
                government entities, banks and national companies.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="/get-in-touch/"
                      title="Become a Client"
                    >
                      Become a Client <i className="ui-btn3-icon fas fa-arrow-right"></i>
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
                src="/media/2026/12/ksa-our-clients-hero.webp"
                alt="An HNI team presenting results to a client leadership team."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                500+ clients
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-logos spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Saudi Arabia
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Our Clients in the Kingdom
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd type-bcf9f24">
                Government entities, banks and national companies across Saudi Arabia that trust HNI with their people
                development.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="236"
                          height="131"
                          src="/media/2026/12/client-ksa-01-sabic.png"
                          className="ui-single_image-img attachment-full"
                          alt="SABIC logo"
                          title="SABIC"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="75"
                          src="/media/2026/12/client-ksa-02-tasnee.png"
                          className="ui-single_image-img attachment-full"
                          alt="Tasnee logo"
                          title="Tasnee"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="265"
                          height="224"
                          src="/media/2026/12/client-ksa-03-saudi-energy.png"
                          className="ui-single_image-img attachment-full"
                          alt="Saudi Energy logo"
                          title="Saudi Energy"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="423"
                          height="224"
                          src="/media/2026/12/client-ksa-04-stc.png"
                          className="ui-single_image-img attachment-full"
                          alt="stc logo"
                          title="stc"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="108"
                          src="/media/2026/12/client-ksa-05-maaden.png"
                          className="ui-single_image-img attachment-full"
                          alt="Maaden logo"
                          title="Maaden"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="400"
                          height="158"
                          src="/media/2026/12/client-ksa-06-al-rajhi-bank.png"
                          className="ui-single_image-img attachment-full"
                          alt="Al Rajhi Bank logo"
                          title="Al Rajhi Bank"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="190"
                          height="81"
                          src="/media/2026/12/client-ksa-07-riyadh-airports.png"
                          className="ui-single_image-img attachment-full"
                          alt="Riyadh Airports logo"
                          title="Riyadh Airports"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="383"
                          height="224"
                          src="/media/2026/12/client-ksa-08-saudi-arabia-railways-sar.png"
                          className="ui-single_image-img attachment-full"
                          alt="Saudi Arabia Railways (SAR) logo"
                          title="Saudi Arabia Railways (SAR)"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="130"
                          src="/media/2026/12/client-ksa-09-royal-commission-for-makkah-city-and-hol.png"
                          className="ui-single_image-img attachment-full"
                          alt="Royal Commission for Makkah City and Holy Sites logo"
                          title="Royal Commission for Makkah City and Holy Sites"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="134"
                          src="/media/2026/12/client-ksa-10-stc-bank.png"
                          className="ui-single_image-img attachment-full"
                          alt="STC Bank logo"
                          title="STC Bank"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="214"
                          height="95"
                          src="/media/2026/12/client-ksa-11-sgs.png"
                          className="ui-single_image-img attachment-full"
                          alt="SGS logo"
                          title="SGS"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="353"
                          height="177"
                          src="/media/2026/12/client-ksa-12-modon.png"
                          className="ui-single_image-img attachment-full"
                          alt="MODON logo"
                          title="MODON"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="128"
                          src="/media/2026/12/client-ksa-13-alinma-bank.png"
                          className="ui-single_image-img attachment-full"
                          alt="Alinma Bank logo"
                          title="Alinma Bank"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="228"
                          height="224"
                          src="/media/2026/12/client-ksa-14-saudi-air-navigation-services-sans.png"
                          className="ui-single_image-img attachment-full"
                          alt="Saudi Air Navigation Services (SANS) logo"
                          title="Saudi Air Navigation Services (SANS)"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="125"
                          height="224"
                          src="/media/2026/12/client-ksa-15-kafd.png"
                          className="ui-single_image-img attachment-full"
                          alt="KAFD logo"
                          title="KAFD"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="201"
                          src="/media/2026/12/client-ksa-16-sal-saudi-logistics-services.png"
                          className="ui-single_image-img attachment-full"
                          alt="SAL Saudi Logistics Services logo"
                          title="SAL Saudi Logistics Services"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="459"
                          height="224"
                          src="/media/2026/12/client-ksa-17-gulf-international-bank-gib.png"
                          className="ui-single_image-img attachment-full"
                          alt="Gulf International Bank (GIB) logo"
                          title="Gulf International Bank (GIB)"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="143"
                          src="/media/2026/12/client-ksa-18-saudi-tourism-authority.png"
                          className="ui-single_image-img attachment-full"
                          alt="Saudi Tourism Authority logo"
                          title="Saudi Tourism Authority"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="147"
                          height="163"
                          src="/media/2026/12/client-ksa-19-spimaco.png"
                          className="ui-single_image-img attachment-full"
                          alt="SPIMACO logo"
                          title="SPIMACO"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="159"
                          src="/media/2026/12/client-ksa-20-social-development-bank.png"
                          className="ui-single_image-img attachment-full"
                          alt="Social Development Bank logo"
                          title="Social Development Bank"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="406"
                          height="156"
                          src="/media/2026/12/client-ksa-21-sdaia.png"
                          className="ui-single_image-img attachment-full"
                          alt="SDAIA logo"
                          title="SDAIA"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="370"
                          height="170"
                          src="/media/2026/12/client-ksa-22-arab-national-bank-anb.png"
                          className="ui-single_image-img attachment-full"
                          alt="Arab National Bank (anb) logo"
                          title="Arab National Bank (anb)"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="142"
                          src="/media/2026/12/client-ksa-23-national-water-company.png"
                          className="ui-single_image-img attachment-full"
                          alt="National Water Company logo"
                          title="National Water Company"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="354"
                          height="224"
                          src="/media/2026/12/client-ksa-24-princess-nourah-bint-abdulrahman-univers.png"
                          className="ui-single_image-img attachment-full"
                          alt="Princess Nourah Bint Abdulrahman University logo"
                          title="Princess Nourah Bint Abdulrahman University"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="200"
                          src="/media/2026/12/client-ksa-25-gaca.png"
                          className="ui-single_image-img attachment-full"
                          alt="GACA logo"
                          title="GACA"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="161"
                          height="125"
                          src="/media/2026/12/client-ksa-26-altanfeethi.png"
                          className="ui-single_image-img attachment-full"
                          alt="Altanfeethi logo"
                          title="Altanfeethi"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="147"
                          src="/media/2026/12/client-ksa-27-ministry-of-human-resources-and-social-d.png"
                          className="ui-single_image-img attachment-full"
                          alt="Ministry of Human Resources and Social Development logo"
                          title="Ministry of Human Resources and Social Development"
                          unoptimized
                        />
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
          className="section-row layout-row top-row ksa-logos spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                UAE and Egypt
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Regional Clients
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd type-bcf9f24">
                Organizations we work with across the UAE and Egypt.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="462"
                          height="224"
                          src="/media/2026/12/client-uae-eg-01-taqa-distribution.png"
                          className="ui-single_image-img attachment-full"
                          alt="TAQA Distribution logo"
                          title="TAQA Distribution"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="111"
                          src="/media/2026/12/client-uae-eg-02-rta-dubai.png"
                          className="ui-single_image-img attachment-full"
                          alt="RTA Dubai logo"
                          title="RTA Dubai"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="110"
                          src="/media/2026/12/client-uae-eg-03-emsteel.png"
                          className="ui-single_image-img attachment-full"
                          alt="Emsteel logo"
                          title="Emsteel"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="335"
                          height="110"
                          src="/media/2026/12/client-uae-eg-04-uae-ministry-of-climate-change-and-envir.png"
                          className="ui-single_image-img attachment-full"
                          alt="UAE Ministry of Climate Change and Environment logo"
                          title="UAE Ministry of Climate Change and Environment"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="147"
                          height="224"
                          src="/media/2026/12/client-uae-eg-05-adnoc.png"
                          className="ui-single_image-img attachment-full"
                          alt="ADNOC logo"
                          title="ADNOC"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="74"
                          src="/media/2026/12/client-uae-eg-06-mashreq.png"
                          className="ui-single_image-img attachment-full"
                          alt="Mashreq logo"
                          title="Mashreq"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="105"
                          src="/media/2026/12/client-uae-eg-07-abu-dhabi-islamic-bank-adib.png"
                          className="ui-single_image-img attachment-full"
                          alt="Abu Dhabi Islamic Bank (ADIB) logo"
                          title="Abu Dhabi Islamic Bank (ADIB)"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="224"
                          height="176"
                          src="/media/2026/12/client-uae-eg-08-abu-dhabi-distribution-co.png"
                          className="ui-single_image-img attachment-full"
                          alt="Abu Dhabi Distribution Co. logo"
                          title="Abu Dhabi Distribution Co."
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="168"
                          src="/media/2026/12/client-uae-eg-09-uae-cabinet.png"
                          className="ui-single_image-img attachment-full"
                          alt="UAE Cabinet logo"
                          title="UAE Cabinet"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="250"
                          height="152"
                          src="/media/2026/12/client-uae-eg-10-miral-experiences.png"
                          className="ui-single_image-img attachment-full"
                          alt="Miral Experiences logo"
                          title="Miral Experiences"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="205"
                          height="127"
                          src="/media/2026/12/client-uae-eg-11-dubai-world-trade-centre.png"
                          className="ui-single_image-img attachment-full"
                          alt="Dubai World Trade Centre logo"
                          title="Dubai World Trade Centre"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="323"
                          height="167"
                          src="/media/2026/12/client-uae-eg-12-sharjah-commerce-and-tourism-development.png"
                          className="ui-single_image-img attachment-full"
                          alt="Sharjah Commerce and Tourism Development Authority logo"
                          title="Sharjah Commerce and Tourism Development Authority"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="122"
                          src="/media/2026/12/client-uae-eg-13-khalifa-university.png"
                          className="ui-single_image-img attachment-full"
                          alt="Khalifa University logo"
                          title="Khalifa University"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="182"
                          src="/media/2026/12/client-uae-eg-14-mubadala.png"
                          className="ui-single_image-img attachment-full"
                          alt="Mubadala logo"
                          title="Mubadala"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="367"
                          height="119"
                          src="/media/2026/12/client-uae-eg-15-uae-ministry-of-cabinet-affairs.png"
                          className="ui-single_image-img attachment-full"
                          alt="UAE Ministry of Cabinet Affairs logo"
                          title="UAE Ministry of Cabinet Affairs"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="141"
                          src="/media/2026/12/client-uae-eg-16-national-bank-of-egypt.png"
                          className="ui-single_image-img attachment-full"
                          alt="National Bank of Egypt logo"
                          title="National Bank of Egypt"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="193"
                          src="/media/2026/12/client-uae-eg-17-banque-misr.png"
                          className="ui-single_image-img attachment-full"
                          alt="Banque Misr logo"
                          title="Banque Misr"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="331"
                          height="224"
                          src="/media/2026/12/client-uae-eg-18-dolphin-energy.png"
                          className="ui-single_image-img attachment-full"
                          alt="Dolphin Energy logo"
                          title="Dolphin Energy"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="216"
                          src="/media/2026/12/client-uae-eg-19-nbk.png"
                          className="ui-single_image-img attachment-full"
                          alt="NBK logo"
                          title="NBK"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="311"
                          height="224"
                          src="/media/2026/12/client-uae-eg-20-etihad-water-and-electricity.png"
                          className="ui-single_image-img attachment-full"
                          alt="Etihad Water and Electricity logo"
                          title="Etihad Water and Electricity"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="368"
                          height="142"
                          src="/media/2026/12/client-uae-eg-21-abu-dhabi-department-of-culture-and-tour.png"
                          className="ui-single_image-img attachment-full"
                          alt="Abu Dhabi Department of Culture and Tourism logo"
                          title="Abu Dhabi Department of Culture and Tourism"
                          unoptimized
                        />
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
          className="section-row layout-row top-row ksa-logos spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Qatar
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Clients in Qatar
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="299"
                          height="224"
                          src="/media/2026/12/client-qatar-01-qatar-foundation.png"
                          className="ui-single_image-img attachment-full"
                          alt="Qatar Foundation logo"
                          title="Qatar Foundation"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="137"
                          src="/media/2026/12/client-qatar-02-doha-bank.png"
                          className="ui-single_image-img attachment-full"
                          alt="Doha Bank logo"
                          title="Doha Bank"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="201"
                          height="201"
                          src="/media/2026/12/client-qatar-03-sidra-medicine.png"
                          className="ui-single_image-img attachment-full"
                          alt="Sidra Medicine logo"
                          title="Sidra Medicine"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="278"
                          height="163"
                          src="/media/2026/12/client-qatar-04-visit-qatar.png"
                          className="ui-single_image-img attachment-full"
                          alt="Visit Qatar logo"
                          title="Visit Qatar"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="212"
                          height="144"
                          src="/media/2026/12/client-qatar-05-qatar-steel.png"
                          className="ui-single_image-img attachment-full"
                          alt="Qatar Steel logo"
                          title="Qatar Steel"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="211"
                          height="210"
                          src="/media/2026/12/client-qatar-06-qatar-central-bank.png"
                          className="ui-single_image-img attachment-full"
                          alt="Qatar Central Bank logo"
                          title="Qatar Central Bank"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="464"
                          height="101"
                          src="/media/2026/12/client-qatar-07-ooredoo.png"
                          className="ui-single_image-img attachment-full"
                          alt="Ooredoo logo"
                          title="Ooredoo"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="224"
                          height="125"
                          src="/media/2026/12/client-qatar-08-qatar-post.png"
                          className="ui-single_image-img attachment-full"
                          alt="Qatar Post logo"
                          title="Qatar Post"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="194"
                          height="222"
                          src="/media/2026/12/client-qatar-09-qapco.png"
                          className="ui-single_image-img attachment-full"
                          alt="QAPCO logo"
                          title="QAPCO"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="207"
                          height="144"
                          src="/media/2026/12/client-qatar-10-north-oil-company.png"
                          className="ui-single_image-img attachment-full"
                          alt="North Oil Company logo"
                          title="North Oil Company"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="316"
                          height="197"
                          src="/media/2026/12/client-qatar-11-ahlibank.png"
                          className="ui-single_image-img attachment-full"
                          alt="ahlibank logo"
                          title="ahlibank"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-2 spacing-3299a33">
                  <div className="block-single_image block-content_element ui-align_center spacing-e2483da design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="244"
                          height="224"
                          src="/media/2026/12/client-qatar-12-qatarenergy.png"
                          className="ui-single_image-img attachment-full"
                          alt="QatarEnergy logo"
                          title="QatarEnergy"
                          unoptimized
                        />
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
          className="section-row layout-row top-row ksa-chips-row spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Sectors
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Experience Across Key Sectors
              </h2>
              <InfoList
                className="site-info-list ksa-chips list-d7a412c design-754d11f"
                itemClass="site-info-list-item design-26e5de5"
                icon="site-info-icon fas fa-check-circle"
                items={[
                  "Government",
                  "Banking & Finance",
                  "Petrochemicals",
                  "Mining",
                  "Energy & Utilities",
                  "Aviation",
                  "Telecom",
                  "Logistics & Transport",
                  "Healthcare",
                  "Education",
                  "Tourism",
                  "Real Estate",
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
                Join Our Clients
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                Tell us about your goals and we will design a program that fits your organization.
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
