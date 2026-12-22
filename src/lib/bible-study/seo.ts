import { faqPageJsonLd, absoluteUrl, breadcrumbJsonLd, collectionPageJsonLd, jsonLdGraph } from "@/lib/seo/jsonld";
import { publicMetadata, SITE } from "@/lib/groups/seo";
import type { UsCityRef, UsStateRecord, WorldCityRef, WorldCountryRecord } from "./types";
import { cityFaqs, cityPath, placeLabel, statePath } from "./cities";
import { worldCityFaqs, worldCityPath, worldCountryPath, worldPlaceLabel } from "./world-cities";
import { JORDAN_PHOTO } from "./types";

export function hubMetadata() {
  const title = "Start or Join a Bible Study Group in Your City";
  const description =
    "Find or start a Read Talk Pray Bible study near you. Browse U.S. and global cities, meet around a table, and begin with Read, Talk, and Pray—no building required.";
  return {
    ...publicMetadata({ title, description, path: "/bible-study" }),
    openGraph: {
      title,
      description,
      url: `${SITE}/bible-study`,
      siteName: "Read Talk Pray",
      type: "website",
      images: [{ url: JORDAN_PHOTO, alt: "Jordan Nassie, co-founder of Read Talk Pray" }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [JORDAN_PHOTO],
    },
  };
}

export function hostKitMetadata() {
  const title = "Free 4-Week Bible Study Host Kit — Start Your First Group";
  const description =
    "Print or save this free Read Talk Pray host kit: first-night checklist, invite texts, and 4 weeks of Gospel of John session guides to start your Bible study group.";
  const path = "/bible-study/host-kit";
  return {
    ...publicMetadata({ title, description, path }),
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      siteName: "Read Talk Pray",
      type: "website",
      images: [{ url: JORDAN_PHOTO, alt: "Jordan Nassie, co-founder of Read Talk Pray" }],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [JORDAN_PHOTO] },
  };
}

export function stateMetadata(state: UsStateRecord) {
  const title = `Bible Study Groups in ${state.name}`;
  const description = `Start or join a Read Talk Pray Bible study in ${state.name}. Browse cities, gather friends, and host a simple Read, Talk, Pray group near you.`;
  const path = statePath(state.slug);
  return {
    ...publicMetadata({ title, description, path }),
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      siteName: "Read Talk Pray",
      type: "website",
      images: [{ url: JORDAN_PHOTO, alt: "Jordan Nassie, co-founder of Read Talk Pray" }],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [JORDAN_PHOTO] },
  };
}

export function cityMetadata(city: UsCityRef) {
  const place = placeLabel(city);
  const title = `Bible Study in ${place} | Start a Group`;
  const description = `Start a small-group Bible study in ${place}. Read a chapter, talk it through, and pray together with Read Talk Pray—or ask Jordan for personal help hosting night one.`;
  const path = cityPath(city);
  return {
    ...publicMetadata({ title, description, path }),
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      siteName: "Read Talk Pray",
      type: "website",
      images: [{ url: JORDAN_PHOTO, alt: "Jordan Nassie, co-founder of Read Talk Pray" }],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [JORDAN_PHOTO] },
  };
}

export function hubJsonLd(items: { name: string; path: string }[]) {
  return jsonLdGraph(
    collectionPageJsonLd({
      name: "Start or Join a Bible Study Group in Your City",
      description: "Directory of U.S. and global cities where you can start or join a Read Talk Pray Bible study group.",
      path: "/bible-study",
      items,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible Study", path: "/bible-study" },
    ]),
    howToJsonLd(),
    faqPageJsonLd([
      {
        question: "How do I start a Bible study group with Read Talk Pray?",
        answer: "Choose your city, create a free account, and submit a simple group application—or message Jordan for personal help. Groups follow Read, Talk, Pray.",
      },
      {
        question: "Where can Read Talk Pray groups meet?",
        answer: "Homes, coffee shops, campuses, workplaces, and other everyday places. No dedicated church building is required.",
      },
      {
        question: "Is Read Talk Pray free?",
        answer: "Yes. There is no membership fee and no mandatory donations. Local groups are led by volunteer hosts.",
      },
    ]),
  );
}

export function hostKitJsonLd() {
  const path = "/bible-study/host-kit";
  return jsonLdGraph(
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`,
      name: "Free 4-Week Bible Study Host Kit",
      description: "Printable host kit with checklist, invite texts, and four Gospel of John session guides.",
      url: absoluteUrl(path),
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE}/#website` },
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible Study", path: "/bible-study" },
      { name: "Host Kit", path },
    ]),
    {
      "@type": "HowTo",
      name: "How to use the Read Talk Pray host kit",
      description: "Start your first Bible study group with a free printable 4-week kit.",
      step: [
        { "@type": "HowToStep", name: "Print or save the kit", text: "Use Print / Save as PDF to keep the checklist and session guides handy." },
        { "@type": "HowToStep", name: "Invite a few friends", text: "Copy one of the ready-to-send invite texts and share it." },
        { "@type": "HowToStep", name: "Host night one", text: "Follow the first-night checklist and Week 1 guide in the Gospel of John." },
      ],
    },
  );
}

