import Link from "next/link";
export function Portfolio() {
  return (
    <>
      <section className="page-top page-header-2">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div>
                <h1 className="page-title">Portfolios</h1>
              </div>
              <nav aria-label="breadcrumb" className="breadcrumbs-wrap">
                <ul className="breadcrumb">
                  <li className="home">
                    <Link href="/" title="Go to Home Page">
                      <span>Home</span>
                    </Link>
                    <i className="delimiter"></i>
                  </li>
                  <li>
                    <span>Portfolios</span>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <main id="main" className="column1 boxed">
        <div className="container">
          <div className="row main-content-wrap">
            <div className="main-content col-lg-12">
              <div id="content">
                <div className="page-portfolios portfolios-grid clearfix hubdata site-ajax-load load-ajax">
                  <div className="clearfix portfolio-row portfolios-container portfolio-row-4 default">
                    <article className="portfolio portfolio-grid portfolio-col-4 post-6601 type-portfolio hentry">
                      <h3 className="entry-title" style={{ display: "none" }}>
                        HNI Services
                      </h3>
                      <span className="vcard" style={{ display: "none" }}>
                        <span className="fn">
                          <Link href="/author/imholdinguk/" rel="author">
                            imholdingUk
                          </Link>
                        </span>
                      </span>
                      <span className="updated" style={{ display: "none" }}>
                        2025-05-17T18:25:36+00:00
                      </span>
                      <div className="portfolio-item default">
                        <Link className="text-decoration-none portfolio-link" href="/portfolio/hni-services/">
                          <span className="thumb-info thumb-info-lighten">
                            <span className="thumb-info-wrapper">
                              <img
                                className="img-responsive"
                                src="/media/ui/placeholder.jpg"
                                alt="Porto Placeholder"
                                width="800"
                                height="640"
                              />
                              <span className="thumb-info-title">
                                <span className="thumb-info-inner">HNI Services</span>
                              </span>
                              <span className="thumb-info-action">
                                <span className="thumb-info-action-icon thumb-info-action-icon-dark opacity-8">
                                  <i className="fa fa-link"></i>
                                </span>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
