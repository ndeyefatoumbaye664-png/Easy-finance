export function parseCSV(text) {
  const firstLine = text.split(/\r?\n/)[0] || "";
  const delimiter = firstLine.includes(";")
    ? ";"
    : firstLine.includes("\t")
      ? "\t"
      : ",";

  return text
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => line.split(delimiter).map((cell) => cell.trim()));
}

export function getRequiredFields(importType) {
  if (importType.startsWith("Transactions")) {
    return ["Date", "Libellé", "Montant", "Type", "Compte"];
  }

  if (importType === "Comptes financiers") {
    return ["Nom du compte", "Type de compte", "Solde"];
  }

  if (importType === "Soldes d’ouverture") {
    return ["Compte", "Solde initial", "Date"];
  }

  if (importType === "Créances clients") {
    return ["Client", "Référence", "Montant", "Échéance"];
  }

  if (importType === "Dettes & engagements") {
    return ["Bénéficiaire", "Nature", "Montant", "Échéance"];
  }

  return ["Date", "Libellé", "Montant", "Compte"];
}

export function createColumnMapping(headers, requiredFields) {
  return Object.fromEntries(
    headers.map((header, index) => [header, requiredFields[index] || ""])
  );
}

export function hasRequiredColumnMappings(mapping, requiredFields) {
  const mappedFields = new Set(Object.values(mapping).filter(Boolean));
  return requiredFields.every((field) => mappedFields.has(field));
}
