export function getThemeAssetUrl(filename: string) {
  return (
    (globalThis as any).SHOPIFY_THEME_ASSETS?.[filename] ??
    `/assets/${filename}`
  ) as string
}
