import Link from "next/link";
import { profile } from "@/content/profile";
import { Monogram } from "./identity";
export function Footer() {
  return (
    <footer className="shell footer">
      <div className="footer-identity">
        <Monogram />
        <p>
          {profile.name}
          <br />
          <span className="muted">© {new Date().getFullYear()}</span>
        </p>
      </div>
      <div className="footer-links">
        <a href={profile.linkedin}>LinkedIn ↗</a>
        <a href={profile.github}>GitHub ↗</a>
        <Link href="#top">Back to top ↑</Link>
      </div>
    </footer>
  );
}
