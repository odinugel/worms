import { lerp } from "@/utils";
import { unpause } from "@/controls/audio";
import { maxSpeed, minSpeed, setSpeed, incrementSpeed, decrementSpeed } from "@/controls/speed";

export let hasUsedPointer = false;
export const onPointerUsedOnce = (cb: () => void) => {
	window.addEventListener(
		"pointerdown",
		() => {
			hasUsedPointer = true;
			cb();
		},
		{ once: true },
	);
};
export const initPointer = () => {
	let pointerDown = false;

	window.addEventListener("pointerdown", (e) => {
		pointerDown = true;
		unpause();
		changePitch(e);
	});

	window.addEventListener("pointerup", () => {
		pointerDown = false;
	});

	window.addEventListener("pointermove", (e) => {
		if (!pointerDown) return;
		hasUsedPointer = true;
		unpause();
		changePitch(e);
	});

	window.addEventListener("wheel", (e: WheelEvent) => {
		unpause();
		e.deltaY > 0 ? incrementSpeed() : decrementSpeed();
	});
};

const changePitch = (e: MouseEvent) => {
	const paddingX = 0.025 * window.innerWidth;
	const regionX = window.innerWidth - 2 * paddingX;
	let x = (e.clientX - paddingX) / regionX;
	x = Math.max(0, Math.min(1, x));
	const magX = lerp(minSpeed, maxSpeed, x);
	setSpeed(magX);
};
