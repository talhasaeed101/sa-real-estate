import fs from "node:fs";

function inspect(path) {
  const html = fs.readFileSync(path, "utf8");
  console.log("====", path, "====");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const ogTitle = html.match(/property="og:title" content="([^"]+)"/)?.[1];
  const ogImage = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  const ogW = html.match(/property="og:image:width" content="([^"]+)"/)?.[1];
  const ogH = html.match(/property="og:image:height" content="([^"]+)"/)?.[1];
  const tw = html.match(/name="twitter:card" content="([^"]+)"/)?.[1];
  const robots = html.match(/name="robots" content="([^"]+)"/)?.[1];
  const theme = html.includes('name="theme-color"');
  const apple = html.includes('rel="apple-touch-icon"');
  const h1 = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gis)].map((m) =>
    m[1].replace(/<[^>]+>/g, "").trim(),
  );
  const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gis)].map(
    (m) => JSON.parse(m[1]),
  );
  console.log({
    title,
    canonical,
    ogTitle,
    ogImage,
    ogW,
    ogH,
    tw,
    robots,
    theme,
    apple,
    h1,
    jsonLd: ld.length,
  });
  for (const item of ld) {
    if (item["@graph"]) {
      console.log(
        "graph",
        item["@graph"].map((g) => ({
          type: g["@type"],
          name: g.name,
          tel: g.telephone,
          url: g.url,
        })),
      );
    } else {
      console.log(
        "breadcrumb",
        item["@type"],
        item.itemListElement?.map((i) => i.name),
      );
    }
  }
}

inspect(".next/server/app/index.html");
inspect(".next/server/app/properties.html");
inspect(".next/server/app/about.html");
