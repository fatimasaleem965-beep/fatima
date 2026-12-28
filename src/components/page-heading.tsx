import type { ReactNode } from "react";

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div>
      <h1 className="text-[clamp(2.5rem,1.5rem+3.6vw,4.5rem)]">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-xl leading-relaxed text-soft">{children}</p>}
    </div>
  );
}
