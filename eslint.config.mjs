import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  // Existing editor utilities predate the React compiler lint rules.
  // Keep these findings visible while migrating the affected utilities.
  {
    files: [
      "src/components/tiptap-templates/simple/simple-editor.tsx",
      "src/components/tiptap-templates/simple/theme-toggle.tsx",
      "src/components/tiptap-ui-primitive/tooltip/tooltip.tsx",
      "src/components/tiptap-ui/link-popover/link-popover.tsx",
      "src/components/tiptap-ui/link-popover/use-link-popover.ts",
      "src/hooks/use-composed-ref.ts",
      "src/hooks/use-element-rect.ts",
      "src/hooks/use-menu-navigation.ts",
      "src/hooks/use-mobile.ts",
      "src/hooks/use-throttled-callback.ts",
      "src/hooks/use-unmount.ts",
    ],
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/use-memo": "warn",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
