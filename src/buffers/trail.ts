import { createBuffer, width, height } from "@/gpu";

export const createTrailBuffer = () =>
	createBuffer({
		label: "Trail Buffer",
		size: new Float32Array(width * height).byteLength,
		usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
	});
