/** Screenshot paths keyed by project name — replace files in /public/projects/ */
export const projectScreenshots: Record<string, string> = {
  Vcathlab: '/projects/vcathlab.svg',
  DigiMenue: '/projects/digimenue.svg',
  Bazar3d: '/projects/bazar3d.svg',
  Iranyol: '/projects/iranyol.svg',
  Evtech: '/projects/evtech.svg',
  Teransfootball: '/projects/teransfootball.svg',
}

export function getProjectScreenshot(name: string): string | undefined {
  return projectScreenshots[name]
}
