"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { viewHref } from "@/content/dashboard";
import type { DashboardTalent } from "@/types/dashboard";
import { Avatar, Bt, Chips } from "../parts";
import { FitRing } from "../parts";
import { useWorkspace } from "../WorkspaceProvider";

function Card({ person }: { person: DashboardTalent }) {
  const { dispatch, toast } = useWorkspace();
  const router = useRouter();
  const [invited, setInvited] = useState(false);
  return (
    <div className="tc">
      <div className="top">
        <Avatar name={person.name} image={person.image} />
        <div>
          <b>{person.name}</b>
          <small>
            {person.role} · ${person.rate}/hr
          </small>
        </div>
        <FitRing value={person.fit} />
      </div>
      <Chips items={person.skills.slice(0, 4)} />
      <div className="acts">
        <Bt
          small
          tone="ghost"
          onClick={() => {
            dispatch({ type: "openThread", name: person.name, role: "Freelancer" });
            router.push(viewHref("employer", "messages"));
          }}
        >
          Message
        </Bt>
        <span style={{ flex: 1 }} />
        <Bt
          small
          tone="yellow"
          disabled={invited}
          onClick={() => {
            setInvited(true);
            toast(`${person.name} invited to Product Designer for Fintech Mobile App`);
          }}
        >
          {invited ? "Invited" : "Invite to job"}
        </Bt>
      </div>
    </div>
  );
}

export function FindTalent() {
  const { data } = useWorkspace();
  return (
    <>
      <div className="sp">
        <p className="mut">
          Freelancers ranked for{" "}
          <b style={{ color: "#0B5224" }}>Product Designer for Fintech Mobile App</b>
        </p>
        <Link className="bt o sm" href="/find-talent">
          Open full talent search
        </Link>
      </div>
      <div className="g g3">
        {data.records.talent.map((t) => (
          <Card key={t.id} person={t} />
        ))}
      </div>
    </>
  );
}
