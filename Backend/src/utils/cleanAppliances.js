const fs = require("fs");
const path = require("path");

// Pekar på rätt fil i backend
const filePath = path.join(process.cwd(), "src/data/appliances.json");
const backupDir = path.join(process.cwd(), "src/data/backups");

// -------------------------------------------------------------
// ⭐ Schema-definition (utan id – backend skapar id själv)
// -------------------------------------------------------------
const schema = {
  name: "string",
  watt: "number",
  active: "boolean",
  alwaysOn: "boolean"
};

// -------------------------------------------------------------
// ⭐ Skapa backup-mapp om den inte finns
// -------------------------------------------------------------
function ensureBackupDir() {
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }
}

// -------------------------------------------------------------
// ⭐ Skapa en backup av filen
// -------------------------------------------------------------
function createBackup() {
  ensureBackupDir();

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupPath = path.join(backupDir, `appliances-${timestamp}.json`);

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    fs.writeFileSync(backupPath, raw, "utf8");
    console.log(`📦 Backup skapad: ${backupPath}`);
  } catch (err) {
    console.error("❌ Kunde inte skapa backup:", err);
  }
}

// -------------------------------------------------------------
// ⭐ Schema-validering (tillåt partial updates)
// -------------------------------------------------------------
function validateSchema(obj) {
  if (!obj || typeof obj !== "object") return false;

  for (const key in schema) {
    if (obj[key] !== undefined && typeof obj[key] !== schema[key]) {
      return false;
    }
  }

  return true;
}

// -------------------------------------------------------------
// ⭐ Auto-repair (endast för POST, inte PUT)
// -------------------------------------------------------------
function repair(obj) {
  if (!obj || typeof obj !== "object") return null;

  const fixed = { ...obj };

  if (typeof fixed.name !== "string") fixed.name = "Okänd maskin";
  if (typeof fixed.watt !== "number") fixed.watt = 0;
  if (typeof fixed.active !== "boolean") fixed.active = false;
  if (typeof fixed.alwaysOn !== "boolean") fixed.alwaysOn = false;

  return validateSchema(fixed) ? fixed : null;
}

// -------------------------------------------------------------
// ⭐ Safe JSON read
// -------------------------------------------------------------
function safeReadJSON() {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    console.error("⚠️ appliances.json är korrupt — återställer tom lista.");
    return [];
  }
}

// -------------------------------------------------------------
// ⭐ ATOMISK WRITE
// -------------------------------------------------------------
function atomicWriteJSON(data) {
  try {
    const tempPath = filePath + ".tmp";
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), "utf8");
    fs.renameSync(tempPath, filePath);
  } catch (err) {
    console.error("❌ Atomisk write misslyckades:", err);
  }
}

// -------------------------------------------------------------
// ⭐ Självläkning
// -------------------------------------------------------------
function cleanAppliances() {
  console.log("🛠️ Kör självläkning...");

  const list = safeReadJSON();
  createBackup();

  const cleaned = [];
  const seen = new Set();
  let removed = 0;
  let repairedCount = 0;

  for (const item of list) {
    if (validateSchema(item)) {
      if (!seen.has(item.id)) {
        cleaned.push(item);
        seen.add(item.id);
      }
      continue;
    }

    const fixed = repair(item);
    if (fixed) {
      cleaned.push(fixed);
      repairedCount++;
      continue;
    }

    removed++;
  }

  atomicWriteJSON(cleaned);

  console.log(`🔧 Reparerade: ${repairedCount}`);
  console.log(`🗑️ Borttagna: ${removed}`);
  console.log(`📦 Kvar: ${cleaned.length}`);
}

module.exports = {
  cleanAppliances,
  validateSchema,
  repair,
  safeReadJSON
};