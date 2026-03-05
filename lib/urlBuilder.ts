export type LinkType = "captureRequests" | "cProducts" | "experiences";

export function parseProductTypes(raw: string): string[] {
  return raw
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function buildUrl(productTypes: string[], linkType: LinkType): string {
  const encoded = productTypes.map((pt) => `"${pt}"`).join(",");
  const filterValue = `{"productType":[${encoded}]}`;

  if (linkType === "captureRequests") {
    const params = new URLSearchParams();
    params.set("sort", '{"modifiedAt":"DESC"}');
    params.set("first", "50");
    params.set("tabsFilter", '{"status":["pending"]}');
    params.set("filter", filterValue);
    return `https://backstage.eko.com/capturerequests?${params.toString()}`;
  }

  if (linkType === "cProducts") {
    const params = new URLSearchParams();
    params.set("statusTab", '{"dnaApprovalStatus":[null]}');
    params.set("sort", '{"createdAt":"DESC"}');
    params.set("filter", filterValue);
    params.set("first", "50");
    return `https://backstage.eko.com/cproducts?${params.toString()}`;
  }

  // experiences
  const params = new URLSearchParams();
  params.set("sort", '{"modifiedAt":"DESC"}');
  params.set("first", '"50"');
  params.set("filter", filterValue);
  return `https://backstage.eko.com/experiences?${params.toString()}`;
}
