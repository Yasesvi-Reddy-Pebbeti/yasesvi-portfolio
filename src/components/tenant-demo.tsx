"use client";
import { useId, useState } from "react";
const tenants = [
  {
    name: "Atlas",
    domain: "atlas.example.com",
    tone: "atlas",
    purpose: "Research library",
    links: ["Collections", "Reports", "Team"],
  },
  {
    name: "Grove",
    domain: "grove.example.com",
    tone: "grove",
    purpose: "Fieldwork workspace",
    links: ["Observations", "Projects", "Team"],
  },
  {
    name: "Forma",
    domain: "forma.example.com",
    tone: "forma",
    purpose: "Design workspace",
    links: ["Library", "Projects", "Team"],
  },
];
export function TenantDemo() {
  const [selected, setSelected] = useState(0);
  const groupId = useId();
  const tenant = tenants[selected];
  return (
    <figure
      className="tenant-demo diagram"
      aria-label="Illustrative multi-tenant routing demonstration"
    >
      <div className="diagram-top">
        <span className="mono">One codebase / many interfaces</span>
        <span className="diagram-index">01—04</span>
      </div>
      <fieldset className="tenant-picker">
        <legend className="sr-only">Select an example tenant</legend>
        {tenants.map((item, index) => (
          <label
            key={item.name}
            className={index === selected ? "selected" : ""}
          >
            <input
              type="radio"
              name={groupId}
              value={item.name}
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            {item.name}
          </label>
        ))}
      </fieldset>
      <ol className="routing-flow">
        <li>
          <span className="flow-number">01</span>
          <div>
            <span className="flow-label">Incoming subdomain</span>
            <strong className="mono">{tenant.domain}</strong>
          </div>
        </li>
        <li>
          <span className="flow-number">02</span>
          <div>
            <span className="flow-label">Configuration selected</span>
            <strong>{tenant.name} · content + theme</strong>
          </div>
        </li>
        <li>
          <span className="flow-number">03</span>
          <div>
            <span className="flow-label">Shared React components</span>
            <strong>Navigation / layout / content</strong>
          </div>
        </li>
      </ol>
      <div
        className={`tenant-preview ${tenant.tone}`}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="flow-label">04 / Tenant-specific presentation</span>
        <div className="tenant-preview-title">
          <strong>{tenant.name}</strong>
          <span>↗</span>
        </div>
        <p>{tenant.purpose}</p>
        <div className="preview-links">
          {tenant.links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </div>
      </div>
      <figcaption>
        Illustrative demo · fictional tenants · no client data
      </figcaption>
    </figure>
  );
}
