import { trailIndex, wrapCoordinate } from "@/shaders/utils";
import { agentStruct } from "@/shaders/update";
import { params, getUniformStructForBindingIndex } from "@/shaders/params";
import { createShader, createPipeline, createBindGroup, getNumAgents } from "@/gpu";
import type { Buffers } from "@/buffers/buffers";

const wgs = 256; // 256 because going lower exceeds a webgpu limit  of 65,535 workgroups per dispatch dimension, sometimes less is too much!
const numberOfAgents = Math.floor(getNumAgents() / wgs) * wgs;
const dispatch = Math.ceil(numberOfAgents / wgs);

export const deposit = ({ agentBuffer, depositBuffer, uniformBuffer }: Buffers) => {
	const depositTrail = createShader(depositTrail_shader);
	const { pipeline: deposit_pipeline } = createPipeline(depositTrail, "depositTrail");

	const { bindGroup: deposit_bg } = createBindGroup(deposit_pipeline, [
		{ buffer: agentBuffer },
		{ buffer: depositBuffer },
		{ buffer: uniformBuffer },
	]);

	return (encoder: GPUCommandEncoder) => {
		const pass = encoder.beginComputePass();
		pass.label = "depositTrail";
		pass.setPipeline(deposit_pipeline);
		pass.setBindGroup(0, deposit_bg);
		pass.dispatchWorkgroups(dispatch);
		pass.end();
	};
};

const depositTrail_shader = `
${agentStruct}
${wrapCoordinate}
${trailIndex}

@group(0) @binding(0) var<storage, read> agents: array<Agent>;
@group(0) @binding(1) var<storage, read_write> depositBuffer: array<atomic<u32>>;
${getUniformStructForBindingIndex(2)}
@compute @workgroup_size(${wgs})
fn depositTrail(@builtin(global_invocation_id) global_id: vec3<u32>) {
	${params}
	let agent = agents[global_id.x];
	let index = trailIndex(agent.x, agent.y);

	atomicAdd(&depositBuffer[index], 1u);
}
`;
