const nextJest = require("next/jest");
const dotenv = require("dotenv");

dotenv.config({
  path: ".env.development",
});

const createJestConfig = nextJest({
  dir: ".",
});
const config = {
  // coverageProvider: "v8",
  // testEnvironment: "jsdom",
  moduleDirectories: ["node_modules", "<rootDir>"],
};

module.exports = createJestConfig(config);
