export default {
  testEnvironment: "node",
  testMatch: ["<rootDir>/src/**/*.spec.ts", "<rootDir>/test/**/*.spec.ts"],
  transform: {
    "^.+\\.ts$": "ts-jest",
  },
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  collectCoverageFrom: ["src/**/*.ts", "!src/**/*.spec.ts", "!src/main.ts"],
  coverageProvider: "v8",
  coverageReporters: ["text", "html", "lcov"],
  coverageThreshold: {
    global: { lines: 100, functions: 100, branches: 100, statements: 100 },
  },
};
