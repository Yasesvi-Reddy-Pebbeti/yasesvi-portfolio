import { publications } from "@/content/publications";
import { patent } from "@/content/patent";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Research",
  "Research publications and a published Indian patent application by Yasesvi Reddy Pebbeti.",
  "/research",
);
export default function Research() {
  return (
    <div className="shell page-content research-page">
      <p className="eyebrow">Research / publications & intellectual property</p>
      <h1>
        Questions worth
        <br />
        investigating<span className="accent">.</span>
      </h1>
      <p className="page-intro">
        Published work in sustainable AI and applied computer vision, alongside
        a published patent application.
      </p>
      <section className="research-section">
        <h2>Publications</h2>
        {publications.map((item, index) => (
          <article className="publication" key={item.title}>
            <span className="mono">0{index + 1}</span>
            <div>
              <p className="eyebrow">
                {item.journal} /{" "}
                <time dateTime={item.published}>{item.date}</time>
              </p>
              <h3>
                <a href={item.url}>{item.title} ↗</a>
              </h3>
              <p className="publication-authors">{item.authors.join(", ")}</p>
              <p className="publication-venue">{item.venue}</p>
              <a className="text-link" href={item.url}>
                Read paper (PDF) ↗
                <span className="sr-only">: {item.title}</span>
              </a>
            </div>
          </article>
        ))}
      </section>
      <section id="patent" className="research-section">
        <h2>Patent application</h2>
        <article className="patent-detail">
          <p className="eyebrow">{patent.status}</p>
          <h3>{patent.title}</h3>
          <dl>
            <div>
              <dt>Application number</dt>
              <dd>{patent.number}</dd>
            </div>
            <div>
              <dt>Country</dt>
              <dd>{patent.country}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{patent.year}</dd>
            </div>
          </dl>
          <p className="muted">
            Published application; this status does not indicate a granted
            patent.
          </p>
          <p className="patent-search-note">
            Search the official Indian patent portal using application number{" "}
            {patent.number}. The portal may require a CAPTCHA.
          </p>
          <a href={patent.searchUrl} className="text-link">
            Search the official patent portal ↗
          </a>
        </article>
      </section>
    </div>
  );
}
