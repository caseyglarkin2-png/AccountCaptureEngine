export default {
  "*.{ts,tsx,mts}": (files) => {
    const quotedFiles = files.map((file) => JSON.stringify(file)).join(" ");

    return [
      `eslint --fix ${quotedFiles}`,
      "tsc -p tsconfig.json --noEmit",
    ];
  },
};