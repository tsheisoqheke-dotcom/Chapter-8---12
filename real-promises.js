import { readFile } from "node:fs/promises";

export function textFile(filename) {
  return readFile(filename, "utf8");
}

export function activityTable(day, readText = textFile) {
  return readText("camera_logs.txt").then((list) =>
    Promise.all(
      list.trim().split(/\r?\n/).filter(Boolean).map((filename) => readText(filename)),
    ).then((logs) => {
      const table = Array(24).fill(0);
      for (const log of logs) {
        for (const line of log.split(/\r?\n/)) {
          if (!line.trim()) continue;
          const timestamp = Number(line);
          if (!Number.isFinite(timestamp)) continue;
          const date = new Date(timestamp);
          if (date.getDay() === day) table[date.getHours()]++;
        }
      }
      return table;
    }),
  );
}
