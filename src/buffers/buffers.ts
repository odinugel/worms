import { createAgentBuffer } from "@/buffers/agent";
import { createDepositBuffer } from "@/buffers/deposit";
import { createTrailBuffer } from "@/buffers/trail";
import { createUniformBuffer } from "@/buffers/uniform";

export type Buffers = {
	agentBuffer: GPUBuffer;
	trailBuffer: GPUBuffer;
	uniformBuffer: GPUBuffer;
	depositBuffer: GPUBuffer;
};

export const buffers: Buffers = {
	agentBuffer: createAgentBuffer(),
	trailBuffer: createTrailBuffer(),
	uniformBuffer: createUniformBuffer(),
	depositBuffer: createDepositBuffer(),
};
