import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FILE_PATH = path.join(
    __dirname,
    "../data/room.json"
);

const DEFAULT_DATA = { expenses: [] };

export const readData = () => {
    try {
        if (!fs.existsSync(FILE_PATH)) {
            const dir = path.dirname(FILE_PATH);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(
                FILE_PATH,
                JSON.stringify(DEFAULT_DATA, null, 2)
            );
        }

        const data = fs.readFileSync(
            FILE_PATH,
            "utf8"
        );

        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading data file:", error);
        return DEFAULT_DATA;
    }
};

export const writeData = (data) => {
    try {
        const dir = path.dirname(FILE_PATH);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(
            FILE_PATH,
            JSON.stringify(data, null, 2)
        );
    } catch (error) {
        console.error("Error writing data file:", error);
        throw error;
    }
};