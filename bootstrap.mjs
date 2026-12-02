import { randomBytes, pbkdf2Sync } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { stdin, stderr } from "node:process";
if (!stdin.isTTY) throw new Error("Use an interactive terminal.");
stderr.write("Initial admin password (12+ characters, hidden): ");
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
if (password.length < 12 || password.length > 256)
  throw new Error("Use 12–256 characters.");
const salt = randomBytes(16);
const user = {
  admin: true,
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
