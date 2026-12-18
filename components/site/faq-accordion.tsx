"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
  group?: string;
};

/**
 * Medora single-open exclusive FAQ Accordion:
 * active item shows crisp dark ink + '-' circle; collapsed shows muted gray + '+' circle.
 */
export function ExclusiveFaqAccordion({
  items,
  groups,
}: {
  items: FaqItem[];
  groups?: string[];
}) {
  const [activeGroup, setActiveGroup] = useState<string>("All");
  const [openQuestion, setOpenQuestion] = useState<string | null>(items[0]?.question ?? null);

  const visibleItems =
    groups && activeGroup !== "All"
      ? items.filter((item) => item.group === activeGroup)
      : items;

  return (
    <div>
      {groups && groups.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", ...groups].map((group) => {
            const active = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => {
                  setActiveGroup(group);
                  const first =
                    group === "All"
                      ? items[0]
                      : items.find((i) => i.group === group);
                  setOpenQuestion(first?.question ?? null);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#0A0A0A] text-white"
                    : "bg-[#F3F1EB] text-[#4D4D4D] hover:bg-[#E7E4DC] hover:text-[#0A0A0A]"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-black/10 border-y border-black/10">
        {visibleItems.map((item, idx) => {
          const isOpen = openQuestion === item.question;
          return (
            <div
              key={item.question}
              // Entrance played by the shared reveal script: x, y, scale, delay, duration.
              data-reveal={`0,22,1,${Math.min(idx * 0.06, 0.36)},0.55,0`}
              className="py-5 md:py-7"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                className="group flex w-full cursor-pointer items-start justify-between gap-4 text-left"
              >
                <span
                  className={`text-xl font-medium leading-[1.3] tracking-[-0.02em] transition-colors duration-300 sm:text-2xl md:text-[32px] ${
                    isOpen ? "text-[#0A0A0A]" : "text-[#A8A8A8] group-hover:text-[#0A0A0A]"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "border-[#0A0A0A] bg-white text-[#0A0A0A]"
                      : "border-black/15 bg-white text-[#8E8E8E] group-hover:border-[#0A0A0A] group-hover:text-[#0A0A0A]"
                  }`}
                >
                  {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                </span>
              </button>

              {/* grid-rows 0fr -> 1fr animates to the answer's natural height in CSS. */}
              <div
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="mt-3 max-w-2xl pr-10 text-sm leading-relaxed text-[#4D4D4D] md:text-[15px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
