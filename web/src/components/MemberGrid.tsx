"use client";

import { Member } from "@/lib/sanity";
import MemberCard from "./MemberCard";

interface MemberGridProps {
  members: Member[];
}

export default function MemberGrid({ members }: MemberGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {members.map((member) => (
        <li key={member._id}>
          <MemberCard member={member} />
        </li>
      ))}
    </ul>
  );
}
