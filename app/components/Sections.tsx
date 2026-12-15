import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";

const partnerLogos = [
  { src: "/media/2025/03/11.png", alt: "", width: 250, height: 106 },
  { src: "/media/2025/03/CIPD-logo-1.png", alt: "", width: 250, height: 106 },
  { src: "/media/2025/03/ISO-9001-1.png", alt: "", width: 250, height: 106 },
  { src: "/media/2025/03/Phoenix-2-1.png", alt: "", width: 250, height: 106 },
  { src: "/media/2025/03/Six-Seconds-Logo-1.png", alt: "", width: 250, height: 106 },
  { src: "/media/2026/10/image-6.png", alt: "", width: 232, height: 229 },
  {
    src: "/media/2026/10/image-4.png",
    alt: "",
    sizes: "auto, (max-width: 1229px) 100vw, 1229px",
    width: 1229,
    height: 479,
  },
  {
    src: "/media/2026/10/image-2.png",
    alt: "",
    sizes: "auto, (max-width: 500px) 100vw, 500px",
    width: 500,
    height: 250,
  },
  {
    src: "/media/2026/10/CPD-Member-logo.jpg",
    alt: "",
    sizes: "auto, (max-width: 397px) 100vw, 397px",
    width: 397,
    height: 364,
  },
  {
    src: "/media/2026/10/PMI-authorized-training-partner.png",
    alt: "",
    sizes: "auto, (max-width: 900px) 100vw, 900px",
    width: 900,
    height: 900,
  },
  {
    src: "/media/2026/10/image-1.jpg",
    alt: "",
    sizes: "auto, (max-width: 1080px) 100vw, 1080px",
    width: 1080,
    height: 492,
  },
  { src: "/media/2026/10/images.png", alt: "", width: 363, height: 139 },
  { src: "/media/2026/10/image.png", alt: "", sizes: "auto, (max-width: 891px) 100vw, 891px", width: 891, height: 450 },
];

