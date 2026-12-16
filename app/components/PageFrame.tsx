import { menus, MenuLinks } from "./Header";
import Link from "next/link";

type PageFrameProps = {
  title?: string;
  subtitle?: string;
  homeHref?: string;
  breadcrumbs?: React.ReactNode;
  current?: React.ReactNode;
  boxed?: boolean;
  article?: string;
  single?: boolean;
  sidebar?: "article" | "category" | "news" | "service";
  active?: string;
  children: React.ReactNode;
};

export function PageFrame({
  title,
  subtitle,
  homeHref,
  breadcrumbs,
  current,
  boxed,
  article,
  single,
  sidebar,
  active,
  children,
}: PageFrameProps) {
  const columns = sidebar ? "column2 column2-right-sidebar" : "column1";
  const width = boxed ? "boxed" : "wide clearfix";

  return (
    <>
      {title && (
        <section className="page-top page-header-2">
          <div className={subtitle ? "container hide-title" : "container"}>
            <div className="row">
              <div className="col-lg-12">
                <div className={subtitle ? "d-none" : undefined}>
                  <h1 className={subtitle ? "page-title b-none" : "page-title"}>{title}</h1>
                  {subtitle && <p className="page-sub-title">{subtitle}</p>}
                </div>
                <nav
                  aria-label="breadcrumb"
                  className={subtitle ? "breadcrumbs-wrap breadcrumbs-with-subtitle" : "breadcrumbs-wrap"}
                >
                  <ul className="breadcrumb">
                    <li className="home">
                      <Link href={homeHref ?? "/"} title={homeHref ? "Go to Home Page" : undefined}>
                        <span>Home</span>
                      </Link>
                      <i className="delimiter" />
                    </li>
                    {breadcrumbs}
                    {current || <li aria-current="page">{title}</li>}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </section>
      )}
      <main id="main" className={columns + " " + width + (title ? "" : " no-breadcrumbs")}>
        <div className={boxed ? "container" : "container-fluid"}>
          <div className="row main-content-wrap">
            <div className={sidebar ? "main-content col-lg-9" : "main-content col-lg-12"}>
              {article ? (
                <div id="content" className={single ? "site-single-page" : undefined}>
                  <article className={article}>
                    <div className="page-content">{children}</div>
                  </article>
                </div>
              ) : (
                children
              )}
            </div>
            {sidebar && <Sidebar section={sidebar} active={active} />}
          </div>
        </div>
      </main>
    </>
  );
}

export function Sidebar({ section, active }: { section: NonNullable<PageFrameProps["sidebar"]>; active?: string }) {
  return (
    <div
      className={
        "col-lg-3 sidebar right-sidebar " +
        (section === "category" || section === "service"
          ? "site-site-custom-sidebar-globalsidebar"
          : "site-blog-sidebar")
      }
    >
      <div className="sidebar-content">
        <div id="main-sidebar-menu" className="widget_sidebar_menu main-sidebar-menu">
          <div className="sidebar-menu-wrap">
            <ul id="menu-main-menu-mobile" className="sidebar-menu">
              <li className="menu-item menu-item-has-children has-sub narrow">
                <Link prefetch={false} href="#">
                  About Us
                </Link>
                <span tabIndex={0} className="arrow" aria-label="Open Submenu" />
                <div className="popup">
                  <div className="inner">
                    <ul className="sub-menu site-narrow-sub-menu">
                      <MenuLinks items={menus.about} narrow arrows />
                    </ul>
                  </div>
                </div>
              </li>
              <li
                className={
                  "menu-item menu-item-has-children has-sub narrow" +
                  (section === "service" ? " current-menu-ancestor current-menu-parent active" : "")
                }
              >
                <Link prefetch={false} href="#">
                  Our Solutions
                </Link>
                <span tabIndex={0} className="arrow" aria-label="Open Submenu" />
                <div className="popup">
                  <div className="inner">
                    <ul className="sub-menu site-narrow-sub-menu">
                      <MenuLinks items={menus.solutions} narrow arrows active={active} />
                    </ul>
                  </div>
                </div>
              </li>
              <li className="menu-item menu-item-has-children has-sub narrow">
                <Link prefetch={false} href="#">
                  Training Programs
                </Link>
                <span tabIndex={0} className="arrow" aria-label="Open Submenu" />
                <div className="popup">
                  <div className="inner">
                    <ul className="sub-menu site-narrow-sub-menu">
                      <li className="menu-item menu-item-has-children sub" data-cols="1">
                        <Link prefetch={false} href="#">
                          <i className="fas fa-angle-right" />
                          Management &amp; Leadership
                        </Link>
                        <ul className="sub-menu">
                          <MenuLinks items={menus.management} />
                        </ul>
                      </li>
                      <li className="menu-item menu-item-has-children sub" data-cols="1">
                        <Link prefetch={false} href="#">
                          <i className="fas fa-angle-right" />
                          Professional Development
                        </Link>
                        <ul className="sub-menu">
                          <MenuLinks items={menus.development} />
                        </ul>
                      </li>
                      <li className="menu-item menu-item-has-children sub" data-cols="1">
                        <Link prefetch={false} href="#">
                          <i className="fas fa-angle-right" />
                          Workshops
                        </Link>
                        <ul className="sub-menu">
                          <li className="menu-item">
                            <Link href="/trainingprograms/hni-ai-programs/">AI Programs</Link>
                          </li>
                        </ul>
                      </li>
                      <li className="menu-item menu-item-has-children sub" data-cols="1">
                        <Link prefetch={false} href="#">
                          <i className="fas fa-angle-right" />
                          Business Skills
                        </Link>
                        <ul className="sub-menu">
                          <MenuLinks items={menus.business} />
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
              <li className="menu-item menu-item-has-children has-sub narrow">
                <Link prefetch={false} href="#">
                  HNI Signature Tracks
                </Link>
                <span tabIndex={0} className="arrow" aria-label="Open Submenu" />
                <div className="popup">
                  <div className="inner">
                    <ul className="sub-menu site-narrow-sub-menu">
                      <li className="menu-item menu-item-has-children sub" data-cols="1">
                        <Link prefetch={false} href="#">
                          <i className="fas fa-angle-right" />
                          Transformational Leadership
                        </Link>
                        <ul className="sub-menu">
                          <MenuLinks items={menus.leadership} />
                        </ul>
                      </li>
                      <li className="menu-item menu-item-has-children sub" data-cols="1">
                        <Link prefetch={false} href="#">
                          <i className="fas fa-angle-right" />
                          Career Development
                        </Link>
                        <ul className="sub-menu">
                          <MenuLinks items={menus.graduates} />
                        </ul>
                      </li>
                      <li className="menu-item menu-item-has-children sub" data-cols="1">
                        <Link prefetch={false} href="#">
                          <i className="fas fa-angle-right" />
                          Signature Programs
                        </Link>
                        <ul className="sub-menu">
                          <MenuLinks items={menus.signature} />
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
              <li className="menu-item narrow">
                <Link href="/awards/">Awards</Link>
              </li>
              <li
                className={
                  "menu-item menu-item-has-children has-sub narrow" +
                  (section === "news" ? " current-menu-ancestor current-menu-parent active" : "")
                }
              >
                <Link prefetch={false} href="#">
                  Insights
                </Link>
                <span tabIndex={0} className="arrow" aria-label="Open Submenu" />
                <div className="popup">
                  <div className="inner">
                    <ul className="sub-menu site-narrow-sub-menu">
                      <MenuLinks items={menus.media} narrow arrows active={section === "news" ? "/blog/" : undefined} />
                    </ul>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
