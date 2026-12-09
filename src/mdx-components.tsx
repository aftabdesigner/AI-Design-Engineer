import type { MDXComponents } from 'mdx/types';

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 mb-4 text-h2 font-semibold text-fg" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-3 text-h3 font-semibold text-fg" {...props} />,
  p: (props) => <p className="mb-5 text-body-lg text-fg-muted" {...props} />,
  ul: (props) => <ul className="mb-5 list-disc space-y-2 pl-5 text-body-lg text-fg-muted" {...props} />,
  strong: (props) => <strong className="font-semibold text-fg" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
