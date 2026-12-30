import type { Project } from "@/types/portfolio";
import { TenantDemo } from "./tenant-demo";
import { SortingDemo } from "./sorting-demo";
function PathDiagram({ kind }: { kind: "nutrition" | "plant" }) {
  const nutrition = kind === "nutrition";
  return (
    <figure className={`diagram pipeline-diagram ${kind}`}>
      <div className="diagram-top">
        <span className="mono">
          {nutrition
            ? "Separate inputs / separate evaluations"
            : "Image / classification / recommendation"}
        </span>
      </div>
      <svg
        viewBox="0 0 520 290"
        role="img"
        aria-label={
          nutrition
            ? "Eye images feed MobileNetV2. Hematological measurements separately feed Decision Tree, Random Forest and Support Vector Machine."
            : "Image upload feeds a Django backend and VGG16 classifier, producing a disease prediction and matching recommendation."
        }
      >
        <g
          className="diagram-lines"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          {nutrition ? (
            <>
              <path d="M170 90H235M170 205H235" />
              <path d="m225 85 10 5-10 5m0 105 10 5-10 5" />
            </>
          ) : (
            <>
              <path d="M260 74v35m0 63v35" />
              <path d="m255 99 5 10 5-10m-10 98 5 10 5-10" />
            </>
          )}
        </g>
        {nutrition ? (
          <>
            <g className="svg-box">
              <rect x="20" y="55" width="150" height="70" rx="2" />
              <rect x="235" y="55" width="265" height="70" rx="2" />
              <rect x="20" y="165" width="150" height="80" rx="2" />
              <rect x="235" y="165" width="265" height="80" rx="2" />
            </g>
            <g className="svg-text">
              <text x="95" y="94">
                Eye images
              </text>
              <text x="368" y="86">
                MobileNetV2
              </text>
              <text className="svg-small" x="368" y="108">
                Transfer learning
              </text>
              <text x="95" y="200">
                Hematological
              </text>
              <text x="95" y="222">
                measurements
              </text>
              <text x="368" y="197">
                Decision Tree / Random Forest
              </text>
              <text x="368" y="219">
                Support Vector Machine
              </text>
            </g>
          </>
        ) : (
          <>
            <g className="svg-box">
              <rect x="100" y="15" width="320" height="60" rx="2" />
              <rect x="100" y="110" width="320" height="62" rx="2" />
              <rect x="100" y="207" width="320" height="60" rx="2" />
            </g>
            <g className="svg-text">
              <text x="260" y="51">
                Image upload
              </text>
              <text x="260" y="147">
                Django backend → VGG16
              </text>
              <text x="260" y="233">
                Disease prediction
              </text>
              <text className="svg-small" x="260" y="254">
                Matching recommendation
              </text>
            </g>
          </>
        )}
      </svg>
      <div className="mobile-pipeline">
        {nutrition ? (
          <>
            <p>Eye images → MobileNetV2</p>
            <p>
              Hematological measurements → Decision Tree, Random Forest, Support
              Vector Machine
            </p>
          </>
        ) : (
          <>
            <p>Image upload</p>
            <span aria-hidden="true">↓</span>
            <p>Django backend → VGG16</p>
            <span aria-hidden="true">↓</span>
            <p>Disease prediction → matching recommendation</p>
          </>
        )}
      </div>
      <figcaption>
        {nutrition
          ? "Academic anemia screening · no clinical validation"
          : "Application architecture · conceptual illustration"}
      </figcaption>
    </figure>
  );
}
export function ProjectVisual({
  kind,
  compact = false,
}: {
  kind: Project["visual"];
  compact?: boolean;
}) {
  switch (kind) {
    case "tenant":
      return compact ? <TenantArchitecture /> : <TenantDemo />;
    case "sorting":
      return <SortingDemo />;
    case "nutrition":
    case "plant":
      return <PathDiagram kind={kind} />;
    default:
      return null;
  }
}
function TenantArchitecture() {
  return (
    <figure className="diagram architecture-diagram">
      <div className="diagram-top">
        <span className="mono">
          One shared frontend / configured per tenant
        </span>
      </div>
      <svg
        viewBox="0 0 520 260"
        role="img"
        aria-label="Atlas, Grove, and Forma example subdomains select tenant configuration, then share React components to render tenant interfaces."
      >
        <g fill="none" stroke="currentColor" className="diagram-lines">
          <path d="M95 80v35h330V80M260 80v75M260 195v25" />
          <path d="m255 145 5 10 5-10m-10 55 5 10 5-10" />
        </g>
        <g className="svg-box">
          <rect x="25" y="30" width="140" height="50" />
          <rect x="190" y="30" width="140" height="50" />
          <rect x="355" y="30" width="140" height="50" />
          <rect x="135" y="155" width="250" height="40" />
          <rect x="85" y="220" width="350" height="30" />
        </g>
        <g className="svg-text">
          <text x="95" y="60">
            atlas.example.com
          </text>
          <text x="260" y="60">
            grove.example.com
          </text>
          <text x="425" y="60">
            forma.example.com
          </text>
          <text x="260" y="180">
            Tenant configuration
          </text>
          <text x="260" y="240">
            Shared React components → tenant interface
          </text>
        </g>
      </svg>
      <div className="mobile-pipeline">
        <p>atlas / grove / forma.example.com</p>
        <span aria-hidden="true">↓</span>
        <p>Tenant configuration</p>
        <span aria-hidden="true">↓</span>
        <p>Shared React components</p>
        <span aria-hidden="true">↓</span>
        <p>Tenant-specific interface</p>
      </div>
      <figcaption>
        Conceptual architecture · fictional reserved example domains
      </figcaption>
    </figure>
  );
}
