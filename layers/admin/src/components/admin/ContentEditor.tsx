"use client";
import { useEffect, useState } from "react";
import { saveSite } from "@/app/admin/actions";
import { config } from "@/config";
import { adminUi, sectionName } from "@/lib/admin-ui";
import { blankSection, sectionTypes } from "@/lib/blanks";
import type { Section, Site } from "@/lib/content-schema";
import { move, MoveButtons, ObjectFields } from "./Field";

export function ContentEditor({ initial }: { initial: Site }) {
  const [site, setSite] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [status, setStatus] = useState<{ busy: boolean; message: string }>({ busy: false, message: "" });
  const [newType, setNewType] = useState<string>("about");
  const dirty = site !== saved;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(next: Site) {
    setSite(next);
    setStatus({ busy: false, message: "" });
  }
  const setSections = (sections: Section[]) => change({ ...site, sections });

  async function save() {
    setStatus({ busy: true, message: "" });
    try {
      const { error } = await saveSite(site);
      if (!error) setSaved(site);
      setStatus({ busy: false, message: error ?? adminUi.saved });
    } catch {
      setStatus({ busy: false, message: adminUi.saveFailed });
    }
  }

  const { sections, shipping, ...general } = site;
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl">{adminUi.content}</h1>
      <details className="mt-6 border-y border-line">
        <summary className="py-4 text-lg font-bold">{adminUi.general}</summary>
        <div className="grid gap-5 pb-6">
          <ObjectFields scope="site" value={config.store ? { ...general, shipping } : general} onChange={(next) => change({ ...site, ...next })} />
        </div>
      </details>
      <h2 className="mt-10 mb-3 text-2xl">{adminUi.sections}</h2>
      {sections.map((section, i) => (
        <details key={section.id} className="border-b border-line">
          <summary className="py-4 text-lg">
            <strong>{sectionName(section.type)}</strong> <span className="text-muted">{section.title}</span>
            {section.hidden && <span className="text-muted"> ({adminUi.hiddenNow})</span>}
          </summary>
          <div className="grid gap-5 pb-6">
            <div className="flex flex-wrap gap-5">
              <MoveButtons index={i} length={sections.length} onMove={(to) => setSections(move(sections, i, to))} />
              <button type="button" onClick={() => setSections(sections.map((s, j) => (j === i ? { ...s, hidden: !s.hidden } : s)))} className="underline underline-offset-4">{section.hidden ? adminUi.show : adminUi.hide}</button>
              <button type="button" onClick={() => confirm(adminUi.confirmDelete) && setSections(sections.filter((_, j) => j !== i))} className="underline underline-offset-4">{adminUi.delete}</button>
            </div>
            <ObjectFields scope={section.type} value={section} onChange={(next) => setSections(sections.map((s, j) => (j === i ? (next as Section) : s)))} />
          </div>
        </details>
      ))}
      <div className="mt-6 flex flex-wrap gap-3">
        <select aria-label={adminUi.addSection} value={newType} onChange={(e) => setNewType(e.target.value)} className="field max-w-60">
          {sectionTypes.map((t) => <option key={t} value={t}>{sectionName(t)}</option>)}
        </select>
        <button type="button" onClick={() => setSections([...sections, blankSection(newType, sections.map((s) => s.id))])} className="btn border border-current">{adminUi.addSection}</button>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-10 flex flex-wrap items-center gap-4 border-t border-line bg-background px-5 py-3 md:ps-[16.5rem]">
        <button onClick={save} disabled={!dirty || status.busy} className="btn bg-primary text-on-primary">{status.busy ? adminUi.saving : adminUi.save}</button>
        <p role="status">{status.message || (dirty ? adminUi.unsaved : "")}</p>
      </div>
    </div>
  );
}