export function Partners() {
  return (
    <div
      data-full-width="true"
      className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox tw:bg-[#f7f8f8]! site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill section-row-no-padding site-inner-container design-f46b441"
    >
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
                {partnerLogos.map(({ src, alt, ...dimensions }) => (
                  <figure key={src}>
                    <Image src={src} alt={alt} {...dimensions} className="attachment-full size-full" />
                  </figure>
                ))}
              </Carousel>
            </Column>
          </div>
        </Column>
      </ContainerRow>
    </div>
  );
}

export function ClientQuote({ fullWidth = false }) {
  return (
    <div
      data-full-width={fullWidth || undefined}
      className={
        "section-row layout-row row top-row design-f46b441" +
        (fullWidth ? " site_stretch_css stretch_row_content_no_spaces_css section-row-no-padding" : "")
      }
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
  );
}

const firstLine = "Innovative customized learning";

function letters(text: string, offset = 0) {
  return [...text].map((character, index) =>
    character === " " ? (
      " "
    ) : (
      <span key={index} style={{ animationDelay: `calc(var(--start) + ${offset++ * 100}ms)` }}>
        {character}
      </span>
    ),
  );
}

export function VideoBanner() {
  return (
    <div className="video-banner tw:relative tw:left-1/2 tw:-translate-x-1/2 tw:overflow-hidden tw:bg-[#00000c] tw:text-white tw:text-center tw:uppercase">
      <video
        className="tw:size-full tw:object-cover tw:opacity-25"
        autoPlay
        muted
        loop
        playsInline
        poster="/media/hero/workshops.jpeg"
        aria-hidden="true"
      >
        <source src="/media/hero/workshops.mp4" type="video/mp4" />
      </video>
      <div className="video-caption tw:absolute tw:whitespace-nowrap">
        <div>{letters("Human Network International")}</div>
        <div>
          {letters(firstLine)}
          <br />
          {letters("solutions that drive real impact", firstLine.replaceAll(" ", "").length)}
        </div>
        <Link href="/get-in-touch/">
          Get in Touch<i className="fas fa-chevron-right" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

type SectionProps = { className?: string; children?: React.ReactNode };

export function Column({ className = "col-md-12", children }: SectionProps) {
  return (
    <div className={`column ${className}`}>
      <div className="column-content column-inner">{children}</div>
    </div>
  );
}
export function ContainerRow({ className = "", children }: SectionProps) {
  return (
    <div className="site-wrap-container container">
      <div className={`row ${className}`}>{children}</div>
    </div>
  );
}
export function TextBlock({ children }: React.PropsWithChildren) {
  return (
    <div className="block-text_column block-content_element">
      <div className="column-content">{children}</div>
    </div>
  );
}
export function SectionTitle({ children }: React.PropsWithChildren) {
  return (
    <Reveal as="div" className="site-u-heading design-fb406d8 design-3ab3ada" data-appear-animation="fadeInDown">
      <div className="site-u-main-heading">{children}</div>
    </Reveal>
  );
}
export function Divider({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const color = light ? "tw:bg-[var(--site-quaternary-color)]!" : "tw:bg-[var(--site-primary-color)]!";
  return (
    <div className="site-separator">
      <hr
        className={`separator-line block-content_element align_left solid tw:h-[2px]! tw:w-[15%]! ${color} ${className}`}
      />
    </div>
  );
}
export function ExpertLink({ delay }: { delay?: string }) {
  return (
    <Reveal
      as="a"
      data-appear-animation="fadeInDown"
      data-appear-animation-delay={delay}
      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:px-8! tw:py-4!"
      href="/get-in-touch/"
    >
      <span className="btn-text" data-text="Talk To Our Expert">
        Talk To Our Expert
      </span>
      <i className="ui-btn3-icon fas fa-arrow-right" />
    </Reveal>
  );
}

const statistics = [
  { value: 16, label: "Years of experience" },
  { value: 500, label: "Companies served" },
  { value: 100, label: "Participants trained", suffix: "K" },
  { value: 10, label: "Countries served" },
];

export function CompanyStats() {
  return (
    <div className="site-carousel-wrapper IconServ" data-gutter="15" data-rtl="false">
      <Carousel
        className="company-stats site-ultimate-carousel site-carousel owl-carousel"
        options={{ items: 4, lg: 4, md: 3, xs: 2, margin: 30, loop: true, autoplay: true }}
      >
        {statistics.map(({ value, label, suffix }) => (
          <div key={label} className="site-item-wrap">
            <div className="stats-block stats-top counterBox design-3565460 tw:mt-[20px]! tw:h-auto! tw:py-[40px]! tw:px-[15px]! tw:bg-[var(--site-light-color)]! tw:rounded-[25px]!">
              <div className="stats-desc">
                <div className="counter_prefix mycust">+</div>
                <Reveal
                  as="div"
                  className="stats-number"
                  data-speed="3"
                  data-counter-value={String(value)}
                  data-separator=","
                  data-decimal="."
                >
                  0
                </Reveal>
                {suffix && <div className="counter_suffix mycust tw:inline!">{suffix}</div>}
                <div className="stats-text">{label}</div>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
}

export function StatsBanner() {
  return (
    <div
      data-full-width="true"
      className="section-row layout-row top-row overlay bgCover design-64017fa site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill section-row-no-padding site-inner-container design-f46b441"
    >
      <ContainerRow>
        <Column className="col-lg-12 design-f02af10">
          <CompanyStats />
        </Column>
      </ContainerRow>
    </div>
  );
}
export function BrandShape() {
  return (
    <div className="block-raw_code block-raw_html block-content_element tw:mb-0! bg-svg-1 w-100">
      <div className="column-content">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="13.41 10.99 36.83 41.92"
          fill="#c2c2c2"
          className="tw:[opacity:0.2]!"
        >
          <path d="m48.9000015 36.5c-1.5999985-2.7999992-1.7999992-6.2000008 0-8.8999996.9000015-1.2999992 1.2999992-2.7999992 1.2999992-4.3999996 0-4.6000004-3.9000015-8.3000002-8.7999992-8.3000002-.7000008 0-1.4000015.1000004-2.0999985.1999998-3.2999992.6999998-6.7000008-.3000002-9.3999996-2.3000002-1.7000007-1.1999998-3.7999992-1.8999996-6.1000003-1.8000002-4.5.1999998-8.1999998 3.8000002-8.6999998 8.2000008-.1999999 2.1000003.3000001 4.2000007 1.3000001 5.7999992 1.3999996 2.2999992 1 5.2999992-.8000002 7.2999992-1.6000004 2-2.5 4.5999985-2.0999994 7.5.6000004 4 3.7999992 7.2999992 7.8999996 8 1.7999992.2999992 3.6000004 0 5.1000004-.5999985 1.2000008-.5 2.7000008-.2000008 3.5.9000015 2.2000008 3.2999992 6.2000008 5.2999992 10.6000023 4.7000008 4.9000015-.7000008 8.9000015-4.7000008 9.4000015-9.5999985.5999909-2.4000053-.0000076-4.800003-1.1000061-6.7000045z"></path>
        </svg>
      </div>
    </div>
  );
}
export function CircleBackdrop() {
  return (
    <div className="ui-empty_space position-absolute top-0 start-50 translate-middle-x rounded-circle design-0432c4c tw:h-[110%]!">
      <span className="ui-empty_space_inner" />
    </div>
  );
}
