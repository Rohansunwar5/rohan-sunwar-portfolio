import type { SkillGroup } from "@/data/resume";

/** Labelled lists in three columns (one on mobile), with an optional row under a hairline. */
export function ListColumns({ groups, footer }: { groups: SkillGroup[]; footer?: React.ReactNode }) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6">
        {groups.map((g) => (
          <div key={g.label}>
            <h3 className="label text-text-subtle">{g.label}</h3>
            <ul className="mt-6 space-y-2 text-body text-fg">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {footer && <div className="mt-16 border-t border-border-subtle pt-6">{footer}</div>}
    </div>
  );
}
