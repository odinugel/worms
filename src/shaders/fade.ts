import { getIndex } from "@/shaders/utils";
import { getUniformStructForBindingIndex, params } from "@/shaders/params";
import { createShader, createPipeline, createBindGroup, width, height } from "@/gpu";
import type { Buffers } from "@/buffers/buffers";

const wgs = 16; //16x16

export const fade = ({ trailBuffer, uniformBuffer, depositBuffer }: Buffers) => {
	const [dispatchX, dispatchY] = [width / wgs, height / wgs];
	const fadeTrail = createShader(fadeTrail_shader);
	const { pipeline } = createPipeline(fadeTrail, "fadeTrail");
	const { bindGroup } = createBindGroup(pipeline, [
		{ buffer: trailBuffer },
		{ buffer: depositBuffer },
		{ buffer: uniformBuffer },
	]);

	return (encoder: GPUCommandEncoder) => {
		const pass = encoder.beginComputePass();
		pass.label = "fadeTrail";
		pass.setPipeline(pipeline);
		pass.setBindGroup(0, bindGroup);
		pass.dispatchWorkgroups(dispatchX, dispatchY);
		pass.end();
	};
};

const fadeTrail_shader = `
${getIndex}
@group(0) @binding(0) var<storage, read_write> trailBuffer: array<f32>;
@group(0) @binding(1) var<storage, read_write> depositBuffer: array<atomic<u32>>;
${getUniformStructForBindingIndex(2)}
@compute @workgroup_size(${wgs},${wgs})
fn fadeTrail(@builtin(global_invocation_id) id: vec3<u32>) {
	${params}
	let x = i32(id.x);
	let y = i32(id.y);
	let idx = getIndex(x, y);
	let agentCount = atomicExchange(&depositBuffer[idx], 0u);
	let deposited = f32(agentCount) * params.depositAmount;
	trailBuffer[idx] = min(params.maxDeposit, trailBuffer[idx] + deposited) * params.decayFactor;
}
`;
