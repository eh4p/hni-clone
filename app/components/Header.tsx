import { Column, ContainerRow } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";

type MenuItem = { href: string; label: string; compactHref?: string; isNew?: boolean; desktopClass?: string };
export const menus = {
  about: [
    { href: "/about/", label: "About HNI" },
    { href: "/join-us/", label: "Join Us" },
    { href: "/our-offices/", label: "Our Offices" },
  ],
  solutions: [
    { href: "#", label: "Leadership Academies​", isNew: true },
    { href: "/service/assessment-centers/", label: "Assessment & Assessment Centers" },
    { href: "/service/team-building/", label: "Team Building" },
    { href: "/service/coaching/", label: "Coaching" },
    { href: "/service/content-design-and-gamifications/", label: "Content Design and Gamifications​" },
    { href: "/service/onboarding-programs/", label: "Onboarding" },
    { href: "/service/youth-camps/", label: "Youth Camps​", compactHref: "#" },
    { href: "/service/training-needs-analysis/", label: "Training Needs Analysis (TNA)" },
    { href: "/service/e-learning/", label: "E-Learning" },
    { href: "/service/hr-consulting/", label: "HR Consultancy​" },
    { href: "#", label: "Project Management & Operations​", isNew: true },
    { href: "/service/ld-academy/", label: "Marketing Services for L&D projects​" },
  ],
  management: [
    { href: "/trainingprograms/human-resource/", label: "Human Resources" },
    { href: "/trainingprograms/leadership-management/", label: "Leadership & Management" },
    { href: "/trainingprograms/operational-excellence-list/", label: "Operational Excellence" },
    { href: "/trainingprograms/procurement-management/", label: "Procurement Management" },
    { href: "/trainingprograms/project-management/", label: "Project Management" },
    { href: "/trainingprograms/team-collaboration/", label: "Team & Collaboration" },
  ],
  development: [
    { href: "/trainingprograms/digital-awareness/", label: "Digital Awareness" },
    { href: "/trainingprograms/interpersonal-skills/", label: "Interpersonal Skills" },
    { href: "/trainingprograms/quality-management/", label: "Quality Management" },
    { href: "#", label: "Retail &FMCG" },
  ],
  business: [
    { href: "/trainingprograms/administration-skills/", label: "Administration Skills" },
    { href: "/trainingprograms/business-skills/", label: "Business Skills" },
    { href: "/trainingprograms/sales-marketing/", label: "Sales & Marketing" },
    { href: "/trainingprograms/ms-office/", label: "Microsoft Office" },
  ],
  leadership: [
    { href: "/signatureprograms/leadership-development/", label: "Leadership Development" },
    { href: "/signatureprograms/emerging-leaders-program/", label: "Emerging Leaders" },
    { href: "/signatureprograms/first-time-managers/", label: "First Time Managers" },
    { href: "/signatureprograms/leadership-with-ai/", label: "Leadership with AI" },
  ],
  graduates: [
    { href: "/signatureprograms/fresh-graduates-development/", label: "Fresh Graduates Development" },
    { href: "/signatureprograms/first-line-supervisors/", label: "First Line Supervisors" },
    { href: "/signatureprograms/first-time-supervisors/", label: "First Time Supervisors" },
    { href: "/signatureprograms/job-readiness-program/", label: "Job Readiness Program" },
  ],
  signature: [
    { href: "/signatureprograms/hni-connect-communication-skills/", label: "HNI Connect" },
    { href: "/signatureprograms/emotion-in-motion-emotional-intelligence/", label: "Emotion in Motion" },
    { href: "/signatureprograms/voice-up-presentation-skills/", label: "Voice Up" },
    { href: "/signatureprograms/the-spark-creativity-innovation/", label: "The Spark" },
    { href: "/signatureprograms/the-solutionist-problem-solving-decision-making/", label: "The Solutionist" },
    { href: "/signatureprograms/time-wise-time-management/", label: "Time Wise" },
    { href: "/signatureprograms/the-shift-change-management-leading-change/", label: "The Shift" },
    { href: "/signatureprograms/the-power-of-we-teamwork/", label: "The Power of We" },
    { href: "/signatureprograms/the-leaderverse-leadership-skills/", label: "The Leaderverse" },
    { href: "/signatureprograms/strategix-strategic-planning/", label: "Strategix", desktopClass: "StrNavTop" },
    { href: "/signatureprograms/the-coach-craft-coaching-skills/", label: "The Coach Craft" },
    { href: "/signatureprograms/performance-management-masterclass/", label: "Performance Management" },
    { href: "/signatureprograms/the-service-code-customer-service-skills/", label: "The Service Code" },
    { href: "/signatureprograms/sell-smart-sales-skills/", label: "Sell Smart" },
    { href: "/signatureprograms/the-deal-makers-negotiation-skills/", label: "The Deal Makers" },
    { href: "/signatureprograms/project-management-masterclass/", label: "Project Management" },
    { href: "/signatureprograms/finance-simplified-finance-for-non-financials/", label: "Finance Simplified" },
    { href: "/signatureprograms/masterclass-train-the-trainer/", label: "HNI TOT Masterclass" },
  ],
  media: [
    { href: "/podcasts/", label: "Podcasts" },
    { href: "/media/", label: "Studio" },
    { href: "/blog/", label: "Blog" },
  ],
} satisfies Record<string, MenuItem[]>;

