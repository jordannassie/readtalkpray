import { demoGroups } from "@/lib/groups/demo";
import { listApprovedGroups } from "@/lib/groups/queries";
import type { PublicGroup } from "@/lib/groups/types";

function normalize(value: string | null | undefined) {
  return (value ?? "").trim().toLowerCase();
}

async function allPublicGroups(): Promise<PublicGroup[]> {
  const [real, demo] = await Promise.all([listApprovedGroups().catch(() => []), demoGroups()]);
  return [...real, ...demo];
}

export async function groupsForCity(cityName: string, stateOrCountry: string): Promise<PublicGroup[]> {
  const groups = await allPublicGroups();
  const city = normalize(cityName);
  const place = normalize(stateOrCountry);
  return groups.filter((group) => {
    if (normalize(group.city) !== city) return false;
    if (!place) return true;
    const groupState = normalize(group.state);
    const groupCountry = normalize(group.country);
    return (
      !groupState ||
      groupState === place ||
      groupState.startsWith(place) ||
      groupCountry === place ||
      groupCountry.startsWith(place)
    );
  });
}

export async function groupsForState(stateAbbr: string, stateName: string): Promise<PublicGroup[]> {
  const groups = await allPublicGroups();
  const abbr = normalize(stateAbbr);
  const name = normalize(stateName);
  return groups.filter((group) => {
    const groupState = normalize(group.state);
    if (!groupState) return false;
    return groupState === abbr || groupState === name || groupState.startsWith(abbr);
  });
}
