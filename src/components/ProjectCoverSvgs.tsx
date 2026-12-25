import React from "react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectCoverArtwork({ variant }: { variant: ProjectItem["coverVariant"] }) {
  if (variant === "monitoring") {
    return (
      <svg viewBox="0 0 420 280" className="w-full h-auto rounded-xl border" style={{ borderColor: "var(--sc-hairline-strong)", backgroundColor: "var(--sc-surface)" }} role="img" aria-label="Monitoring Platform v2 architecture preview">
        <rect x="24" y="24" width="372" height="232" rx="10" fill="var(--sc-canvas)" stroke="var(--sc-hairline)" />
        <text x="44" y="54" fontSize="12" fontWeight="700" fill="var(--sc-ink)">MONITORING-PLATFORM-V2</text>
        <text x="44" y="74" fontSize="12" fill="var(--sc-ink-soft)">FastAPI HTTP SD → Kafka → PostgreSQL</text>
        <rect x="44" y="100" width="96" height="58" rx="6" fill="var(--sc-ink)" />
        <text x="92" y="133" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--sc-canvas)">FastAPI SD</text>
        <line x1="140" y1="129" x2="164" y2="129" stroke="var(--sc-ink)" strokeWidth="2" />
        <rect x="164" y="100" width="96" height="58" rx="6" fill="var(--sc-surface)" stroke="var(--sc-ink)" strokeWidth="1.5" />
        <text x="212" y="133" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--sc-ink)">Kafka</text>
        <line x1="260" y1="129" x2="284" y2="129" stroke="var(--sc-ink)" strokeWidth="2" />
        <rect x="284" y="100" width="92" height="58" rx="6" fill="var(--sc-surface)" stroke="var(--sc-hairline-strong)" />
        <text x="330" y="133" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--sc-ink)">PostgreSQL</text>
        <rect x="44" y="182" width="332" height="46" rx="6" fill="var(--sc-surface)" stroke="var(--sc-hairline)" />
        <text x="60" y="210" fontSize="12" fill="var(--sc-ink-soft)">Azure VNet/NSG · Terraform · Ansible · Alertmanager</text>
      </svg>
    );
  }

  if (variant === "kubeops") {
    return (
      <svg viewBox="0 0 420 280" className="w-full h-auto rounded-xl border" style={{ borderColor: "var(--sc-hairline-strong)", backgroundColor: "var(--sc-surface)" }} role="img" aria-label="KubeOps Agent DevSecOps and Kubernetes cover">
        <rect x="24" y="24" width="372" height="232" rx="10" fill="var(--sc-canvas)" stroke="var(--sc-hairline)" />
        <text x="44" y="54" fontSize="12" fontWeight="700" fill="var(--sc-ink)">KUBEOPS AGENT · DEVSECOPS</text>
        <text x="44" y="74" fontSize="12" fill="var(--sc-ink-soft)">ChatOps → CI/CD Gates → AKS / Helm</text>
        <rect x="44" y="100" width="96" height="58" rx="6" fill="var(--sc-ink)" />
        <text x="92" y="126" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--sc-canvas)">AI Agent</text>
        <text x="92" y="143" textAnchor="middle" fontSize="10" fill="var(--sc-canvas)">Pydantic · TTL</text>
        <line x1="140" y1="129" x2="164" y2="129" stroke="var(--sc-ink)" strokeWidth="2" />
        <rect x="164" y="100" width="96" height="58" rx="6" fill="var(--sc-surface)" stroke="var(--sc-ink)" strokeWidth="1.5" />
        <text x="212" y="126" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--sc-ink)">Sec Gates</text>
        <text x="212" y="143" textAnchor="middle" fontSize="10" fill="var(--sc-ink-soft)">Trivy · OPA</text>
        <line x1="260" y1="129" x2="284" y2="129" stroke="var(--sc-ink)" strokeWidth="2" />
        <rect x="284" y="100" width="92" height="58" rx="6" fill="var(--sc-surface)" stroke="var(--sc-hairline-strong)" />
        <text x="330" y="126" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--sc-ink)">AKS / Helm</text>
        <text x="330" y="143" textAnchor="middle" fontSize="10" fill="var(--sc-ink-soft)">NetworkPolicy</text>
        <rect x="44" y="182" width="332" height="46" rx="6" fill="var(--sc-surface)" stroke="var(--sc-hairline)" />
        <text x="60" y="210" fontSize="12" fill="var(--sc-ink-soft)">Terraform OIDC · Key Vault · SHA-256 Audit</text>
      </svg>
    );
  }

  if (variant === "warehouse") {
    return (
      <svg viewBox="0 0 420 280" className="w-full h-auto rounded-xl border" style={{ borderColor: "var(--sc-hairline-strong)", backgroundColor: "var(--sc-surface)" }} role="img" aria-label="Telecom Sentiment Data Warehouse star schema cover">
        <rect x="24" y="24" width="372" height="232" rx="10" fill="var(--sc-canvas)" stroke="var(--sc-hairline)" />
        <text x="44" y="54" fontSize="12" fontWeight="700" fill="var(--sc-ink)">TELECOM SENTIMENT STAR SCHEMA</text>
        <line x1="210" y1="150" x2="108" y2="105" stroke="var(--sc-ink-soft)" strokeWidth="1.5" />
        <line x1="210" y1="150" x2="312" y2="105" stroke="var(--sc-ink-soft)" strokeWidth="1.5" />
        <line x1="210" y1="150" x2="108" y2="210" stroke="var(--sc-ink-soft)" strokeWidth="1.5" />
        <line x1="210" y1="150" x2="312" y2="210" stroke="var(--sc-ink-soft)" strokeWidth="1.5" />
        <rect x="154" y="128" width="112" height="44" rx="6" fill="var(--sc-ink)" />
        <text x="210" y="154" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--sc-canvas)">FACT_SENTIMENT</text>
        <rect x="52" y="84" width="104" height="34" rx="5" fill="var(--sc-surface)" stroke="var(--sc-hairline-strong)" />
        <text x="104" y="105" textAnchor="middle" fontSize="12" fill="var(--sc-ink)">Dim_Operator</text>
        <rect x="264" y="84" width="104" height="34" rx="5" fill="var(--sc-surface)" stroke="var(--sc-hairline-strong)" />
        <text x="316" y="105" textAnchor="middle" fontSize="12" fill="var(--sc-ink)">Dim_Time</text>
        <rect x="52" y="196" width="104" height="34" rx="5" fill="var(--sc-surface)" stroke="var(--sc-hairline-strong)" />
        <text x="104" y="217" textAnchor="middle" fontSize="12" fill="var(--sc-ink)">Dim_Channel</text>
        <rect x="264" y="196" width="104" height="34" rx="5" fill="var(--sc-surface)" stroke="var(--sc-hairline-strong)" />
        <text x="316" y="217" textAnchor="middle" fontSize="12" fill="var(--sc-ink)">Python ETL</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 280" className="w-full h-auto rounded-xl border" style={{ borderColor: "var(--sc-hairline-strong)", backgroundColor: "#141414" }} role="img" aria-label="Collaborative sharing web platform cover">
      <rect x="24" y="24" width="372" height="232" rx="10" fill="#1d1d1b" stroke="rgba(248,247,244,0.16)" />
      <text x="44" y="54" fontSize="12" fontWeight="700" fill="#f8f7f4">PLATFORME PARTAGE VOISINS</text>
      <text x="44" y="74" fontSize="12" fill="#bdbcb6">Decoupled Spring Boot + React/Angular</text>
      <rect x="44" y="104" width="144" height="72" rx="6" fill="#2a2a27" stroke="rgba(248,247,244,0.22)" />
      <text x="116" y="144" textAnchor="middle" fontSize="12" fontWeight="600" fill="#f8f7f4">React / Angular UI</text>
      <line x1="188" y1="140" x2="232" y2="140" stroke="#f8f7f4" strokeWidth="2" strokeDasharray="4 4" />
      <rect x="232" y="104" width="144" height="72" rx="6" fill="#f8f7f4" />
      <text x="304" y="144" textAnchor="middle" fontSize="12" fontWeight="700" fill="#141414">Spring Boot API</text>
      <text x="44" y="220" fontSize="12" fill="#bdbcb6">Layered REST Controllers · OOP Domain Model</text>
    </svg>
  );
}
