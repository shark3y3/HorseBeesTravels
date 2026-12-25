import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = resolve(root, "node_modules", "@designcodeio", "threeui");
const packageJson = JSON.parse(
  await readFile(resolve(packageRoot, "package.json"), "utf8"),
);
const componentPath = resolve(
  packageRoot,
  "lib-dist",
  "shaders",
  "animated-top-dock",
  "AnimatedTopDock.js",
);
const stylesheetPath = resolve(packageRoot, "lib-dist", "style.css");
const fontPath = resolve(root, "public", "fonts", "fragment-mono.woff2");
let component = await readFile(componentPath, "utf8");
const patchMarker = "horsebees-threeui-modern-only-v3";
const previousPatches = [
  {
    marker: "horsebees-threeui-modern-only-v2",
    hash: "9afbd4c04ff2b2806d2c7c8a3c2fcf486e0fba8a6164f8a6bd04e95c648f4883",
  },
  {
    marker: "horsebees-threeui-modern-only",
    hash: "4fb59ad0588099f68f90115e53bc577add3a049b9fc82c403cab6193f00dff7c",
  },
];
const fontUrlMarker = "url(/fonts/fragment-mono.woff2)";
const expectedOriginalHash =
  "5156a6f6851d9484010370287180a9b8a27aabde79f36150919072fda1bd8f54";
const expectedStylesheetHash =
  "813ee0c29b61ff103c6bc3b484da931416ab3e054654905ca579b6cc95d16fa0";
const expectedFontHash =
  "4f4dc27f4a770c0d02fde800daa836c8adc0d1e423b28da74baaf0d1cc3ab96c";

if (packageJson.version !== "1.2.0") {
  throw new Error(
    `ThreeUI patch expects version 1.2.0, found ${packageJson.version}.`,
  );
}

const constants = await readFile(
  resolve(root, "src", "lib", "constants.ts"),
  "utf8",
);
const brandNameMatch = constants.match(
  /export const BRAND_NAME\s*=\s*("(?:\\.|[^"\\])*")/,
);
if (!brandNameMatch) {
  throw new Error("Could not read BRAND_NAME from src/lib/constants.ts.");
}
const siteName = JSON.parse(brandNameMatch[1]);

if (component.includes(patchMarker)) {
  process.stdout.write("ThreeUI modern-only dock patch is already applied.\n");
} else {
  const previousPatch = previousPatches.find(({ marker }) =>
    component.includes(marker),
  );
  if (previousPatch) {
    const previousHash = createHash("sha256").update(component).digest("hex");
    if (previousHash !== previousPatch.hash) {
      throw new Error(
        `Unexpected previous ThreeUI patch hash: ${previousHash}. Refusing to migrate.`,
      );
    }
    component = "";
  } else {
    const originalHash = createHash("sha256").update(component).digest("hex");
    if (originalHash !== expectedOriginalHash) {
      throw new Error(
        `Unexpected ThreeUI component source hash: ${originalHash}. Refusing to patch.`,
      );
    }
  }
}

