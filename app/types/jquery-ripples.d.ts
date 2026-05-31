declare module "jquery.ripples";

declare module "jquery" {
  interface JQuery {
    ripples(options?: {
      resolution?: number;
      dropRadius?: number;
      perturbance?: number;
      interactive?: boolean;
      crossOrigin?: string;
      imageUrl?: string;
    }): JQuery;

    ripples(method: "destroy" | "drop"): JQuery;
  }
}