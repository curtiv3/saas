import yaml from "js-yaml";

export type DiffEntry = {
  path: string;
  changeType: "added" | "removed" | "type_changed";
  breaking: boolean;
  beforeType?: string;
  afterType?: string;
};

export type DiffReport = {
  summary: {
    added: number;
    removed: number;
    typeChanged: number;
    breaking: number;
  };
  diffs: DiffEntry[];
};

export function parseSpec(source: string) {
  return yaml.load(source) as Record<string, unknown>;
}

function normalizeType(schema: any): string {
  if (!schema) return "unknown";
  if (schema.type === "array") {
    return `array<${normalizeType(schema.items)}>`;
  }
  if (schema.type) return schema.type;
  if (schema.oneOf) return `oneOf(${schema.oneOf.map(normalizeType).join("|")})`;
  if (schema.anyOf) return `anyOf(${schema.anyOf.map(normalizeType).join("|")})`;
  if (schema.allOf) return `allOf(${schema.allOf.map(normalizeType).join("&")})`;
  if (schema.properties) return "object";
  return "unknown";
}

function walkSchema(schema: any, basePath: string, out: Map<string, string>) {
  if (!schema) return;
  const type = normalizeType(schema);
  out.set(basePath, type);
  if (schema.type === "object" || schema.properties) {
    const properties = schema.properties ?? {};
    for (const [key, value] of Object.entries(properties)) {
      walkSchema(value, `${basePath}.${key}`, out);
    }
  }
  if (schema.type === "array" && schema.items) {
    walkSchema(schema.items, `${basePath}[]`, out);
  }
}

function extractSchemaMap(spec: any): Map<string, string> {
  const out = new Map<string, string>();
  const schemas = spec?.components?.schemas ?? {};
  for (const [schemaName, schema] of Object.entries(schemas)) {
    walkSchema(schema, `components.schemas.${schemaName}`, out);
  }
  return out;
}

export function diffOpenApi(base: string, next: string): DiffReport {
  const baseSpec = parseSpec(base);
  const nextSpec = parseSpec(next);

  const baseMap = extractSchemaMap(baseSpec);
  const nextMap = extractSchemaMap(nextSpec);

  const diffs: DiffEntry[] = [];

  for (const [path, type] of baseMap.entries()) {
    if (!nextMap.has(path)) {
      diffs.push({
        path,
        changeType: "removed",
        breaking: true,
        beforeType: type
      });
      continue;
    }
    const nextType = nextMap.get(path);
    if (nextType && nextType !== type) {
      diffs.push({
        path,
        changeType: "type_changed",
        breaking: true,
        beforeType: type,
        afterType: nextType
      });
    }
  }

  for (const [path, type] of nextMap.entries()) {
    if (!baseMap.has(path)) {
      diffs.push({
        path,
        changeType: "added",
        breaking: false,
        afterType: type
      });
    }
  }

  diffs.sort((a, b) => a.path.localeCompare(b.path));

  const summary = {
    added: diffs.filter((d) => d.changeType === "added").length,
    removed: diffs.filter((d) => d.changeType === "removed").length,
    typeChanged: diffs.filter((d) => d.changeType === "type_changed").length,
    breaking: diffs.filter((d) => d.breaking).length
  };

  return { summary, diffs };
}

export function reportToMarkdown(report: DiffReport): string {
  const lines = [
    "# SpecGuard Report",
    "",
    `**Added:** ${report.summary.added}`,
    `**Removed:** ${report.summary.removed}`,
    `**Type Changes:** ${report.summary.typeChanged}`,
    `**Breaking Changes:** ${report.summary.breaking}`,
    "",
    "## Detailed Changes",
    "",
    "| Change | Path | Details | Breaking |",
    "| --- | --- | --- | --- |"
  ];
  for (const diff of report.diffs) {
    const details = diff.changeType === "type_changed"
      ? `${diff.beforeType} → ${diff.afterType}`
      : diff.changeType === "removed"
        ? `${diff.beforeType ?? ""}`
        : `${diff.afterType ?? ""}`;
    lines.push(
      `| ${diff.changeType.replace("_", " ")} | ${diff.path} | ${details} | ${diff.breaking ? "Yes" : "No"} |`
    );
  }
  return lines.join("\n");
}
