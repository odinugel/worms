import { getRgb } from "@/controls/hue";
import { getSpeed } from "@/controls/speed";
import { device, width, height } from "@/gpu";
import { buffers } from "@/buffers/buffers";
const globalParamsData = new Float32Array(16);
const _get_params = () => {
	const speed = getSpeed();
	const turnAngle = speed ** Math.PI;
	// const decayFactor = speed < 1.0 ? 0.95 : 0.0009;
	const decayFactor =  0.94;
	return {
		speed,
		trailSensitivity: 1,
		decayFactor,
		turnAngle,
		maxDeposit: 1.0,
		depositAmount: 0.001,
		sensorDist: Math.PI + turnAngle,
		sensorAngle: Math.PI - turnAngle,
	};
};

export const updateGlobalParams = () => {
	const rgb = getRgb();
	const { speed, decayFactor, depositAmount, maxDeposit, trailSensitivity, sensorAngle, sensorDist, turnAngle } =
		_get_params();

	// WIDTH
	globalParamsData[0] = width;

	// HEIGHT
	globalParamsData[1] = height;

	// maxDeposit [0.0, 1.0]
	globalParamsData[2] = maxDeposit;

	// decayFactor [0.0, 1.0]
	globalParamsData[3] = decayFactor;

	// depositAmount [0.0, n.n]
	globalParamsData[4] = depositAmount;

	// speed [0.0, 1.0]
	globalParamsData[5] = speed;

	// sensorDist [0.0, n.n]
	globalParamsData[6] = sensorDist;

	// sensorAngle [0.0, n.n]
	globalParamsData[7] = sensorAngle;

	// turnAngle [0.0, n.n]
	globalParamsData[8] = turnAngle;

	// r [0.0, 1.0]
	globalParamsData[9] = rgb[0];

	// g [0.0, 1.0]
	globalParamsData[10] = rgb[1];

	// b [0.0, 1.0]
	globalParamsData[11] = rgb[2];

	globalParamsData[12] = trailSensitivity;

	device.queue.writeBuffer(buffers.uniformBuffer, 0, globalParamsData.buffer);
};
updateGlobalParams();

export const getUniformStructForBindingIndex = (bindingIndex: number) => `struct Params {
	WIDTH: f32,
	HEIGHT: f32,
	maxDeposit: f32,
	decayFactor: f32,
	depositAmount: f32,
	speed: f32,
	sensorDist: f32,
	sensorAngle: f32,
	turnAngle: f32,
	r: f32,
	g: f32,
	b: f32,
	trailSensitivity: f32
};

@group(0) @binding(${bindingIndex})
var<uniform> params: Params;
`;

export const params = `
	let WIDTH = params.WIDTH;
	let HEIGHT = params.HEIGHT;
	let maxDeposit = params.maxDeposit;
	let decayFactor = params.decayFactor;
	let depositAmount = params.depositAmount;
	let speed = params.speed;
	let sensorDist = params.sensorDist;
	let sensorAngle = params.sensorAngle;
	let turnAngle = params.turnAngle;
	let r = params.r;
	let b = params.b;
	let g = params.g;
	let trailSensitivity = params.trailSensitivity;
`;