type MenuLinksProps = {
  items: MenuItem[];
  desktop?: boolean;
  arrows?: boolean;
  narrow?: boolean;
  active?: string;
};

export function MenuLinks({ items, desktop = false, arrows = false, narrow = false, active }: MenuLinksProps) {
  return items.map(({ href, label, compactHref, isNew, desktopClass }) => {
    const url = desktop ? href : (compactHref ?? href);
    const selected = active === url;
    const current = url === "/blog/" ? "current_page_item" : "current-menu-item";
    const classes = ["menu-item", desktop && desktopClass, selected && current, selected && "active"]
      .filter(Boolean)
      .join(" ");
    return (
      <li className={classes} key={label} data-cols={narrow ? 1 : undefined}>
        <Link href={url} prefetch={url === "#" ? false : undefined}>
          {arrows && <i className="fas fa-angle-right" />}
          {label}
          {desktop && isNew && <span className="tip">new</span>}
        </Link>
      </li>
    );
  });
}

export function Header() {
  return (
    <div className="header-wrapper header-reveal">
      <header id="header" className="header-builder header-builder-p header-loaded">
        <div className="site-block">
          <div className="container-fluid">
            <div className="section-row layout-row top-row nav design-6f2e7cb no-padding section-row-has-fill site-inner-container design-f46b441">
              <ContainerRow className="align-items-center">
                <Column className="flex-1">
                  <Link aria-label="+966551750906" className="site-sicon-box-link" href="tel:+966551750906">
                    <div className="site-sicon-box design-6b47780 custom-icon-weight mb-0 design-4bca9d1 style_1 default-icon">
                      <div className="site-sicon-default">
                        <div className="site-just-icon-wrapper site-icon none tw:text-white! tw:text-[16.8px]! tw:mr-[8px]!">
                          <i className="site-icon-callin" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h6 className="site-sicon-title">+966551750906</h6>
                      </div>
                    </div>
                  </Link>
                  <span className="separator d-none d-sm-block tw:[border-left-width:1px]! tw:h-[16px]! tw:[border-left-color:rgba(255,255,255,0.25)]!" />
                  <Link aria-label="cr@hni.com.sa" className="site-sicon-box-link" href="mailto:cr@hni.com.sa">
                    <div className="site-sicon-box design-a5fd961 custom-icon-weight mb-0 design-4bca9d1 style_1 default-icon">
                      <div className="site-sicon-default">
                        <div className="site-just-icon-wrapper site-icon none tw:text-white! tw:text-[16.8px]! tw:mr-[8px]!">
                          <i className="site-icon-envolope" />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h6 className="site-sicon-title">cr@hni.com.sa</h6>
                      </div>
                    </div>
                  </Link>
                  <span className="separator d-none d-sm-block tw:[border-left-width:1px]! tw:h-[16px]! tw:[border-left-color:rgba(255,255,255,0.25)]!" />
                  <div className="share-links design-c637547 m-r-n-sm">
                    <Link
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="share-youtube"
                      href="https://www.youtube.com/@HNI-Learning"
                      aria-label="Youtube"
                    ></Link>{" "}
                    <Link
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="share-instagram"
                      href="https://www.instagram.com/human_network_international/"
                      aria-label="Instagram"
                    ></Link>{" "}
                    <Link
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="share-linkedin"
                      href="http://www.linkedin.com/company/hni-training-&amp;-coaching"
                      aria-label="LinkedIn"
                    ></Link>{" "}
                  </div>
                </Column>
                <Column className="flex-auto d-none d-md-block">
                  <ul
                    id="menu-quick-links"
                    className="design-5c2e8da secondary-menu main-menu mega-menu menu-hover-line menu-hover-underline show-arrow"
                  >
                    <li className="menu-item narrow">
                      <Link href="/media/">Studio</Link>
                    </li>
                    <li className="menu-item narrow">
                      <Link href="/blog/">Blog</Link>
                    </li>
                    <li className="menu-item narrow">
                      <Link href="/join-us/">Join Us</Link>
                    </li>
                  </ul>
                </Column>
              </ContainerRow>
            </div>
            <div className="section-row layout-row top-row header-main design-6239f40 no-padding section-row-has-fill site-inner-container design-f46b441">
              <ContainerRow className="align-items-center">
                <Column className="flex-auto design-afcf430">
                  <div className="logo logo-transition">
                    <Link aria-label="Site Logo" href="/" rel="home">
                      <Image
                        unoptimized
                        className="img-responsive standard-logo retina-logo"
                        width={1024}
                        height={327}
                        src="/media/2025/03/Chosen-logo-ai-1-e1678902838330-1024x327-1.png"
                        alt="HNI Saudi Arabia"
                      />
                    </Link>
                  </div>
                </Column>
                <Column className="flex-1">
                  <ul
                    id="menu-main-menu"
                    className="design-66cd1d7 main-menu mega-menu menu-hover-line menu-hover-underline show-arrow"
                  >
                    <li className="menu-item menu-item-has-children has-sub narrow">
                      <Link prefetch={false} href="#">
                        About Us
                      </Link>
                      <div className="popup">
                        <div className="inner">
                          <ul className="sub-menu site-narrow-sub-menu">
                            <MenuLinks items={menus.about} desktop narrow arrows />
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub wide pos-fullwidth col-6">
                      <Link prefetch={false} href="#">
                        Our Solutions
                      </Link>
                      <div className="popup" data-popup-mw="850">
                        <div className="inner">
                          <ul className="sub-menu site-wide-sub-menu">
                            <li className="menu-item menu-block-item" data-cols="2">
                              <div className="menu-block menu-block-after">
                                <div className="site-block">
                                  <div
                                    id="3cols-banner"
                                    className="section-row layout-row row top-row design-3361243 design-f46b441"
                                  >
                                    <Column className="col-md-12 design-f2b9f94">
                                      <div className="site-ibanner interactive-banner-wrap-8dae9317ccf3038c12079dfe0642847b site-ibe-effect-2 design-906128b navImgTop tw:[background:var(--site-secondary-color)]! tw:[min-height:150px]!">
                                        <div className="banner-effect-wrapper">
                                          <div
                                            className="banner-effect kenBurnsToLeftTop"
                                            style={{
                                              backgroundImage: 'url("/media/2025/05/All-Services.png")',
                                              backgroundSize: "cover",
                                              backgroundPosition: "center",
                                              animationDuration: "30s",
                                            }}
                                          />
                                        </div>
                                        <Image
                                          unoptimized
                                          alt="All Services"
                                          width={1600}
                                          height={1600}
                                          className="site-ibanner-img"
                                          src="/media/2025/05/All-Services.png"
                                          sizes="(max-width: 1600px) 100vw, 1600px"
                                        />
                                        <div className="site-ibanner-desc no-padding d-flex">
                                          <div className="site-ibanner-layer banrTopNav banner-pos-49718f51116c2616c04d313810d40cf1 tw:w-[80%]!">
                                            <div className="ui-btn3-container custom-btn-link-type ui-btn3-center design-0686f6a ui-do_btn">
                                              <Link
                                                className="ui-btn3 ui-btn3-shape-default btn-hover-text-effect hover-text-marquee-up text-uppercase btn btn-md btn-light tw:bg-[rgba(255,255,255,0.01)]! tw:[color:var(--site-light-color)]! tw:text-[12px]! tw:font-medium! tw:tracking-[0.1em]! tw:[padding:0px_0px]!"
                                                href="/service/"
                                              >
                                                <span className="btn-text" data-text="Go to all">
                                                  Go to all
                                                </span>
                                              </Link>
                                            </div>
                                            <h2 className="ui-custom_heading ui-do_custom_heading text-uppercase design-4c6df0d heading-light tw:text-[1.2rem]! tw:[color:var(--site-light-color)]! tw:text-center! tw:font-semibold! tw:tracking-[0.01em]!">
                                              HNI Solutions
                                            </h2>
                                          </div>
                                        </div>
                                        <Link
                                          aria-label="Banner &amp; Featured Image"
                                          className="site-ibanner-link"
                                          href="/service/"
                                        ></Link>
                                      </div>
                                    </Column>
                                  </div>
                                </div>
                              </div>
                            </li>
                            <li className="menu-item menu-item-has-children sub" data-cols="2">
                              <ul className="sub-menu">
                                <MenuLinks items={menus.solutions.slice(0, 6)} desktop arrows />
                              </ul>
                            </li>
                            <li className="menu-item menu-item-has-children sub" data-cols="2">
                              <ul className="sub-menu">
                                <MenuLinks items={menus.solutions.slice(6)} desktop arrows />
                              </ul>
                            </li>
                            <li className="menu-item" data-cols="2"></li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub wide pos-fullwidth col-4">
                      <Link prefetch={false} className="nolink" href="#">
                        Training Programs
                      </Link>
                      <div className="popup">
                        <div className="inner">
                          <ul className="sub-menu site-wide-sub-menu">
                            <li className="menu-item menu-item-has-children sub" data-cols="1">
                              <Link prefetch={false} className="nolink" href="#">
                                Management &amp; Leadership
                              </Link>
                              <ul className="sub-menu">
                                <MenuLinks items={menus.management} desktop arrows />
                              </ul>
                            </li>
                            <li className="menu-item menu-item-has-children sub" data-cols="1">
                              <ul className="sub-menu">
                                <li className="titleNav menu-item menu-item-has-children">
                                  <Link prefetch={false} className="nolink" href="#">
                                    Professional Development
                                  </Link>
                                  <ul className="sub-menu">
                                    <MenuLinks items={menus.development.slice(0, 3)} desktop arrows />
                                  </ul>
                                </li>
                                <li className="titleNav menu-item menu-item-has-children">
                                  <Link prefetch={false} className="nolink" href="#">
                                    Workshops
                                  </Link>
                                  <ul className="sub-menu">
                                    <li className="menu-item">
                                      <Link href="/trainingprograms/hni-ai-programs/">AI Programs</Link>
                                    </li>
                                  </ul>
                                </li>
                              </ul>
                            </li>
                            <li className="menu-item menu-item-has-children sub" data-cols="1">
                              <Link prefetch={false} className="nolink" href="#">
                                Business Skills
                              </Link>
                              <ul className="sub-menu">
                                <MenuLinks items={menus.business} desktop arrows />
                              </ul>
                            </li>
                            <li className="menu-item menu-block-item" data-cols="1">
                              <div className="menu-block menu-block-after">
                                <div className="site-block">
                                  <div
                                    id="3cols-banner"
                                    className="section-row layout-row row top-row design-3361243 design-f46b441"
                                  >
                                    <Column className="col-md-12 design-f2b9f94">
                                      <div className="site-ibanner interactive-banner-wrap-8dae9317ccf3038c12079dfe0642847b site-ibe-effect-2 design-6fdadfb tw:[background:var(--site-secondary-color)]!">
                                        <div className="banner-effect-wrapper">
                                          <div
                                            className="banner-effect kenBurnsToLeftTop"
                                            style={{
                                              backgroundImage: 'url("/media/2025/05/All-Training.png")',
                                              backgroundSize: "cover",
                                              backgroundPosition: "center",
                                              animationDuration: "30s",
                                            }}
                                          />
                                        </div>
                                        <Image
                                          unoptimized
                                          alt=""
                                          width={1392}
                                          height={1696}
                                          className="site-ibanner-img"
                                          src="/media/2025/05/All-Training.png"
                                          sizes="(max-width: 1392px) 100vw, 1392px"
                                        />
                                        <div className="site-ibanner-desc no-padding d-flex">
                                          <div className="site-ibanner-layer banner-pos-49718f51116c2616c04d313810d40cf1 tw:w-[80%]!">
                                            <div className="ui-btn3-container custom-btn-link-type ui-btn3-center design-6d24744 ui-do_btn">
                                              <Link
                                                className="ui-btn3 ui-btn3-shape-default btn-hover-text-effect hover-text-marquee-up btn btn-md btn-light tw:bg-[rgba(255,255,255,0.01)]! tw:[color:var(--site-light-color)]! tw:text-[12px]! tw:font-medium! tw:tracking-[0.1em]! tw:[padding:0px_0px]!"
                                                href="/service/"
                                              >
                                                <span className="btn-text" data-text="Go to all">
                                                  Go to all
                                                </span>
                                              </Link>
                                            </div>
                                            <h2 className="ui-custom_heading ui-do_custom_heading design-f17bd53 heading-light tw:text-[1.2rem]! tw:[color:var(--site-light-color)]! tw:leading-[1.4]! tw:text-center! tw:font-semibold! tw:tracking-[0.01em]!">
                                              Training Programs
                                            </h2>
                                          </div>
                                        </div>
                                        <Link
                                          aria-label="Banner &amp; Featured Image"
                                          className="site-ibanner-link"
                                          href="/trainingprograms/"
                                        ></Link>
                                      </div>
                                    </Column>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub wide pos-fullwidth col-4">
                      <Link prefetch={false} href="#">
                        HNI Signature Tracks
                      </Link>
                      <div className="popup">
                        <div className="inner">
                          <ul className="sub-menu site-wide-sub-menu">
                            <li className="menu-item menu-item-has-children sub" data-cols="1">
                              <ul className="sub-menu">
                                <li className="titleNav menu-item menu-item-has-children">
                                  <Link prefetch={false} className="nolink" href="#">
                                    Transformational Leadership
                                  </Link>
                                  <ul className="sub-menu">
                                    <MenuLinks items={menus.leadership} desktop arrows />
                                  </ul>
                                </li>
                                <li className="titleNav menu-item menu-item-has-children">
                                  <Link prefetch={false} href="#">
                                    Career Development
                                  </Link>
                                  <ul className="sub-menu">
                                    <MenuLinks items={menus.graduates} desktop arrows />
                                  </ul>
                                </li>
                              </ul>
                            </li>
                            <li className="menu-item menu-item-has-children sub" data-cols="1">
                              <ul className="sub-menu">
                                <li className="titleNav menu-item menu-item-has-children">
                                  <Link prefetch={false} href="#">
                                    Signature Programs
                                  </Link>
                                  <ul className="sub-menu">
                                    <MenuLinks items={menus.signature.slice(0, 9)} desktop arrows />
                                  </ul>
                                </li>
                              </ul>
                            </li>
                            <li className="menu-item menu-item-has-children sub" data-cols="1">
                              <ul className="sub-menu">
                                <MenuLinks items={menus.signature.slice(9)} desktop arrows />
                              </ul>
                            </li>
                            <li className="menu-item menu-block-item" data-cols="1">
                              <div className="menu-block menu-block-after">
                                <div className="site-block">
                                  <div
                                    id="3cols-banner"
                                    className="section-row layout-row row top-row design-3361243 design-f46b441"
                                  >
                                    <Column className="col-md-12 design-f2b9f94">
                                      <div className="site-ibanner interactive-banner-wrap-8dae9317ccf3038c12079dfe0642847b site-ibe-effect-2 design-c2ceb83 tw:[background:var(--site-secondary-color)]! tw:[min-height:400px]!">
                                        <div className="banner-effect-wrapper">
                                          <div
                                            className="banner-effect kenBurnsToLeftTop"
                                            style={{
                                              backgroundImage: 'url("/media/2025/05/All-Tracks.png")',
                                              backgroundSize: "cover",
                                              backgroundPosition: "center",
                                              animationDuration: "30s",
                                            }}
                                          />
                                        </div>
                                        <Image
                                          unoptimized
                                          alt=""
                                          width={928}
                                          height={1152}
                                          className="site-ibanner-img"
                                          src="/media/2025/05/All-Tracks.png"
                                          sizes="(max-width: 928px) 100vw, 928px"
                                        />
                                        <div className="site-ibanner-desc no-padding d-flex">
                                          <div className="site-ibanner-layer banner-pos-4c986031c0d91294d8dba261c8b7a8e5 tw:w-[100%]!">
                                            <div className="ui-btn3-container custom-btn-link-type ui-btn3-center design-fdbb6e4 ui-do_btn">
                                              <Link
                                                className="ui-btn3 ui-btn3-shape-default btn-hover-text-effect hover-text-marquee-up btn btn-md btn-light tw:bg-[rgba(255,255,255,0.01)]! tw:[color:var(--site-light-color)]! tw:text-[12px]! tw:font-medium! tw:tracking-[0.1em]! tw:[padding:0px_0px]!"
                                                href="/service/"
                                              >
                                                <span className="btn-text" data-text="Go To All">
                                                  Go To All
                                                </span>
                                              </Link>
                                            </div>
                                            <h2 className="ui-custom_heading ui-do_custom_heading design-972e15d heading-light tw:text-[1.2rem]! tw:[color:var(--site-light-color)]! tw:leading-[1.4]! tw:text-center! tw:font-semibold! tw:tracking-[0.01em]!">
                                              Signature Tracks
                                            </h2>
                                          </div>
                                        </div>
                                        <Link
                                          aria-label="Banner &amp; Featured Image"
                                          className="site-ibanner-link"
                                          href="/signatureprograms/"
                                        ></Link>
                                      </div>
                                    </Column>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item narrow">
                      <Link href="/awards/">Awards</Link>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub narrow">
                      <Link prefetch={false} href="#">
                        Insights
                      </Link>
                      <div className="popup">
                        <div className="inner">
                          <ul className="sub-menu site-narrow-sub-menu">
                            <MenuLinks items={menus.media} desktop narrow arrows />
                          </ul>
                        </div>
                      </div>
                    </li>
                  </ul>
                  <div className="ui-btn3-container butGetQuote ui-btn3-left design-3a4ffa1 ui-do_btn">
                    <Link
                      className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up btn btn-md btn-primary"
                      href="/get-in-touch/"
                    >
                      <span className="btn-text" data-text="Get in touch">
                        Get in touch
                      </span>
                    </Link>
                  </div>
                  <div className="searchform-popup search-popup design-d5cd24b mt-1 me-1 me-sm-3 simple-popup simple-search-layout search-dropdown search-rounded">
                    <Link prefetch={false} className="search-toggle" role="button" aria-label="Search Toggle" href="#">
                      <i className="site-icon-magnifier" />
                      <span className="search-text">Search</span>
                    </Link>
                    <form action="/" method="get" className="searchform search-layout-simple">
                      <div className="searchform-fields">
                        <span className="text">
                          <input
                            name="s"
                            type="text"
                            defaultValue=""
                            placeholder="Search for HNI site contents"
                            autoComplete="off"
                          />
                        </span>
                        <span className="button-wrap">
                          <button className="btn btn-special" aria-label="Search" type="submit">
                            <i className="site-icon-magnifier" />
                          </button>
                        </span>
                      </div>
                      <div className="search-lists" />
                    </form>
                  </div>
                  <Link
                    prefetch={false}
                    aria-label="Mobile Menu"
                    aria-expanded="false"
                    href="#"
                    className="mobile-toggle design-b3aff91"
                  >
                    <i className="fas fa-bars" />
                  </Link>
                </Column>
              </ContainerRow>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export function MobileMenu() {
  return (
    <>
      <div className="panel-overlay" />
      <Link prefetch={false} href="#" role="button" aria-label="Close the Mobile Menu" className="side-nav-panel-close">
        <svg width="1.5rem" height="1.5rem" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <g id="cross">
            <line stroke="#fff" strokeWidth="2px" x1="7" x2="25" y1="7" y2="25"></line>
            <line stroke="#fff" strokeWidth="2px" x1="7" x2="25" y1="25" y2="7"></line>
          </g>
        </svg>
      </Link>
      <div id="side-nav-panel" className="panel-right">
        <div className="mobile-tabs">
          <ul role="tablist" className="mobile-tab-items nav nav-fill nav-tabs">
            <li role="presentation" className="mobile-tab-item nav-item active" data-pane="menu-sidebar">
              <Link prefetch={false} role="tab" href="#" rel="nofollow noopener">
                Main Menu
              </Link>
            </li>
            <li role="presentation" className="mobile-tab-item nav-item" data-pane="menu-secondary">
              <Link prefetch={false} role="tab" href="#" rel="nofollow noopener">
                Top Menu
              </Link>
            </li>
          </ul>
          <div className="mobile-tab-content">
            <div role="tabpanel" className="menu-wrap tab-pane active" data-tab="menu-sidebar">
              <ul id="menu-main-menu-mobile" className="mobile-menu accordion-menu">
                <li className="menu-item menu-item-has-children has-sub">
                  <Link prefetch={false} href="#">
                    About Us
                  </Link>
                  <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                  <ul className="sub-menu">
                    <MenuLinks items={menus.about} arrows />
                  </ul>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <Link prefetch={false} href="#">
                    Our Solutions
                  </Link>
                  <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                  <ul className="sub-menu">
                    <MenuLinks items={menus.solutions} arrows />
                  </ul>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <Link prefetch={false} href="#">
                    Training Programs
                  </Link>
                  <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                  <ul className="sub-menu">
                    <li className="menu-item menu-item-has-children has-sub">
                      <Link prefetch={false} href="#">
                        <i className="fas fa-angle-right" />
                        Management &amp; Leadership
                      </Link>
                      <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                      <ul className="sub-menu">
                        <MenuLinks items={menus.management} />
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <Link prefetch={false} href="#">
                        <i className="fas fa-angle-right" />
                        Professional Development
                      </Link>
                      <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                      <ul className="sub-menu">
                        <MenuLinks items={menus.development} />
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <Link prefetch={false} href="#">
                        <i className="fas fa-angle-right" />
                        Workshops
                      </Link>
                      <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                      <ul className="sub-menu">
                        <li className="menu-item">
                          <Link href="/trainingprograms/hni-ai-programs/">AI Programs</Link>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <Link prefetch={false} href="#">
                        <i className="fas fa-angle-right" />
                        Business Skills
                      </Link>
                      <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                      <ul className="sub-menu">
                        <MenuLinks items={menus.business} />
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <Link prefetch={false} href="#">
                    HNI Signature Tracks
                  </Link>
                  <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                  <ul className="sub-menu">
                    <li className="menu-item menu-item-has-children has-sub">
                      <Link prefetch={false} href="#">
                        <i className="fas fa-angle-right" />
                        Transformational Leadership
                      </Link>
                      <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                      <ul className="sub-menu">
                        <MenuLinks items={menus.leadership} />
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <Link prefetch={false} href="#">
                        <i className="fas fa-angle-right" />
                        Career Development
                      </Link>
                      <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                      <ul className="sub-menu">
                        <MenuLinks items={menus.graduates} />
                      </ul>
                    </li>
                    <li className="menu-item menu-item-has-children has-sub">
                      <Link prefetch={false} href="#">
                        <i className="fas fa-angle-right" />
                        Signature Programs
                      </Link>
                      <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                      <ul className="sub-menu">
                        <MenuLinks items={menus.signature} />
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="menu-item">
                  <Link href="/awards/">Awards</Link>
                </li>
                <li className="menu-item menu-item-has-children has-sub">
                  <Link prefetch={false} href="#">
                    Insights
                  </Link>
                  <span tabIndex={0} aria-label="Open Submenu" className="arrow" role="button" />
                  <ul className="sub-menu">
                    <MenuLinks items={menus.media} arrows />
                  </ul>
                </li>
              </ul>
            </div>
            <div role="tabpanel" className="menu-wrap tab-pane" data-tab="menu-secondary">
              <ul id="menu-quick-links-1" className="mobile-menu accordion-menu">
                <li className="menu-item">
                  <Link href="/media/">Studio</Link>
                </li>
                <li className="menu-item">
                  <Link href="/blog/">Blog</Link>
                </li>
                <li className="menu-item">
                  <Link href="/join-us/">Join Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="share-links">
          <Link
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="share-youtube"
            href="https://www.youtube.com/@HNI-Learning"
            aria-label="Youtube"
          ></Link>
          <Link
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="share-instagram"
            href="https://www.instagram.com/human_network_international/"
            aria-label="Instagram"
          ></Link>
          <Link
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="share-linkedin"
            href="http://www.linkedin.com/company/hni-training-&amp;-coaching"
            aria-label="LinkedIn"
          ></Link>
        </div>
      </div>
    </>
  );
}
