import { params } from "@/shaders/params";

export const random = `
	fn random() -> f32 {
			return fract(sin(dot(vec2(12.9898, 78.233), vec2(12.9898, 78.233))) * 43758.5453);
	}
`;

export const getIndex = `
	fn getIndex(x: i32, y: i32) -> i32 {
			${params}
			return y * i32(WIDTH) + x;
	}
`;

export const wrapCoordinate = `
fn wrapCoordinate(value: f32, limit: f32) -> f32 {
	return value - floor(value / limit) * limit;
}
`;

export const trailIndex = `
fn trailIndex(x: f32, y: f32) -> u32 {
	let wrappedX = wrapCoordinate(x, params.WIDTH);
	let wrappedY = wrapCoordinate(y, params.HEIGHT);

	return
		u32(floor(wrappedY)) * u32(params.WIDTH) +
		u32(floor(wrappedX));
}
`;
