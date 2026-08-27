export const frac = (num: number) => num - Math.floor(num);
export const align = (value: number, to: number) => Math.ceil(value / to) * to;
export const clamp = (num: number, min: number, max: number) => Math.min(Math.max(num, min), max);
export const normalize = (num: number, min: number, max: number) => (num - min) / (max - min);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothStep = (a: number, b: number, t: number) => lerp(a, b, t * t * (3 - 2 * t));
export const inverseLerp = (a: number, b: number, v: number) => (v - a) / (b - a);
export const remap = (a1: number, b1: number, a2: number, b2: number, v: number) =>
	lerp(a2, b2, inverseLerp(a1, b1, v));

export const randomFrom = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export const isProbablyTouch = () => window.innerWidth < 500 || window.innerHeight < 500;
