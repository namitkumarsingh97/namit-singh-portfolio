const scrollPlugin = {
  init() {
    if (typeof document === "undefined") return;
    document.documentElement.style.scrollBehavior = "smooth";
  },
  teardown() {
    if (typeof document === "undefined") return;
    document.documentElement.style.scrollBehavior = "";
  },
};

export default scrollPlugin;
