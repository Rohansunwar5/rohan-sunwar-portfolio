const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
});

/** "BLR 10:36 AM". ICU puts a narrow no-break space before AM/PM; normalise it. */
export function formatLocalTime(date: Date): string {
  return `BLR ${formatter.format(date).replace(/\s/g, " ")}`;
}
