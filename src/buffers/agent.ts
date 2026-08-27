import { createBuffer, writeBuffer, getNumAgents, width, height } from "@/gpu";

export const createAgentBuffer = () => {
	const numberOfAgents = getNumAgents();
	const agents = new Float32Array(numberOfAgents * 3);
	for (let i = 0; i < numberOfAgents; i++) {
		agents[i * 3 + 0] = 0.5 * width;
		agents[i * 3 + 1] = 0.5 * height;
		agents[i * 3 + 2] = Math.random() * 2 * Math.PI;
	}

	const buffer = createBuffer({
		label: "Agent Buffer",
		size: agents.byteLength,
		usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
	});

	writeBuffer(buffer, agents.buffer);
	return buffer;
};

export const agent_size = 12; // 3 32bit-floats = 12 bytes
