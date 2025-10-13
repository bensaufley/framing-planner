import type { FlatConfig, Beam, Plate, Stud } from './types';

export const BEAM_THICKNESS = 1.5;

const buildWall = ({ width, height, spacing }: FlatConfig): readonly Beam[] => {
  const plates: readonly Plate[] = [
    { id: 'base', type: 'plate', x: 0, y: 0, length: width },
    { id: 'top', type: 'plate', x: 0, y: height - BEAM_THICKNESS, length: width },
  ];

  const studs = Array.from(
    { length: Math.floor(width / spacing) + 1 },
    (_, i): Stud => ({
      x: i * spacing,
      y: BEAM_THICKNESS,
      type: 'stud',
      length: height - BEAM_THICKNESS * 2,
    }),
  );
  const lastStud = studs.at(-1)!;
  if (lastStud.x >= width - BEAM_THICKNESS * 2) {
    studs.pop();
  }
  studs.push({
    x: width - BEAM_THICKNESS,
    y: BEAM_THICKNESS,
    type: 'stud',
    length: height - BEAM_THICKNESS * 2,
  });

  return [...plates, ...studs];
};

export default buildWall;
