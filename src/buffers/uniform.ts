import { createBuffer } from "@/gpu";

export const createUniformBuffer = () =>
	createBuffer({
		label: "Global Params Buffer",
		size: 64,
		usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
	});
