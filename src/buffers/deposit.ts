import { createBuffer, height, width } from "@/gpu";

export const createDepositBuffer = () =>
	createBuffer({
		label: "Deposit Buffer",
		size: new Float32Array(width * height).byteLength,
		usage: GPUBufferUsage.STORAGE,
	});
