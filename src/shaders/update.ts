import { params, getUniformStructForBindingIndex } from "@/shaders/params";
import { createShader, createPipeline, createBindGroup, getNumAgents } from "@/gpu";
import { buffers } from "@/buffers/buffers";
import { trailIndex, wrapCoordinate } from "@/shaders/utils";
const wgs = 256; // 256 because going lower exceeds a webgpu limit  of 65,535 workgroups per dispatch dimension, sometimes less is too much!
const dispatch = Math.ceil(getNumAgents() / wgs);
console.log("update: ", dispatch);

export const update = () => {
	const updateAgents = createShader(updateAgents_shader);
	const { pipeline } = createPipeline(updateAgents, "updateAgents");
	const { bindGroup } = createBindGroup(pipeline, [
		{ buffer: buffers.agentBuffer },
		{ buffer: buffers.trailBuffer },
		{ buffer: buffers.uniformBuffer },
	]);

	return (encoder: GPUCommandEncoder) => {
		const pass = encoder.beginComputePass();
		pass.label = "updateAgents";
		pass.setPipeline(pipeline);
		pass.setBindGroup(0, bindGroup);
		pass.dispatchWorkgroups(dispatch);
		pass.end();
	};
};

export const agentStruct = `
struct Agent {
		x: f32,
		y: f32,
		angle: f32,
}
`;

export const updateAgents_shader = `
${agentStruct}

@group(0) @binding(0) var<storage, read_write> agents: array<Agent>;
@group(0) @binding(1) var<storage, read_write> trailBuffer: array<f32>;
${getUniformStructForBindingIndex(2)}


${trailIndex}
${wrapCoordinate}

fn sampleTrail(x: f32, y: f32) -> f32 {
	return trailBuffer[trailIndex(x, y)];
}

const PI = 3.14159;


@compute @workgroup_size(${wgs})
	fn updateAgents(@builtin(global_invocation_id) global_id: vec3<u32>) {
		${params}
		let i = global_id.x;

		var agent = agents[i];

		let centerAngle = agent.angle;
		let leftAngle = centerAngle - sensorAngle;
		let rightAngle = centerAngle + sensorAngle;

		let cx = agent.x + cos(agent.angle) * sensorDist;
		let cy = agent.y + sin(agent.angle) * sensorDist;

		let lx = agent.x + cos(leftAngle) * sensorDist;
		let ly = agent.y + sin(leftAngle) * sensorDist;

		let rx = agent.x + cos(rightAngle) * sensorDist;
		let ry = agent.y + sin(rightAngle) * sensorDist;

		let cVal = sampleTrail(cx, cy);
		let lVal = sampleTrail(lx, ly);
		let rVal = sampleTrail(rx, ry);

		var val = cVal;
		if (lVal > rVal) {agent.angle -= turnAngle; val=lVal; }
		if (rVal > lVal) {agent.angle += turnAngle; val=rVal; }
		if(val == 0.0) { agent.angle = centerAngle; }
		let vel = speed * (0.66 + val);
		agent.x = wrapCoordinate(agent.x + vel * cos(agent.angle), WIDTH);
		agent.y = wrapCoordinate(agent.y + vel * sin(agent.angle), HEIGHT);

		agents[i] = agent;
	}

`;
