import { clamp, lerp, normalize, randomFrom } from "@/utils";
import { getSpeed, setSpeed, minSpeed, maxSpeed, step } from "@/controls/speed";

const music = document.getElementById("bgmusic") as HTMLMediaElement;
const minPitch = 0.35;
const maxPitch = 1.15;
music.preservesPitch = false;
music.volume = 0.5;
music.playbackRate = minPitch;
export const startAudio = () => music.play();
export const stopAudio = () => music.pause();

export const updateAudio = () => {
	const speed = getSpeed();
	const normSpeed = normalize(speed, minSpeed, maxSpeed);
	const pitch = lerp(minPitch, maxPitch, normSpeed);
	music.playbackRate = clamp(pitch, minPitch, maxPitch);
};

const minDuration = 1;
const maxDuration = 10;

// Returns how long to wait (ms) before the next step,
// based on how far from the target we still are.
// We invert so that as distance increases => delay decreases => faster movement
// and as distance decreases => delay increases => slower movement.

const getDuration = (target: number, current: number, step: number) => {
	const distance = Math.abs(target - current);
	if (distance < step) return 0;

	const inverse = 1 - normalize(distance * step, minSpeed, maxSpeed);

	return lerp(10 / minDuration, 10 / maxDuration, inverse);
};

let upId: number;
let downId: number;

const clearIds = () => {
	if (upId) window.clearTimeout(upId);
	if (downId) window.clearTimeout(downId);
};

const pitchUp = (to: number, increment: number) => {
	clearIds();

	const stepUp = () => {
		const value = getSpeed();
		if (Math.abs(value - to) < step) return setSpeed(to);

		const nextVal = value + increment;
		if (nextVal >= to) return setSpeed(to);

		setSpeed(nextVal);

		const nextDelay = getDuration(to, nextVal, increment);
		if (nextDelay <= 0) return setSpeed(to);

		upId = window.setTimeout(stepUp, nextDelay);
	};

	stepUp();
};

const pitchDown = (to: number, decrement: number) => {
	clearIds();

	const stepDown = () => {
		const value = getSpeed();
		if (Math.abs(value - to) < step) return setSpeed(to);

		const nextVal = value - decrement;
		if (nextVal <= to) return setSpeed(to);

		setSpeed(nextVal);

		const nextDelay = getDuration(to, nextVal, decrement);
		if (nextDelay <= 0) return setSpeed(to);

		downId = window.setTimeout(stepDown, nextDelay);
	};

	stepDown();
};

const _pitchTo = (target: number, crement = 10 * step) => {
	if (crement === 0) return setSpeed(target);

	const clampedTarget = clamp(target, minSpeed, maxSpeed);
	if (Math.abs(getSpeed() - clampedTarget) <= step) {
		return setSpeed(clampedTarget);
	}

	getSpeed() < clampedTarget ? pitchUp(clampedTarget, crement) : pitchDown(clampedTarget, crement);
};

export const pitchTo = (target: number, crement = 10 * step) => {
	_paused = false;
	_pitchTo(target, crement);
};

export const unpause = () => {
	_paused = false;
};

let _paused = false;
let _paused_speed = 0.001;
const _stop_pause = (c: number) => {
	if (!_paused) {
		_paused_speed = getSpeed();
		_paused = true;
		_pitchTo(0.001, c);
		return;
	}

	_paused = false;
	_pitchTo(_paused_speed, c);
};

export const presets = {
	koi: (c: number) => pitchTo(3.338, c),
	eye: (c: number) => pitchTo(8.624, c),
	fins: (c: number) => pitchTo(11.747, c),
	full: (c: number) => pitchTo(7.89, c),
	core: (c: number) => pitchTo(7.897, c),
	stop: (c: number) => _stop_pause(c),
	long: (c: number) => pitchTo(3.362, c),
	gate: (c: number) => pitchTo(9.353, c),
	mesh: (c: number) => pitchTo(2.899, c),
	mark: (c: number) => pitchTo(6.817, c),
	death: (c: number) => pitchTo(1.422, c),
	rails: (c: number) => pitchTo(9.16, c),
	worms: (c: number) => pitchTo(1.254, c),
	alsooo_worms: (c: number) => pitchTo(2.133, c),
	dunno: (c: number) => pitchTo(1.083, c),
	petri: (c: number) => pitchTo(0.0528, c),
	flowy: (c: number) => pitchTo(1.148, c),
	birdy: (c: number) => pitchTo(6.892, c),
	orion: (c: number) => pitchTo(2.897, c),
	torus: (c: number) => pitchTo(6.238, c),
	noise: (c: number) => pitchTo(2.403, c),
	frozen: (c: number) => pitchTo(11.506, c),
	schism: (c: number) => pitchTo(8.82, c),
	square: (c: number) => pitchTo(7.683, c),
	smiled: (c: number) => pitchTo(3.402, c),
	squarish: (c: number) => pitchTo(1.1702, c),
	gimbal: (c: number) => pitchTo(7.491, c),
	nebula: (c: number) => pitchTo(7.0, c),
	pisces: (c: number) => pitchTo(7.12, c),
	stable: (c: number) => pitchTo(9.428, c),
	bridge: (c: number) => pitchTo(6.982, c),
	gooball: (c: number) => pitchTo(2.319, c),
	perfect: (c: number) => pitchTo(5.766, c),
	perfect_2: (c: number) => pitchTo(5.804, c),
	twinkle: (c: number) => pitchTo(4.295, c),
	pincers: (c: number) => pitchTo(10.62, c),
	neutrino: (c: number) => pitchTo(8.615, c),
	pendulum: (c: number) => pitchTo(7.748, c),
	eyeballs: (c: number) => pitchTo(2.764, c),
	vortexes: (c: number) => pitchTo(3.485, c),
	unstable: (c: number) => pitchTo(6.242, c),
	diamonds: (c: number) => pitchTo(9.699, c),
	heartbeat: (c: number) => pitchTo(2.591, c),
	butterfly: (c: number) => pitchTo(1.523, c),
	powerball: (c: number) => pitchTo(3.487, c),
	bloob: (c: number) => pitchTo(3.454, c),
	alsoworms: (c: number) => pitchTo(1.178, c),
	zwords: (c: number) => pitchTo(1.271, c),
} as const;

export const randomPreset = (c: number) => presets[randomFrom(Object.keys(presets)) as keyof typeof presets](c);

//@ts-ignore
globalThis.Worms = {};
//@ts-ignore
for (const action of Object.keys(presets)) globalThis.Worms[action] = presets[action];
