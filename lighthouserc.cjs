module.exports = {
  ci: {
    collect: {
      startServerCommand:
        "pnpm exec vite preview --host 0.0.0.0 --port 4173",
      startServerReadyPattern: "Local:",
      url: ["http://127.0.0.1:4173/"],
      numberOfRuns: 3,
      settings: {
        preset: "mobile",
        throttlingMethod: "simulate",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.8 }],
        "largest-contentful-paint": ["warn", { maxNumericValue: 2500 }],
        "first-contentful-paint": ["warn", { maxNumericValue: 1800 }],
        "uses-responsive-images": "warn",
        "uses-optimized-images": "warn",
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "./lighthouse-reports",
      reportFilenamePattern: "%%PATHNAME%%-%%DATETIME%%.report.html",
    },
  },
};
