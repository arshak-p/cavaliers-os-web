"use client";

import { useMemo, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "@/components/ui/icon";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import type { DirectoryItem, DirectorySpec } from "@/types/directory";
import { SelectMenu } from "@/components/ui/select-menu";

const pillClass =
  "border-line text-green cursor-pointer rounded-full border bg-white px-[18px] py-2.5 text-[14.5px] font-medium pill-fill";

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span
          key={t}
          className="bg-cream text-green rounded-full px-3 py-1 text-[12.5px] font-medium"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function Card({ item, onOpen }: { item: DirectoryItem; onOpen: () => void }) {
  const { talent: t, internship: i } = item;
  return (
    <article className="border-line flex flex-col gap-3.5 rounded-[22px] border bg-white p-6">
      {t && (
        <>
          <div className="flex items-center gap-3.5">
            <Avatar name={t.name} size={52} />
            <div>
              <h3 className="text-green m-0 text-[19px] font-semibold">{t.name}</h3>
              <div className="text-muted text-sm">{t.role}</div>
              <span className="text-sage text-[12.5px] font-semibold">Verified · {t.location}</span>
            </div>
          </div>
          <Tags tags={t.skills} />
          <p className="text-muted m-0 text-sm leading-[1.55]">{t.bio}</p>
          <div className="text-muted mt-auto flex justify-between text-sm">
            <span>
              <b className="text-green">{t.rate}</b> · {t.availability}
            </span>
            <span>{t.engagement}</span>
          </div>
          <Button variant="outline" size="sm" onClick={onOpen} className="justify-between">
            View profile
          </Button>
        </>
      )}
      {i && (
        <>
          <div className="flex items-center justify-between">
            <span className="bg-cream text-green rounded-full px-3 py-1 text-xs font-semibold">
              {i.category}
            </span>
            <span className="text-muted text-[13px]">{i.duration}</span>
          </div>
          <h3 className="text-green m-0 text-xl font-semibold">{i.title}</h3>
          <div className="text-muted -mt-2 text-sm">{i.organisation}</div>
          <p className="text-muted m-0 text-[14.5px] leading-[1.55]">{i.description}</p>
          <Tags tags={i.tags} />
          <div className="mt-auto flex items-center justify-between text-sm">
            <span className="text-muted">{i.fee}</span>
            <button
              type="button"
              onClick={onOpen}
              className="text-green inline-flex cursor-pointer items-center gap-1 font-semibold"
            >
              Details &amp; apply
              <ArrowUpRight size={14} />
            </button>
          </div>
        </>
      )}
    </article>
  );
}

function Detail({
  item,
  onDone,
  onClose,
}: {
  item: DirectoryItem;
  onDone: (message: string) => void;
  onClose: () => void;
}) {
  const { talent: t, internship: i } = item;
  if (t) {
    return (
      <div>
        <div className="flex items-center gap-4">
          <Avatar name={t.name} size={72} />
          <div>
            <h2 className="text-green m-0 text-2xl font-semibold">{t.name}</h2>
            <p className="text-muted m-0">
              {t.role} · {t.location}
            </p>
          </div>
        </div>
        <p className="text-muted mt-5 leading-[1.65]">{t.bio}</p>
        <div className="mt-4">
          <Tags tags={t.skills} />
        </div>
        <p className="text-green mt-5">
          <b>{t.rate}</b> · {t.availability} · {t.years} years’ experience
        </p>
        <Button
          className="mt-4"
          arrow
          onClick={() =>
            onDone("Introduction requested. We’ll confirm availability within 24 hours.")
          }
        >
          Request an introduction
        </Button>
      </div>
    );
  }
  if (!i) return null;
  return (
    <div>
      <span className="bg-cream text-green rounded-full px-3 py-1 text-xs font-semibold">
        {i.category}
      </span>
      <h2 className="text-green mt-3.5 mb-0 text-2xl font-semibold">{i.title}</h2>
      <p className="text-muted mt-1.5">
        {i.organisation} · {i.duration} · {i.fee}
      </p>
      <p className="text-muted mt-4 leading-[1.65]">{i.description}</p>
      <p className="text-muted mt-3 leading-[1.65]">
        <b className="text-green">Eligibility:</b> {i.eligibility}
      </p>
      <p className="bg-cream text-green mt-4 rounded-2xl p-4 text-sm">
        Completing an internship is not the same as being offered a job. Placement depends on
        partner capacity and your performance.
      </p>
      <Button
        className="mt-5"
        arrow
        onClick={() => {
          onClose();
          window.location.hash = "apply";
        }}
      >
        Apply for this internship
      </Button>
    </div>
  );
}

// Searchable, filterable list with a detail dialog
export const Directory = ({ spec, items }: { spec: DirectorySpec; items: DirectoryItem[] }) => {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [pill, setPill] = useState("");
  const [selects, setSelects] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<DirectoryItem | null>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (pill && it.fields[spec.pillKey] !== pill) return false;
      for (const [k, v] of Object.entries(selects)) if (v && it.fields[k] !== v) return false;
      return !q || it.haystack.includes(q);
    });
  }, [items, pill, selects, query, spec.pillKey]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-3">
        <label className="border-line flex min-w-[260px] flex-1 items-center gap-2.5 rounded-full border bg-white px-5 py-3">
          <span className="sr-only">Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={spec.search}
            className="text-ink w-full bg-transparent outline-none"
          />
        </label>
        {spec.selects.map((s) => (
          <SelectMenu
            filter
            key={s.key}
            aria-label={s.options[0]?.label}
            value={selects[s.key] ?? ""}
            onChange={(e) => setSelects((p) => ({ ...p, [s.key]: e.target.value }))}
            className="border-line text-green rounded-full border bg-white px-5 py-3"
          >
            {s.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </SelectMenu>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap gap-2.5" role="group" aria-label="Category">
        {spec.pills.map((p) => {
          const value = p === "All" ? "" : p;
          const on = pill === value;
          return (
            <button
              key={p}
              type="button"
              aria-pressed={on}
              onClick={() => setPill(value)}
              className={cn(pillClass, on && "bg-green border-green text-cream")}
            >
              {p}
            </button>
          );
        })}
      </div>
      <p className="text-muted mb-6" aria-live="polite">
        <b className="text-green">{shown.length}</b> {spec.count}
      </p>
      {shown.length ? (
        <div
          key={JSON.stringify([pill, selects, query])}
          className="tcards-in grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {shown.map((it) => (
            <Card key={it.id} item={it} onOpen={() => setOpen(it)} />
          ))}
        </div>
      ) : (
        <p className="text-muted border-line rounded-2xl border border-dashed p-10 text-center">
          {spec.empty}
        </p>
      )}
      <Modal
        open={open !== null}
        onOpenChange={(o) => !o && setOpen(null)}
        title={open?.talent?.name ?? open?.internship?.title ?? ""}
        hideTitle
      >
        {open && (
          <Detail
            item={open}
            onClose={() => setOpen(null)}
            onDone={(m) => {
              setOpen(null);
              toast(m);
            }}
          />
        )}
      </Modal>
    </div>
  );
};
