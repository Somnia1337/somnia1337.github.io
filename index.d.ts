// micromorph's exports map omits its bundled index.d.ts.
declare module "micromorph" {
  export default function micromorph(from: Node, to: Node): Promise<void>
}

declare module "*.scss" {
  const content: string
  export = content
}

// dom custom event
interface CustomEventMap {
  nav: CustomEvent<{ url: FullSlug }>
  themechange: CustomEvent<{ theme: "light" | "dark" }>
}

declare const fetchData: Promise<ContentIndex>
