import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import type { CaseStudy } from "../../content/work";
import { DiagonalArrow } from "./Arrow";
import { EvidenceLinks } from "./EvidenceLinks";

export function WorkEntry({ study }: { study: CaseStudy }): ReactElement {
  return (
    <article>
      <Link className="project" to={study.to}>
        <h3>{study.name}</h3>
        <span>
          Read case study <DiagonalArrow />
        </span>
      </Link>
      <p className="mt-6 max-w-prose">{study.summary}</p>
      <details className="mt-4 max-w-prose">
        <summary className="cursor-pointer font-mono text-meta">Role and outcomes</summary>
        <p className="mt-4">{study.role}</p>
        <ul className="bullet-list my-4 space-y-2">
          {study.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
        <EvidenceLinks links={study.evidence} />
      </details>
    </article>
  );
}
