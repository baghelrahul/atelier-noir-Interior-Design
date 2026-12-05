import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="pt-40 pb-28 bg-surface text-on-surface">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 text-center flex flex-col items-center gap-6">
        <span className="font-label text-xs font-medium tracking-[0.16em] uppercase text-accent-dark">
          404 · PAGE NOT FOUND
        </span>
        <h1 className="font-display text-5xl md:text-6xl font-normal text-on-surface">
          This Space Does Not Exist.
        </h1>
        <p className="font-body text-base text-on-surface-variant max-w-md">
          The page you are looking for may have been moved or archived. Return to our studio home to explore our commissions.
        </p>
        <Button
          render={<Link href="/" />}
          nativeButton={false}
          className="h-auto bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-widest hover:bg-accent-dark"
        >
          Return Home
        </Button>
      </div>
    </section>
  );
}