export function countryMetadata(country: WorldCountryRecord) {
  const title = `Bible Study Groups in ${country.name}`;
  const description = `Start or join a Read Talk Pray Bible study in ${country.name}. Browse major cities and host a simple Read, Talk, Pray group near you.`;
  const path = worldCountryPath(country.slug);
  return {
    ...publicMetadata({ title, description, path }),
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      siteName: "Read Talk Pray",
      type: "website",
      images: [{ url: JORDAN_PHOTO, alt: "Jordan Nassie, co-founder of Read Talk Pray" }],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [JORDAN_PHOTO] },
  };
}

export function worldCityMetadata(city: WorldCityRef) {
  const place = worldPlaceLabel(city);
  const title = `Bible Study in ${place} | Start a Group`;
  const description = `Start a small-group Bible study in ${place}. Read a chapter, talk it through, and pray together with Read Talk Pray—or ask Jordan for personal help hosting night one.`;
  const path = worldCityPath(city);
  return {
    ...publicMetadata({ title, description, path }),
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      siteName: "Read Talk Pray",
      type: "website",
      images: [{ url: JORDAN_PHOTO, alt: "Jordan Nassie, co-founder of Read Talk Pray" }],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [JORDAN_PHOTO] },
  };
}

export function countryJsonLd(country: WorldCountryRecord, cities: WorldCityRef[]) {
  const path = worldCountryPath(country.slug);
  return jsonLdGraph(
    collectionPageJsonLd({
      name: `Bible Study Groups in ${country.name}`,
      description: `Cities in ${country.name} where you can start or join a Read Talk Pray Bible study.`,
      path,
      items: cities.map((city) => ({ name: worldPlaceLabel(city), path: worldCityPath(city) })),
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible Study", path: "/bible-study" },
      { name: country.name, path },
    ]),
    howToJsonLd(country.name),
  );
}

export function worldCityJsonLd(city: WorldCityRef) {
  const path = worldCityPath(city);
  const place = worldPlaceLabel(city);
  return jsonLdGraph(
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`,
      name: `Bible Study in ${place}`,
      description: `Start a Read Talk Pray Bible study group in ${place}.`,
      url: absoluteUrl(path),
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE}/#website` },
      about: {
        "@type": "Place",
        name: place,
        address: {
          "@type": "PostalAddress",
          addressLocality: city.name,
          addressCountry: city.countryCode,
        },
      },
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible Study", path: "/bible-study" },
      { name: city.countryName, path: worldCountryPath(city.countrySlug) },
      { name: city.name, path },
    ]),
    howToJsonLd(place),
    faqPageJsonLd(worldCityFaqs(city)),
  );
}

export function stateJsonLd(state: UsStateRecord, cities: UsCityRef[]) {
  const path = statePath(state.slug);
  return jsonLdGraph(
    collectionPageJsonLd({
      name: `Bible Study Groups in ${state.name}`,
      description: `Cities in ${state.name} where you can start or join a Read Talk Pray Bible study.`,
      path,
      items: cities.map((city) => ({ name: placeLabel(city), path: cityPath(city) })),
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible Study", path: "/bible-study" },
      { name: state.name, path },
    ]),
    howToJsonLd(state.name),
  );
}

export function cityJsonLd(city: UsCityRef) {
  const path = cityPath(city);
  const place = placeLabel(city);
  return jsonLdGraph(
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`,
      name: `Bible Study in ${place}`,
      description: `Start a Read Talk Pray Bible study group in ${place}.`,
      url: absoluteUrl(path),
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE}/#website` },
      about: {
        "@type": "Place",
        name: place,
        address: {
          "@type": "PostalAddress",
          addressLocality: city.name,
          addressRegion: city.stateAbbr,
          addressCountry: "US",
        },
      },
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible Study", path: "/bible-study" },
      { name: city.stateName, path: statePath(city.stateSlug) },
      { name: city.name, path },
    ]),
    howToJsonLd(place),
    faqPageJsonLd(cityFaqs(city)),
  );
}

function howToJsonLd(place?: string) {
  const where = place ? ` in ${place}` : "";
  return {
    "@type": "HowTo",
    name: `How to start a Read Talk Pray Bible study${where}`,
    description: `Start a simple Bible reading group${where} in a few minutes.`,
    step: [
      {
        "@type": "HowToStep",
        name: "Choose your city",
        text: "Open your city’s page or search the U.S. and global Bible study directory.",
      },
      {
        "@type": "HowToStep",
        name: "Reach out or create your account",
        text: "Message Jordan for personal help, or sign up and start a group yourself.",
      },
      {
        "@type": "HowToStep",
        name: "Gather friends around the Bible",
        text: "Meet for about an hour: read a chapter, talk about it, and pray together.",
      },
    ],
  };
}
