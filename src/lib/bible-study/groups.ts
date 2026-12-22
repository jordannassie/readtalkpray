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

export async function groupsForCity(cityName: string, stateAbbr: string): Promise<PublicGroup[]> {
  const groups = await allPublicGroups();
  const city = normalize(cityName);
  const state = normalize(stateAbbr);
  return groups.filter((group) => {
    if (normalize(group.city) !== city) return false;
    const groupState = normalize(group.state);
    return !groupState || groupState === state || groupState.startsWith(state);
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
