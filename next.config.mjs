import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    includePaths: [path.join(process.cwd(), "node_modules")],
    // Vanilla Framework still uses legacy @import / global color functions.
    // Silence the Dart Sass deprecation noise so builds stay readable.
    silenceDeprecations: [
      "import",
      "global-builtin",
      "color-functions",
      "legacy-js-api",
      "slash-div",
      "abs-percent",
    ],
    quietDeps: true,
  },
};

export default nextConfig;
