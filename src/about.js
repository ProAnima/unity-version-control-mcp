import fs from "node:fs";
import path from "node:path";

// Product identity from ProAnima Brand (product `uvcs-mcp`). The version is
// read from package.json so the CLI, the MCP server, and npm never disagree.
const packageJson = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "..", "package.json"), "utf8"));

export const PRODUCT_NAME = "UVCS MCP";
export const ENDORSEMENT = "by ProAnima";
export const PACKAGE_NAME = packageJson.name;
export const VERSION = packageJson.version;
export const COPYRIGHT = "© 2026 ProAnima Studio";
export const ISSUES_URL = packageJson.bugs.url;
export const WEBSITE_URL = packageJson.homepage;
// The product page on the studio site (about-links), shown by --help.
export const PRODUCT_PAGE_URL = "https://proanima.net/en/products/uvcs-mcp/";
