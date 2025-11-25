import { motionTransition } from "../patches/motionPatch";

export const buildMotionProps = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { ...motionTransition, delay },
});
