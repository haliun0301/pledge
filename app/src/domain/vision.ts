export type SectorSource = 'ai' | 'user';

export type VisionSector = {
  id: string;
  label: string;
  source: SectorSource;
  score: number | null;
  dreamContext?: string;
};

export type VisionWheel = {
  sectors: VisionSector[];
  maxSectors: 6;
};

export type WheelSlice = VisionSector & {
  index: number;
  startAngle: number;
  endAngle: number;
  centerAngle: number;
};

export const MAX_WHEEL_SECTORS = 6;
export const WHEEL_LAYERS = 10;

export function createWheelSliceLayout(sectors: VisionSector[]): WheelSlice[] {
  if (!sectors.length) return [];
  const slice = 360 / sectors.length;
  return sectors.map((sector, index) => ({
    ...sector,
    index,
    startAngle: index * slice - 90,
    endAngle: (index + 1) * slice - 90,
    centerAngle: index * slice + slice / 2 - 90,
  }));
}

export function setSectorScore(sectors: VisionSector[], sectorId: string, score: number): VisionSector[] {
  const safeScore = Math.max(1, Math.min(WHEEL_LAYERS, Math.round(score)));
  return sectors.map((sector) => sector.id === sectorId ? { ...sector, score: safeScore } : sector);
}

export function addUserSector(sectors: VisionSector[], label: string): VisionSector[] {
  const trimmed = label.trim();
  if (!trimmed || sectors.length >= MAX_WHEEL_SECTORS) return sectors;
  return [...sectors, {
    id: `sector-${Date.now()}`,
    label: trimmed,
    source: 'user',
    score: null,
  }];
}

export function allSectorsRated(sectors: VisionSector[]): boolean {
  return sectors.length > 0 && sectors.every((sector) => sector.score !== null);
}
