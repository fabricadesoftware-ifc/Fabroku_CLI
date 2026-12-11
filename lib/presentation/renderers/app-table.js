import chalk from "chalk";

const STATUS_COLORS = {
  RUNNING: "green",
  STOPPED: "red",
  ERROR: "red",
  STARTING: "yellow",
  DEPLOYING: "cyan",
  DELETING: "magenta",
  STOPPING: "yellow",
  RESTARTING: "blue",
};

export function renderAppsTable(appList) {
  // Domínio dos apps (ex.: x.class.fabricadesoftware.ifc.edu.br) passa de 30 colunas:
  // a coluna cresce até o maior, com 2 espaços de folga.
  const domainWidth = Math.max(30, ...appList.map((app) => (app.domain || "-").length + 2));
  const lines = [
    "",
    chalk.dim("ID".padEnd(6) + "Nome".padEnd(25) + "Status".padEnd(14) + "Domínio".padEnd(domainWidth) + "Projeto"),
    chalk.dim("─".repeat(45 + domainWidth + 10)),
  ];

  for (const app of appList) {
    const status = app.status || "STOPPED";
    const color = STATUS_COLORS[status] || "white";
    const statusText = status.charAt(0) + status.slice(1).toLowerCase();
    lines.push(
      String(app.id || "").padEnd(6)
      + (app.name || "").padEnd(25)
      + chalk[color](statusText.padEnd(14))
      + (app.domain || "-").padEnd(domainWidth)
      + String(app.project || ""),
    );
  }

  lines.push(`\n📦 Total: ${appList.length} app(s)\n`);
  return lines.join("\n");
}
