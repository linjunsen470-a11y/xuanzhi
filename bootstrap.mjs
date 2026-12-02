import { randomBytes, pbkdf2Sync } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { stdin, stderr } from "node:process";
if (!stdin.isTTY) throw new Error("Use an interactive terminal.");
stderr.write("Shared password (letters and digits, up to 10 characters, hidden): ");
stdin.setRawMode(true);
stdin.setEncoding("utf8");
let password = "";
try {
  outer: for await (const chunk of stdin) {
    for (const char of chunk) {
      if (char === "\u0003") throw new Error("Cancelled");
      if (char === "\r" || char === "\n") break outer;
      if (char === "\u007f" || char === "\b") password = password.slice(0, -1);
      else password += char;
    }
  }
} finally {
  if (!stdin.destroyed) stdin.setRawMode(false);
  stderr.write("\n");
}
if (!/^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]{2,10}$/.test(password))
  throw new Error("Use up to 10 letters and digits, including both.");
const salt = randomBytes(16);
const user = {
  salt: salt.toString("hex"),
  hash: pbkdf2Sync(password, salt, 100000, 32, "sha256").toString("hex"),
  sign: randomBytes(32).toString("hex"),
};
await writeFile("admin.private.json", JSON.stringify(user), {
  flag: "wx",
  mode: 0o600,
});
console.log(
  "Created admin.private.json. Place it at accounts/admin in the private R2 bucket.",
);
