import { ScrollSmoother } from "gsap/ScrollSmoother";

let smootherInstance: ScrollSmoother | undefined;

export const getSmoother = (): ScrollSmoother | undefined => smootherInstance;

export const setSmoother = (instance: ScrollSmoother | undefined) => {
  smootherInstance = instance;
};
