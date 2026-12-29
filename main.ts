import * as fs from "fs";
const fileNames = fs.readdirSync("/input");
const inputFileName = fileNames[0];
const inputText = fs.readFileSync("/input/" + inputFileName, "utf8");
const swappedText = inputText.replace(/([^\n])([^\n])/gu, "$2$1");
const outputFileName = inputFileName.slice(0, -2) + "out";
fs.writeFileSync("/output/" + outputFileName, swappedText, "utf8");
