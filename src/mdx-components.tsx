import type { MDXComponents } from 'mdx/types';
import { Decision } from '@/components/mdx/Decision';
import { Figure } from '@/components/mdx/Figure';
import { Glance } from '@/components/mdx/Glance';
import { More } from '@/components/mdx/More';
import { Prototype } from '@/components/mdx/Prototype';
import { Screens } from '@/components/mdx/Screens';
import { Solved } from '@/components/mdx/Solved';
import { Words } from '@/components/ui/Words';

const components: MDXComponents = {
  h2: ({ children, ...props }) => (
    <h2 className="words mt-16 mb-4 text-h2 font-semibold text-fg" {...props}>
      <Words>{children}</Words>
    </h2>
  ),
  h3: (props) => <h3 className="mt-10 mb-3 text-h3 font-semibold text-fg" {...props} />,
  p: (props) => <p className="mb-5 text-body-lg text-fg-muted" {...props} />,
  ul: (props) => <ul className="mb-5 list-disc space-y-2 pl-5 text-body-lg text-fg-muted marker:text-fg-subtle" {...props} />,
  ol: (props) => <ol className="mb-5 list-decimal space-y-3 pl-5 text-body-lg text-fg-muted marker:font-mono marker:text-fg-subtle" {...props} />,
  strong: (props) => <strong className="font-semibold text-fg" {...props} />,
  a: (props) => <a className="text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent" {...props} />,
  Decision,
  Figure,
  Glance,
  More,
  Prototype,
  Screens,
  Solved,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
