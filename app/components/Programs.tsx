import Link from "next/link";
import type { ReactNode } from "react";
import { PageFrame } from "./PageFrame";
import {
  Accordion,
  Column,
  ContainerRow,
  IconCard,
  InfoList,
  ModuleTopics,
  SectionImage,
  TextBlock,
  type Picture,
} from "./Sections";
import training from "@/app/content/training/pages.json";
import signature from "@/app/content/signature/pages.json";
import services from "@/app/content/service/pages.json";
import programs from "@/app/content/programs.json";

type Heading = { label: string; title: string };
type Card = { title: string; icon: string; description: string };
type Steps = Heading & {
  background: string;
  align: string;
  items: { number: string; title: string; description: string }[];
};
type Program = {
  article: string;
  hero: Heading & {
    parent: string;
    parentHref?: string;
    name: string;
    description: string;
    action: string;
    caption: string;
    image: Picture | { heading: string; src: string };
  };
  facts?: { label: string; value: string }[];
  overview: Heading & { paragraphs: string[]; items?: string[]; image: Picture };
  cards?: Heading & { description?: string; items: Card[] };
  outcomes?: { background: string; label?: string; title: string; description?: string; items: string[] };
  outline?: Heading & { panels: { id: string; title: string; content: string | string[]; open?: boolean }[] };
  steps?: Steps;
  deliveryBackground?: string;
  audience?: { label?: string; title?: string; description: string; items: string[] };
  related?: (Heading & { background?: string; links: string[] })[];
  questions: { id: string; title: string; content: string }[];
  enquiry: { title: string; description: string };
};

const pages: Record<string, Program> = { ...training.pages, ...signature, ...services };
const catalog: Record<string, { title: string; summary?: Card }> = programs;

const columns = "section-row layout-row inner-row row section-row-o-equal-height section-row-flex";
const white = { color: "#ffffff" };

function Section({
  name,
  background,
  service,
  align,
  children,
}: {
  name: string;
  background: string;
  service: boolean;
  align?: boolean;
  children: ReactNode;
}) {
  const classes = [
    "section-row layout-row",
    !service && "row",
    "top-row",
    name,
    background,
    "section-row-has-fill",
    align && "section-row-o-equal-height",
    align && !service && "section-row-o-content-middle",
    align && "section-row-flex",
    service && "site-inner-container",
    "design-f46b441",
  ];
  return (
    <div data-full-width="true" className={classes.filter(Boolean).join(" ")}>
      {service ? <ContainerRow className={align ? "align-items-center" : ""}>{children}</ContainerRow> : children}
    </div>
  );
}

function SectionTitle({
  label,
  title,
  center = false,
  light = false,
}: Heading & { center?: boolean; light?: boolean }) {
  const base = "ui-custom_heading ui-do_custom_heading";
  const position = center ? "" : "align-left";
  return (
    <>
      <div
        className={`${base} spacing-9b2fa14 design-43bb8bd ${position} text-uppercase ${light ? "type-4c8d2d5" : center ? "type-4d73a09" : "type-de024e0"}`}
      >
        {label}
      </div>
      <h2
        className={`${base} spacing-587259e design-43bb8bd ${position} ${light ? "type-47fa3c8" : center ? "type-44bea37" : "type-71e982a"}`}
      >
        {title}
      </h2>
    </>
  );
}

function Hero({ hero, service }: { hero: Program["hero"]; service: boolean }) {
  const { parent, parentHref, name, label, title, description, action, image, caption } = hero;
  return (
    <Section name="ksa-hero" background="spacing-6ed7bf9" service={service} align>
      <Column className="col-md-7 spacing-4d46119">
        <TextBlock className="spacing-dac3a74 design-31c9290">
          <p style={{ ...white, fontSize: "14px" }}>
            <Link href="/" style={white}>
              Home
            </Link>
            {"  /  "}
            {parentHref ? (
              <Link href={parentHref} style={white}>
                {parent}
              </Link>
            ) : (
              parent
            )}
            {"  /  "}
            {name}
          </p>
        </TextBlock>
        <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
          {label}
        </div>
        <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
          {title}
        </h1>
        <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
          {description}
        </p>
        <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
          <Column className="col-md-2-5">
            <RequestButton align="left">{action}</RequestButton>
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
        {"heading" in image ? (
          <div className="block-single_image block-content_element ui-align_center spacing-b28e1d7 ksa-img-hero design-ea06de1">
            <div className="column-content">
              <h2 className="block-heading block-singleimage_heading">{image.heading}</h2>
              <div className="ui-single_image-wrapper">
                <img className="ui-single_image-img" src={image.src} alt="external" loading="lazy" />
              </div>
            </div>
          </div>
        ) : (
          <SectionImage className="spacing-b28e1d7 ksa-img-hero" {...image} />
        )}
        <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">{caption}</p>
      </Column>
    </Section>
  );
}

