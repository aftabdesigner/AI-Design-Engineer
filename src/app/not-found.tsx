import { ButtonLink } from '@/components/ui/ButtonLink';

export default function NotFound() {
  return (
    <div className="page-x pt-20 pb-10">
      <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle">404</p>
      <h1 className="mt-3 text-h1 font-semibold text-fg">This page doesn’t exist.</h1>
      <p className="mt-4 max-w-[50ch] text-body-lg text-fg-muted">The link may be old, or the case study may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/work">See all work</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Home
        </ButtonLink>
      </div>
    </div>
  );
}
