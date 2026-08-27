import { getSize } from "@/window";
import { agent_size } from "@/buffers/agent";

export const getWindowSize = (limits: GPUSupportedLimits) =>
	getSize(limits.maxTextureDimension2D, limits.maxStorageBufferBindingSize);

const initCanvas = (width: number, height: number) => {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	canvas.style.position = "fixed";
	canvas.style.top = "0";
	canvas.style.left = "0";
	canvas.style.width = "100%";
	canvas.style.height = "100%";
	document.body.appendChild(canvas);
	return canvas;
};

const getContext = async (): Promise<_Context> => {
	try {
		const adapter = await navigator.gpu.requestAdapter();
		if (!adapter) return { error: "No GPU" } as _Context;
		console.log(adapter.limits);
		const requiredLimits = { maxStorageBufferBindingSize: 134217728, maxComputeWorkgroupsPerDimension: 65535 };
		if (adapter.limits.maxBufferSize > 134217728) {
			requiredLimits.maxStorageBufferBindingSize = 134217728 * 2;
			requiredLimits.maxComputeWorkgroupsPerDimension = 65535 * 2;
		}
		const device = await adapter.requestDevice({ requiredLimits: {} });
		const format = navigator.gpu.getPreferredCanvasFormat();
		const { width, height } = getWindowSize(device.limits);
		const canvas = initCanvas(width, height);
		const context = canvas.getContext("webgpu") as GPUCanvasContext;
		context.configure({ device, format });
		return { canvas, context, device, format, width, height };
	} catch {
		return { error: "No GPU" } as _Context;
	}
};

interface _Context {
	canvas: HTMLCanvasElement;
	context: GPUCanvasContext;
	device: GPUDevice;
	format: GPUTextureFormat;
	error?: string;
	width: number;
	height: number;
}

export const { canvas, context, device, format, width, height, error } = await getContext();

export const getNumAgents = () => Math.floor(device.limits.maxStorageBufferBindingSize / agent_size);

console.log(device.limits);

export const commit = (encoder: GPUCommandEncoder) => device.queue.submit([encoder.finish()]);
export const createShader = (code: string) => device.createShaderModule({ code });
export const createEncoder = () => device.createCommandEncoder();
export const createPipeline = (
	shaderModule: GPUShaderModule,
	entryPoint: string,
	layout: GPUPipelineLayout | "auto" = "auto" as const,
) => {
	const pipeline = device.createComputePipeline({
		label: `${entryPoint}_pipeline`,
		layout,
		compute: {
			module: shaderModule,
			entryPoint: entryPoint,
		},
	});

	return { pipeline };
};

type BindGroupResources = (GPUBindingResource | { buffer: GPUBuffer })[];

export const createBindGroup = (
	pipeline: GPUComputePipeline | GPURenderPipeline,
	resources: BindGroupResources,
	group = 0,
) => {
	const bindGroup = device.createBindGroup({
		label: `${pipeline.label}_bindGroup`,
		layout: pipeline.getBindGroupLayout(group),
		entries: resources.map((resource, i) => ({
			binding: i,
			resource,
		})),
	});

	return { bindGroup };
};

export const createBindGroups = (
	pipeline: GPUComputePipeline | GPURenderPipeline,
	groups: BindGroupResources[],
): GPUBindGroup[] => {
	return groups.map((resources, groupIndex) =>
		device.createBindGroup({
			label: `${pipeline.label}_bindGroup_${groupIndex}`,
			layout: pipeline.getBindGroupLayout(groupIndex),
			entries: resources.map((resource, i) => ({
				binding: i,
				resource,
			})),
		}),
	);
};

export const createBuffer = (descriptor: GPUBufferDescriptor) => device.createBuffer(descriptor);
export const writeBuffer = (buffer: GPUBuffer, data: BufferSource, offset = 0) =>
	device.queue.writeBuffer(buffer, offset, data);

export const createBindGroupLayout = (descriptor: GPUBindGroupLayoutDescriptor) =>
	device.createBindGroupLayout(descriptor);

export const createComputePipeline = (descriptor: GPUComputePipelineDescriptor) =>
	device.createComputePipeline(descriptor);

export const createRenderPipeline = (descriptor: GPURenderPipelineDescriptor) =>
	device.createRenderPipeline(descriptor);

export const createRenderBundleEncoder = () => device.createRenderBundleEncoder({ colorFormats: [format] });
