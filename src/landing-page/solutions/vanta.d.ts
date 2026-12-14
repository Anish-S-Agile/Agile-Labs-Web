declare module "three-vanta" {
  import * as THREE from "three";
  export = THREE;
}

declare module "vanta/dist/vanta.halo.min.js" {
  const HALO: (options: Record<string, unknown>) => { destroy: () => void };
  export default HALO;
}

declare module "vanta/dist/vanta.fog.min.js" {
  const FOG: (options: Record<string, unknown>) => { destroy: () => void };
  export default FOG;
}

declare module "vanta/dist/vanta.topology.min.js" {
  const TOPOLOGY: (options: Record<string, unknown>) => { destroy: () => void };
  export default TOPOLOGY;
}

declare module "vanta/dist/vanta.cells.min.js" {
  const CELLS: (options: Record<string, unknown>) => { destroy: () => void };
  export default CELLS;
}

declare module "vanta/dist/vanta.dots.min.js" {
  const DOTS: (options: Record<string, unknown>) => { destroy: () => void };
  export default DOTS;
}
