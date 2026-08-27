import { context, createShader, createBindGroup, createRenderPipeline, createRenderBundleEncoder, format } from "@/gpu";
import { getUniformStructForBindingIndex, params } from "@/shaders/params";
import { buffers } from "@/buffers/buffers";
export const render = () => {
	const vertex = createShader(vertex_shader);
	const fragment = createShader(fragment_shader);

	const pipeline = createRenderPipeline({
		label: "Render Pipeline",
		layout: "auto",
		vertex: { module: vertex, entryPoint: "vs_main" },
		fragment: {
			module: fragment,
			entryPoint: "fs_main",
			targets: [{ format }],
		},
	});

	const { bindGroup: blitGroup } = createBindGroup(pipeline, [
		{ buffer: buffers.trailBuffer },
		{ buffer: buffers.uniformBuffer },
	]);

	const bundleEncoder = createRenderBundleEncoder();
	bundleEncoder.setPipeline(pipeline);
	bundleEncoder.setBindGroup(0, blitGroup);
	bundleEncoder.draw(6, 1, 0, 0);

	const bundle = bundleEncoder.finish();
	return (encoder: GPUCommandEncoder) => {
		const pass = encoder.beginRenderPass({
			colorAttachments: [
				{
					view: context.getCurrentTexture().createView({ format }),
					loadOp: "clear",
					storeOp: "store",
					clearValue: { r: 0.0, g: 0.0, b: 0.0, a: 1.0 },
				},
			],
		});

		pass.label = "Render Pass";

		pass.executeBundles([bundle]);
		pass.end();
	};
};

const fragment_shader = `

	struct VSOut {
		@builtin(position) pos: vec4<f32>,
		@location(0) uv: vec2<f32>,
	};

	@group(0) @binding(0) var<storage, read> trailBuffer: array<f32>;
	${getUniformStructForBindingIndex(1)}

	@fragment
	fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
		${params}
		let x = i32(in.pos.x);
		let y = i32(in.pos.y);
		let index = y * i32(params.WIDTH) + x;

		let intensity = clamp(
			trailBuffer[index] * params.trailSensitivity,
			0.0,
			1.0,
		);

		let color = vec3<f32>(
			params.r,
			params.g,
			params.b,
		);

		return vec4<f32>(color * intensity, 1.0);
	}
`;

const vertex_shader = `
	struct VSOut {
			@builtin(position) pos: vec4<f32>,
			@location(0) uv: vec2<f32>,
		};

	@vertex
	fn vs_main(@builtin(vertex_index) vertIndex: u32) -> VSOut {
			var positions = array<vec2<f32>, 6>(
					vec2(-1.0, -1.0),
					vec2(1.0, -1.0),
					vec2(-1.0, 1.0),
					vec2(-1.0, 1.0),
					vec2(1.0, -1.0),
					vec2(1.0, 1.0)
			);
			let uvPositions = array<vec2<f32>, 6>(
					vec2(0.0, 0.0),
					vec2(1.0, 0.0),
					vec2(0.0, 1.0),
					vec2(0.0, 1.0),
					vec2(1.0, 0.0),
					vec2(1.0, 1.0)
			);
			var out: VSOut;
			out.pos = vec4<f32>(positions[vertIndex], 0.0, 1.0);
			out.uv = uvPositions[vertIndex];
			return out;
	}
`;
