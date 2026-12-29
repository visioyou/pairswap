import fs from "fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const result = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", result);