function DeliverySteps({ steps, service }: { steps: Steps; service: boolean }) {
  const light = steps.background === "spacing-7cf8a30";
  return (
    <Section name="ksa-steps" background={steps.background} service={service}>
      <Column>
        <SectionTitle label={steps.label} title={steps.title} center={steps.align === "center"} light={light} />
        <div className={columns}>
          {steps.items.map(({ number, title, description }) => (
            <Column key={number} className={light ? "col-md-3 spacing-5bc6287" : "col-md-3 spacing-aec7d2f"}>
              <div
                className={`ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left ${light ? "type-1308b38" : "type-58566a0"}`}
              >
                {number}
              </div>
              <h3
                className={`ui-custom_heading ui-do_custom_heading design-43bb8bd align-left ${light ? "type-29c6a87" : "type-b3fe09b"}`}
              >
                {title}
              </h3>
              <p
                className={`ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left ${light ? "type-d48cb67" : "type-cfd08fd"}`}
              >
                {description}
              </p>
            </Column>
          ))}
        </div>
      </Column>
    </Section>
  );
}

function RelatedCard({ href }: { href: string }) {
  const summary = catalog[href]?.summary;
  if (!summary) throw new Error(`Missing related program summary for ${href}`);
  const { title, icon, description } = summary;
  return (
    <Column className="col-md-4 spacing-aec7d2f">
      <IconCard title={title} icon={icon}>
        {description}
        <Link className="site-sicon-read xx" href={href} title={title}>
          {href.startsWith("/trainingprograms/") ? "View Course" : "View Program"}
          <span> »</span>
        </Link>
      </IconCard>
    </Column>
  );
}

