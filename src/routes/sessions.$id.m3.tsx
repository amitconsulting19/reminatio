import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";
import { ModuleBar } from "@/components/ModuleBar";
import { PillButton } from "@/components/PillButton";
import { Drawer } from "@/components/Drawer";
import { useAppStore } from "@/stores/app-store";
import { toast } from "@/stores/toast-store";

export const Route = createFileRoute("/sessions/$id/m3")({
  beforeLoad: ({ location }) =>
    guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: M3Page,
});

type ElemKind = "threat" | "preventive" | "event" | "recovery" | "consequence";

const OPTION_DATA: Record<
  string,
  {
    event: string;
    threats: string[];
    preventive: string[];
    recovery: string[];
    consequences: string[];
  }
> = {
  A: {
    event: "Grid supply loss",
    threats: ["SWIS transmission fault", "Substation failure", "Transformer overload"],
    preventive: ["Grid redundancy check", "Load balancing SLA", "Peak-time throttling"],
    recovery: ["Emergency diesel start", "Priority load shed protocol"],
    consequences: ["Site downtime", "Regulatory penalty", "Production loss"],
  },
  B: {
    event: "Battery capacity shortfall",
    threats: ["Extended cloud cover", "Panel degradation", "Cyclone damage"],
    preventive: ["Battery health monitoring", "Panel inspection cadence", "Cyclone hardening"],
    recovery: ["Auxiliary diesel top-up", "Demand response contract"],
    consequences: ["Partial site brownout", "Reduced processing throughput"],
  },
  C: {
    event: "Fuel supply disruption",
    threats: ["Supplier insolvency", "Road closure", "Fuel price spike"],
    preventive: ["Fuel supply continuity agreement", "On-site fuel storage 30d", "Dual-supplier contract"],
    recovery: ["Contingency reserve allocation", "Fuel airlift protocol"],
    consequences: ["Full site downtime", "Emergency spot fuel cost"],
  },
};

const KIND_STYLE: Record<ElemKind, string> = {
  threat: "border-[color:var(--r200)] bg-r50 text-r600",
  preventive: "border-[color:var(--p200)] bg-p50 text-p400",
  event: "border-p400 bg-p800 text-cream",
  recovery: "border-a100 bg-a50 text-a600",
  consequence: "border-bd bg-white/5 text-g600",
};

function Column({
  title,
  items,
  kind,
  onOpen,
}: {
  title: string;
  items: string[];
  kind: ElemKind;
  onOpen: (name: string, kind: ElemKind) => void;
}) {
  return (
    <div className="min-w-[180px] flex-1">
      <div className="mb-2 text-center text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
        {title}
      </div>
      <div className="space-y-2">
        {items.map((it) => (
          <button
            key={it}
            type="button"
            onClick={() => onOpen(it, kind)}
            className={["w-full rounded-lg border px-3 py-2 text-left text-xs transition-transform hover:-translate-y-0.5", KIND_STYLE[kind]].join(" ")}
            style={{ fontFamily: "var(--font-body)" }}
          >
            {it}
          </button>
        ))}
      </div>
    </div>
  );
}

const INCIDENTS = [
  { id: "INC-2019-041", sector: "Mining", outcome: "critical", title: "Kalgoorlie mine — 96h grid outage 2019", detail: "SWIS transmission fault. Estimated $18M production loss." },
  { id: "INC-2021-014", sector: "Infrastructure", outcome: "moderate", title: "Perth desal battery shortfall 2021", detail: "Cyclone-related PV degradation, 8-day brownout." },
  { id: "INC-2022-008", sector: "Energy", outcome: "minor", title: "Pilbara diesel supply delay 2022", detail: "Road closure delayed fuel resupply 72h." },
  { id: "INC-2020-032", sector: "Mining", outcome: "critical", title: "Newman substation failure 2020", detail: "Transformer explosion, 5-day outage." },
];

