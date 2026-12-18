"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { Modal } from "@/components/ui/Modal";
import { Tabs } from "@/components/ui/Tabs";
import { Toggle } from "@/components/ui/Toggle";
import { useToast } from "@/components/ui/Toast";

/** The interactive primitives, grouped so the page itself can stay a Server Component. */
export function InteractiveDemos() {
  const { toast } = useToast();
  const [modal, setModal] = useState(false);
  const [yearly, setYearly] = useState(false);

  return (
    <div className="grid gap-12">
      <div>
        <h3 className="text-green mb-4 text-lg font-semibold">Tabs</h3>
        <Tabs
          items={[
            {
              value: "a",
              label: "For employers",
              content: <p className="text-muted m-0">Employer content panel</p>,
            },
            {
              value: "b",
              label: "For professionals",
              content: <p className="text-muted m-0">Professional content panel</p>,
            },
            {
              value: "c",
              label: "For agencies",
              content: <p className="text-muted m-0">Agency content panel</p>,
            },
          ]}
        />
      </div>

      <div>
        <h3 className="text-green mb-4 text-lg font-semibold">Accordion</h3>
        <Accordion
          defaultValue="1"
          items={[
            {
              value: "1",
              question: "How does matching work",
              answer: "Panels animate height with the grid-rows technique.",
            },
            {
              value: "2",
              question: "Can I switch plans later",
              answer: "Yes, at any time from your workspace settings.",
            },
            {
              value: "3",
              question: "Is there a free trial",
              answer: "Closed panels are not focusable and not read out.",
            },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <Toggle label="Bill yearly" checked={yearly} onCheckedChange={setYearly} />
          <span className="text-muted text-sm">{yearly ? "Billed yearly" : "Billed monthly"}</span>
        </div>
        <Button variant="outline" onClick={() => toast("Saved to your shortlist")}>
          Show toast
        </Button>
        <Button variant="outline" onClick={() => setModal(true)}>
          Open modal
        </Button>
        <Dropdown
          trigger={
            <button
              type="button"
              className="border-line text-green cursor-pointer rounded-full border-[1.5px] px-5 py-3 text-[15px] font-medium"
            >
              Dropdown
            </button>
          }
          items={[
            { label: "Employer workspace", onSelect: () => toast("Employer workspace") },
            { label: "Freelancer workspace", onSelect: () => toast("Freelancer workspace") },
          ]}
        />
      </div>

      <Modal open={modal} onOpenChange={setModal} title="Modal title">
        <p className="text-muted m-0">
          Focus is trapped here. Escape or the close button dismisses it.
        </p>
      </Modal>
    </div>
  );
}