export function ProgramPage({ path }: { path: string }) {
  const service = Object.hasOwn(services, path);
  const {
    article,
    hero,
    facts,
    overview,
    cards,
    outcomes,
    outline,
    steps,
    deliveryBackground,
    audience,
    related,
    questions,
    enquiry,
  } = pages[path];
  return (
    <PageFrame article={article} single boxed={!service} sidebar={service ? "category" : undefined}>
      <div className="sections">
        <Hero hero={hero} service={service} />
        {facts && (
          <Section name="ksa-facts" background="spacing-8fe5366" service={service}>
            <Column>
              <div className={columns}>
                {facts.map(({ label, value }) => (
                  <Column key={label} className="col-md-3 spacing-aec7d2f">
                    <p className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left text-uppercase type-dd84a88">
                      {label}
                    </p>
                    <p className="ui-custom_heading ui-do_custom_heading spacing-e2483da design-43bb8bd align-left type-3754be8">
                      {value}
                    </p>
                  </Column>
                ))}
              </div>
            </Column>
          </Section>
        )}
        <Section name="ksa-split" background={service ? "spacing-91d0a52" : "spacing-fc0df97"} align service={service}>
          <Column className="col-md-6 spacing-454c27f">
            <SectionTitle label={overview.label} title={overview.title} />
            <TextBlock className="design-31c9290">
              {overview.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </TextBlock>
            {overview.items && <ModuleTopics items={overview.items} />}
          </Column>
          <Column className="col-md-6">
            <SectionImage className="spacing-662ab52 ksa-img-overview" {...overview.image} />
          </Column>
        </Section>
        {cards && (
          <Section name="ksa-cards" background="spacing-fc0df97" service={service}>
            <Column>
              <SectionTitle label={cards.label} title={cards.title} />
              {cards.description && (
                <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd align-left type-0163eb4">
                  {cards.description}
                </p>
              )}
              <div className={columns}>
                {cards.items.map(({ title, icon, description }) => (
                  <Column key={title} className="col-md-4 spacing-aec7d2f">
                    <IconCard title={title} icon={icon}>
                      {description}
                    </IconCard>
                  </Column>
                ))}
              </div>
            </Column>
          </Section>
        )}
        {service && steps && <DeliverySteps steps={steps} service />}
        {outcomes && (
          <Section name="ksa-dark" background={outcomes.background} align service={service}>
            <Column className="col-md-5">
              <SectionTitle label={outcomes.label ?? "Learning Outcomes"} title={outcomes.title} light />
              {outcomes.description && (
                <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd align-left type-b026fff">
                  {outcomes.description}
                </p>
              )}
            </Column>
            <Column className="col-md-7">
              <InfoList
                className="site-info-list list-4487bec design-7d9d5d5"
                itemClass="site-info-list-item design-7bfc00b"
                icon="site-info-icon fas fa-check-circle"
                items={outcomes.items}
              />
            </Column>
          </Section>
        )}
        {outline && (
          <Section name="ksa-modules" background="spacing-91d0a52" service={service}>
            <Column className="col-md-5 spacing-4d46119">
              <SectionTitle label={outline.label} title={outline.title} />
            </Column>
            <Column className="col-md-7">
              <Accordion
                panels={outline.panels.map(({ content, ...panel }) => ({
                  ...panel,
                  content: typeof content === "string" ? content : <ModuleTopics items={content} />,
                }))}
              />
            </Column>
          </Section>
        )}
        {!service && steps && <DeliverySteps steps={steps} service={false} />}
        {audience && (
          <Section name="ksa-chips-row" background="spacing-fc0df97" service={service}>
            <Column>
              <SectionTitle
                label={audience.label ?? "Who Should Attend"}
                title={audience.title ?? "Designed For"}
                center
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd type-bcf9f24">
                {audience.description}
              </p>
              <InfoList
                className="site-info-list ksa-chips list-d7a412c design-754d11f"
                itemClass="site-info-list-item design-26e5de5"
                icon="site-info-icon fas fa-check-circle"
                items={audience.items}
              />
            </Column>
          </Section>
        )}
        {related?.map(({ label, title, background, links }) => (
          <Section key={title} name="ksa-links" background={background ?? "spacing-91d0a52"} service={service}>
            <Column>
              <SectionTitle label={label} title={title} center />
              <div className={columns}>
                {links.map((href) => (
                  <RelatedCard key={href} href={href} />
                ))}
              </div>
            </Column>
          </Section>
        ))}
        {deliveryBackground && (
          <DeliverySteps steps={{ ...training.delivery, background: deliveryBackground }} service={false} />
        )}
        <Section name="ksa-faq" background={service ? "spacing-91d0a52" : "spacing-fc0df97"} service={service}>
          <Column className="col-md-5 spacing-4d46119">
            <SectionTitle label="FAQs" title="Frequently Asked Questions" />
            <TextBlock className="design-31c9290">
              <p>
                Still have a question? <Link href="/get-in-touch/">Talk to our Riyadh team</Link>.
              </p>
            </TextBlock>
          </Column>
          <Column className="col-md-7">
            <Accordion panels={questions} />
          </Column>
        </Section>
        <Section name="ksa-cta" background="spacing-3cb9dd0" align service={service}>
          <Column className="col-md-8">
            <h2 className="ui-custom_heading ui-do_custom_heading spacing-09a33c7 design-43bb8bd align-left type-479a186">
              {enquiry.title}
            </h2>
            <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
              {enquiry.description}
            </p>
          </Column>
          <Column className="col-md-4">
            <RequestButton align="right">{hero.action}</RequestButton>
          </Column>
        </Section>
      </div>
    </PageFrame>
  );
}
function RequestButton({ align, children }: { align: "left" | "right"; children: string }) {
  return (
    <div className={`ui-btn3-container ui-btn3-${align} ui-do_btn`}>
      <Link
        className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
        style={{ backgroundColor: "#ffffff", color: "#91195A" }}
        href="/get-in-touch/"
        title={children}
      >
        {children} <i className="ui-btn3-icon fas fa-arrow-right" />
      </Link>
    </div>
  );
}