function M3Page() {
  const nav = useNavigate();
  const { id } = Route.useParams();
  const setFlags = useAppStore((s) => s.setFlags);

  const [tab, setTab] = useState<"A" | "B" | "C">("A");
  const data = OPTION_DATA[tab];

  const [elemOpen, setElemOpen] = useState(false);
  const [elem, setElem] = useState<{ name: string; kind: ElemKind } | null>(null);
  const [elemDesc, setElemDesc] = useState("");
  const [elemActive, setElemActive] = useState(true);

  const [incidentsOpen, setIncidentsOpen] = useState(false);
  const [sector, setSector] = useState<"All sectors" | "Mining" | "Infrastructure" | "Energy">("All sectors");

  const openElement = (name: string, kind: ElemKind) => {
    setElem({ name, kind });
    setElemDesc("");
    setElemActive(true);
    setElemOpen(true);
  };

  const proceed = () => {
    setFlags({ m3Done: true });
    toast.success("M3 Bow-tie complete — Control Standards unlocked");
    nav({ to: `/sessions/${id}/m4` });
  };

  const filteredIncidents = INCIDENTS.filter((i) => sector === "All sectors" || i.sector === sector);

  return (
    <AppShell context={`${id} · BOW-TIE ANALYSIS`}>
      <ModuleBar active={3} />

      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">Module 3 · Bow-tie</div>
            <h1
              className="mt-2 text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300 }}
            >
              Threat · Control · Consequence mapping
            </h1>
            <p className="mt-1 text-sm text-g600">Click any node to inspect / edit its element in the drawer.</p>
          </div>
          <div className="flex gap-2">
            <PillButton size="sm" variant="secondary" onClick={() => setIncidentsOpen(true)}>
              Historical incidents
            </PillButton>
            <PillButton size="sm" onClick={proceed}>
              Proceed to M4 →
            </PillButton>
          </div>
        </div>

        {/* Option tabs */}
        <div className="mt-6 flex gap-1 rounded-full border border-bd bg-bg2 p-1 w-max">
          {(["A", "B", "C"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={[
                "rounded-full px-4 py-1.5 transition-colors",
                tab === t ? "bg-p50 text-cream" : "text-g600 hover:text-cream",
              ].join(" ")}
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
            >
              Option {t}
            </button>
          ))}
        </div>

        {/* Canvas */}
        <section className="mt-6 overflow-x-auto rounded-xl border border-bd bg-bg2 p-5">
          <div className="flex min-w-[900px] items-stretch gap-3">
            <Column title="Threats" items={data.threats} kind="threat" onOpen={openElement} />
            <div className="grid place-items-center px-1 text-g500">→</div>
            <Column title="Preventive controls" items={data.preventive} kind="preventive" onOpen={openElement} />
            <div className="grid place-items-center px-1 text-g500">→</div>
            <div className="grid min-w-[160px] place-items-center">
              <button
                type="button"
                onClick={() => openElement(data.event, "event")}
                className="grid h-[120px] w-[120px] place-items-center rounded-full border-2 border-p400 bg-p800 text-center text-cream shadow-[0_0_40px_var(--p100)]"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", lineHeight: 1.2 }}
              >
                {data.event}
              </button>
              <div className="mt-2 text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                Central event
              </div>
            </div>
            <div className="grid place-items-center px-1 text-g500">→</div>
            <Column title="Recovery controls" items={data.recovery} kind="recovery" onOpen={openElement} />
            <div className="grid place-items-center px-1 text-g500">→</div>
            <Column title="Consequences" items={data.consequences} kind="consequence" onOpen={openElement} />
          </div>
        </section>
      </div>

      {/* Element editor drawer */}
      <Drawer
        open={elemOpen}
        onClose={() => setElemOpen(false)}
        eyebrow={elem?.kind ? `Bow-tie element · ${elem.kind}` : "Bow-tie element"}
        title={elem?.name ?? ""}
      >
        <label className="block text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Description
        </label>
        <textarea
          rows={4}
          value={elemDesc}
          onChange={(e) => setElemDesc(e.target.value)}
          placeholder="Describe this element…"
          className="mt-1"
        />
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <label className="block text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Classification
            </label>
            <select className="mt-1" defaultValue="operational">
              <option value="operational">Operational</option>
              <option value="strategic">Strategic</option>
              <option value="regulatory">Regulatory</option>
              <option value="financial">Financial</option>
            </select>
          </div>
          <div>
            <label className="block text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Risk level
            </label>
            <select className="mt-1" defaultValue="high">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between rounded-lg border border-bd bg-bg3 px-4 py-3">
          <div>
            <div className="text-cream" style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 500 }}>
              Element active
            </div>
            <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem" }}>
              Inactive elements are excluded from the analysis
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={elemActive}
            onClick={() => setElemActive((v) => !v)}
            className={["relative h-6 w-11 rounded-full transition-colors", elemActive ? "bg-p400" : "bg-white/10"].join(" ")}
          >
            <span
              className="absolute top-0.5 h-5 w-5 rounded-full bg-cream transition-all"
              style={{ left: elemActive ? "22px" : "2px" }}
            />
          </button>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <PillButton size="sm" variant="secondary" onClick={() => setElemOpen(false)}>
            Cancel
          </PillButton>
          <PillButton
            size="sm"
            onClick={() => {
              toast.success(`Saved changes to "${elem?.name}"`);
              setElemOpen(false);
            }}
          >
            Save
          </PillButton>
        </div>
      </Drawer>

      {/* Incidents drawer */}
      <Drawer
        open={incidentsOpen}
        onClose={() => setIncidentsOpen(false)}
        eyebrow="Cross-sector library"
        title="Historical incidents"
        width={460}
      >
        <div className="flex flex-wrap gap-2">
          {(["All sectors", "Mining", "Infrastructure", "Energy"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              className={[
                "rounded-full border px-3 py-1 transition-colors",
                sector === s
                  ? "border-p400 bg-p50 text-cream"
                  : "border-bd text-g600 hover:border-p200 hover:text-cream",
              ].join(" ")}
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {filteredIncidents.map((i) => (
            <div key={i.id} className="rounded-lg border border-bd bg-bg3 px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1rem" }}>
                  {i.title}
                </div>
                <span
                  className={[
                    "shrink-0 rounded-full px-2 py-0.5",
                    i.outcome === "critical" ? "bg-r50 text-r400" : i.outcome === "moderate" ? "bg-a50 text-a600" : "bg-p50 text-p400",
                  ].join(" ")}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
                >
                  {i.outcome}
                </span>
              </div>
              <p className="mt-1 text-xs text-g600">{i.detail}</p>
              <div className="mt-2 flex items-center justify-between text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem" }}>
                <span>{i.sector}</span>
                <span>{i.id}</span>
              </div>
            </div>
          ))}
        </div>
      </Drawer>
    </AppShell>
  );
}
