import "@fontsource-variable/anek-latin/wdth.css";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/500.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "./application.css";
import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import Layout from "../components/Layout";

const pages = import.meta.glob("../pages/**/*.jsx");

createInertiaApp({
  resolve: async (name) => {
    const { default: page } = await pages[`../pages/${name}.jsx`]();
    page.layout ??= (children) => <Layout>{children}</Layout>;
    return page;
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
  progress: { color: "#8c8c94" },
});
