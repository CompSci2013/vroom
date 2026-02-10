/**
 * Type declarations for external modules
 */

// Plotly.js types - minimal declaration for plotly.js-dist-min
// Full types would require @types/plotly.js but we only need basic usage
declare module 'plotly.js-dist-min' {
  const Plotly: any;
  export default Plotly;
  export function newPlot(root: any, data: any[], layout?: any, config?: any): Promise<any>;
  export function react(root: any, data: any[], layout?: any, config?: any): Promise<any>;
  export function update(root: any, data: any, layout?: any, indices?: number | number[]): Promise<any>;
  export function purge(root: any): void;
  export function relayout(root: any, update: any): Promise<any>;
}
