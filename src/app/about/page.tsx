import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { involvement } from "@/content/involvement";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About",
  "Yasesvi Reddy Pebbeti’s software engineering background, student leadership, and community involvement.",
  "/about",
);

export default function About() {
  return (
    <div className="shell page-content about-page">
      <p className="eyebrow">About / {profile.location}</p>
      <h1>
        Engineering background<span className="accent">.</span>
      </h1>
      <p className="page-intro">{profile.background}</p>
      <p className="about-direction">{profile.about}</p>
      <Link href="/resume" className="text-link">
        View resume <ArrowUpRight size={18} />
      </Link>
      <section
        className="section involvement-section"
        aria-labelledby="involvement-title"
      >
        <div className="section-heading">
          <p className="eyebrow">Outside the classroom</p>
          <h2 id="involvement-title">Leadership & involvement</h2>
        </div>
        <div className="involvement-list">
          {involvement.map((item) => (
            <article key={item.organization}>
              <p className="mono">{item.dates}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="organization">{item.organization}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
