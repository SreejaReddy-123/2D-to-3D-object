export type Hinge = "left" | "right" | "top" | "bottom" | "back";

export interface Panel {
  id: string;

  width: number;
  height: number;

  x: number;
  y: number;

  color: string;

  hinge?: Hinge;
}