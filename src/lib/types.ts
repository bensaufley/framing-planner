interface Base {
  id?: string;
  x: number;
  y: number;
  length: number;
}

export interface Plate extends Base {
  type: 'plate';
}

export interface Stud extends Base {
  type: 'stud';
}

export type Beam = Plate | Stud;

export interface FlatConfig {
  width: number;
  height: number;
  spacing: number;
  side: 'left' | 'right';
}

export interface ThreeConfig extends FlatConfig {
  x: number;
  z: number;
  rotate: number;
}
