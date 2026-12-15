import { Column, ContainerRow, TextBlock, SectionTitle, Divider, ExpertLink } from "@/app/components/Sections";
import Link from "next/link";
import Reveal from "@/app/components/Reveal";

export function CourseHero({
  banner,
  heading,
  description,
  spacing,
}: {
  banner: string;
  heading: React.ReactNode;
  description: React.ReactNode;
  spacing: string;
}) {
  return (
    <div
      className={`section-row layout-row top-row bgCover HeaderServ overlays overlayMask ${banner} site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441`}
    >
      <ContainerRow>
        <Column className="col-md-6">
          <Reveal as="div" className="site-u-heading mb-0 design-eec740c design-3ab3ada" data-appear-animation="fadeIn">
            <div className="site-u-main-heading">
              <h1 className="tw:text-white!">{heading}</h1>
            </div>
          </Reveal>
          <Reveal
            as="p"
            data-appear-animation="fadeInDown"
            data-appear-animation-delay="500"
            className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
          >
            {description}
          </Reveal>
          <div className={`ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline ${spacing} ui-do_btn`}>
            <ExpertLink delay="500" />
          </div>
        </Column>
        <Column className="col-md-6" />
      </ContainerRow>
    </div>
  );
}
export function CourseDetails({
  format,
  duration,
  languages,
  objectives,
}: {
  format: React.ReactNode;
  duration: React.ReactNode;
  languages: React.ReactNode;
  objectives: React.ReactNode[];
}) {
  return (
    <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! design-f46b441">
      <Column className="col-md-3">
        {[
          { icon: "fas fa-desktop", label: format },
          { icon: "site-icon-clock", label: duration },
          { icon: "far fa-comments", label: languages },
        ].map(({ icon, label }) => (
          <div key={icon} className="site-sicon-box design-9a6a3e5 style_1 default-icon">
            <div className="site-sicon-default">
              <Reveal
                as="div"
                className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-light-color)]! tw:[background:var(--site-primary-light-5)]! tw:text-[32px]!"
                data-appear-animation="fadeInDown"
              >
                <i className={icon} />
              </Reveal>
            </div>
            <div className="site-sicon-header">
              <h3 className="site-sicon-title">{label}</h3>
            </div>
          </div>
        ))}
      </Column>
      <Column className="col-md-9 tw:pr-[50px]! tw:pl-[50px]!">
        <Reveal as="div" className="site-u-heading design-e15ae12 design-3ab3ada" data-appear-animation="fadeInDown">
          <div className="site-u-main-heading">
            <h2 className="tw:[color:var(--site-secondary-color)]!">Learning Objectives</h2>
          </div>
        </Reveal>
        <Divider />
        <ul className="site-info-list design-a7eb36a">
          {objectives.map((objective, index) => (
            <li key={index} className="site-info-list-item design-c34ab2b">
              <i className="site-info-icon fas fa-check" />
              <div className="site-info-list-item-desc">{objective}</div>
            </li>
          ))}
        </ul>
      </Column>
    </div>
  );
}
export function CourseModules({
  banner,
  title,
  children,
}: {
  banner: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      data-full-width="true"
      className={`section-row layout-row row top-row bgCover ${banner} section-row-has-fill section-row-no-padding design-f46b441`}
    >
      <Column>
        <div className="section-row layout-row inner-row row tw:m-0!">
          <Column className="col-md-6" />
          <div className="bgBlur column col-lg-6 design-ff4af61">
            <div className="column-content column-inner">
              <SectionTitle>
                <h2 className="tw:[color:var(--site-light-color)]!">{title}</h2>
              </SectionTitle>
              <Divider light className="tw:mb-[30px]!" />
              {children}
            </div>
          </div>
        </div>
      </Column>
    </div>
  );
}
export function RelatedPrograms({
  title,
  intro,
  links,
}: {
  title: string;
  intro: React.ReactNode;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="section-row layout-row row top-row hni-related-programs design-f46b441">
      <Column>
        <TextBlock>
          <div className="tw:[padding:10px_0_70px]!">
            <h3 className="tw:text-[26px]! tw:text-[#3e3e3e]! tw:mb-[6px]!">{title}</h3>
            <p className="tw:mb-[20px]!">{intro}</p>
            <div className="tw:grid! tw:grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))]! tw:gap-[14px]! tw:max-w-[900px]!">
              {links.map(({ href, label }) => (
                <Link
                  className="tw:flex! tw:justify-between! tw:items-center! tw:[background:#f4f4f4]! tw:[border-left:3px_solid_#901e59]! tw:[padding:16px_20px]! tw:text-[#3e3e3e]! tw:font-semibold! tw:no-underline!"
                  href={href}
                  key={href}
                >
                  {label} <span className="tw:text-[#901e59]!">→</span>
                </Link>
              ))}
            </div>
          </div>
        </TextBlock>
      </Column>
    </div>
  );
}
type AccordionItem = {
  title: React.ReactNode;
  content: React.ReactNode;
  active?: boolean;
  compact?: boolean;
};

export function Accordion({ className, items }: { className: string; items: AccordionItem[] }) {
  return (
    <div className={className} data-view="one-toggle">
      {items.map(({ title, content, active, compact }, index) => (
        <section
          className={`ui-do_toggle toggle${compact ? " tw:mb-[2px]!" : ""}${active ? " active" : ""}`}
          key={index}
        >
          <label role="button" tabIndex={0}>
            {title}
          </label>
          <div className="toggle-content">{content}</div>
        </section>
      ))}
    </div>
  );
}
export function Topics({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="boxFaq-list">
      {items.map((item, index) => (
        <li key={index}>
          <i className="site-info-icon fas fa-check" />
          <span className="tw:text-white!">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProgramBreadcrumb({ signature = false }: { signature?: boolean }) {
  return (
    <li>
      <Link href={signature ? "/signatureprograms/" : "/trainingprograms/"}>
        <span>{signature ? "Signature Programs" : "Training Programs"}</span>
      </Link>
      <i className="delimiter" />
    </li>
  );
}