const patchedComponent = String.raw`/* ${patchMarker} */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createTopDockController } from "./topDockController.js";
const SITE_NAME = ${JSON.stringify(siteName)};

export const ANIMATED_TOP_DOCK_DEFAULTS = {
  variant: "modern",
  proximity: 122,
  spring: 0.19,
  damping: 0.7,
  widthGrowth: 17,
  heightGrowth: 16,
  drop: 3.5,
};

const ITEMS = [
  {
    id: "home",
    href: "/",
    label: "Home",
    icon: jsxs(Fragment, {
      children: [
        jsx("path", { d: "M1.8 7.2 8 2l6.2 5.2" }),
        jsx("path", { d: "M3.3 6.5v7h9.4v-7M6.5 13.5v-4h3v4" }),
      ],
    }),
  },
  {
    id: "services",
    href: "/services",
    label: "Services",
    icon: jsxs(Fragment, {
      children: [
        jsx("path", { d: "m8 1.9 6.4 3.7L8 9.3 1.6 5.6z" }),
        jsx("path", { d: "m2.6 8 5.4 3.1L13.4 8M2.6 10.7 8 13.8l5.4-3.1" }),
      ],
    }),
  },
  {
    id: "about",
    href: "/about",
    label: "About",
    icon: jsxs(Fragment, {
      children: [
        jsx("path", { d: "M3.4 2.4h5.4l3.8 3.8v7.4H3.4z" }),
        jsx("path", { d: "M8.8 2.4v3.8h3.8M5.9 9h4.2M5.9 11.2h3" }),
      ],
    }),
  },
  {
    id: "news",
    href: "/news",
    label: "News",
    icon: jsxs(Fragment, {
      children: [
        jsx("circle", { cx: "8", cy: "8", r: "5.9" }),
        jsx("path", { d: "M8 4.6V8l2.4 1.5" }),
      ],
    }),
  },
];

const BRAND_MARK = jsxs("svg", {
  viewBox: "0 0 24 24",
  "aria-hidden": "true",
  children: [
    jsx("rect", { width: "24", height: "24", rx: "4.5", fill: "#E8E8E3" }),
    jsx("path", {
      d: "M6 6h8.6L18 9.35v8.15H9.15L6 14.35V6Z",
      fill: "#111",
    }),
    jsx("path", {
      d: "M9 9h5.15L15 9.85V15H9.85L9 14.15V9Z",
      fill: "#E8E8E3",
    }),
    jsx("path", {
      d: "M12 9v6M9 12h6",
      stroke: "#111",
      strokeWidth: ".7",
    }),
  ],
});

export function AnimatedTopDock({ className = "", ...props }) {
  const optionsRef = useRef({ ...ANIMATED_TOP_DOCK_DEFAULTS, ...props });
  optionsRef.current = { ...ANIMATED_TOP_DOCK_DEFAULTS, ...props };
  const rootRef = useRef(null);
  const pathname = usePathname();
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );
  const whatsappHref =
    number.length >= 7 && number.length <= 15
      ? "https://wa.me/" + number
      : undefined;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    return createTopDockController(root, () => ({
      ...optionsRef.current,
      axis: "x",
      lockTrack: true,
    }));
  }, []);

  return jsxs("div", {
    className:
      "animated-top-dock-component atd-modern" +
      (className ? " " + className : ""),
    children: [
      jsx("div", { className: "atd-modern__aurora", "aria-hidden": "true" }),
      jsxs("header", {
        className: "atd-modern__bar",
        children: [
          jsxs(Link, {
            "aria-label": SITE_NAME + " home",
            className: "atd-modern__brand",
            href: "/",
            children: [
              jsx("span", {
                className: "atd-modern__mark",
                "aria-hidden": "true",
                children: BRAND_MARK,
              }),
              jsx("span", {
                className: "atd-modern__word",
                children: SITE_NAME,
              }),
            ],
          }),
          jsxs("nav", {
            ref: rootRef,
            className: "atd-modern__dock",
            "aria-label": "Primary navigation",
            "data-dock-state": "idle",
            "data-dock-max": "0.00",
            children: ITEMS.map((item) => {
              const isCurrent =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href + "/"));

              return jsxs(
                Link,
                {
                  className: "atd-modern__item",
                  "data-dock-item": true,
                  href: item.href,
                  "aria-current": isCurrent ? "page" : undefined,
                  children: [
                    jsx("span", {
                      className: "atd-modern__icon",
                      "aria-hidden": "true",
                      children: jsx("svg", {
                        viewBox: "0 0 16 16",
                        children: item.icon,
                      }),
                    }),
                    jsx("span", { children: item.label }),
                  ],
                },
                item.id,
              );
            }),
          }),
          jsxs("div", {
            className: "atd-modern__actions",
            children: [
              whatsappHref
                ? jsx("a", {
                    className: "atd-modern__ghost",
                    href: whatsappHref,
                    rel: "noopener noreferrer",
                    target: "_blank",
                    children: "WhatsApp",
                  })
                : null,
              jsxs(Link, {
                className: "atd-modern__cta",
                href: "/plan-your-trip",
                children: [
                  jsx("span", { children: "Plan your trip" }),
                  jsx("svg", {
                    viewBox: "0 0 16 16",
                    "aria-hidden": "true",
                    children: jsx("path", {
                      d: "M3.2 8h9.1M8.6 4.3 12.4 8l-3.8 3.7",
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
`;

if (!component.includes(patchMarker)) {
  await writeFile(componentPath, patchedComponent, "utf8");
  component = patchedComponent;
  process.stdout.write("Applied ThreeUI modern-only dock patch.\n");
}

if (
  component.includes("retroPixelField") ||
  component.includes("glassParticleField") ||
  component.includes("three128") ||
  component.includes("three165")
) {
  throw new Error("Three.js shader imports remain in the patched dock module.");
}

const font = await readFile(fontPath);
const fontHash = createHash("sha256").update(font).digest("hex");
if (font.length !== 15176 || fontHash !== expectedFontHash) {
  throw new Error(
    `Unexpected Fragment Mono font asset: ${font.length} bytes, ${fontHash}.`,
  );
}

let stylesheet = await readFile(stylesheetPath, "utf8");
if (!stylesheet.includes(fontUrlMarker)) {
  const stylesheetHash = createHash("sha256").update(stylesheet).digest("hex");
  if (stylesheetHash !== expectedStylesheetHash) {
    throw new Error(
      `Unexpected ThreeUI stylesheet hash: ${stylesheetHash}. Refusing to patch.`,
    );
  }

  const faceStart = stylesheet.indexOf(
    "@font-face{font-family:ThreeUI Fragment Mono;",
  );
  const faceEnd = stylesheet.indexOf("}", faceStart);
  if (faceStart < 0 || faceEnd < 0) {
    throw new Error("Could not locate Fragment Mono in the ThreeUI stylesheet.");
  }

  const face = stylesheet.slice(faceStart, faceEnd + 1);
  const embeddedFont = face.match(/url\(data:font\/woff2;base64,[^)]+\)/)?.[0];
  if (!embeddedFont) {
    throw new Error("Could not locate the embedded Fragment Mono font.");
  }

  const patchedFace = face.replace(embeddedFont, fontUrlMarker);
  stylesheet =
    stylesheet.slice(0, faceStart) +
    patchedFace +
    stylesheet.slice(faceEnd + 1);
  await writeFile(stylesheetPath, stylesheet, "utf8");
  process.stdout.write("Pointed Fragment Mono at the same-origin asset.\n");
}
