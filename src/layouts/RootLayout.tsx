import { type PropsWithChildren, useEffect } from "react";
import scrollPlugin from "../plugins/scrollPlugin";

export const RootLayout = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    scrollPlugin.init();
    return () => scrollPlugin.teardown();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-night pb-10 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at top, rgba(127,90,240,0.35), transparent 45%)",
          }}
        />
        <div className="absolute inset-0 bg-grid bg-[length:48px_48px] opacity-10" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-16 px-6 md:px-0">{children}</div>
    </div>
  );
};
