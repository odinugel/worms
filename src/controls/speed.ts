import { refresh } from "@/controls/params";
import { normalize } from "@/utils";

let speed = 0.0528;

export const getSpeed = () => speed;
export const getNormalizedSpeed = () => normalize(speed, minSpeed, maxSpeed);
export const setSpeed = (s: number) => {
	if (speed === s) return;
	speed = s;
	refresh();
};

export const incrementSpeed = () => setSpeed(speed + step);
export const decrementSpeed = () => setSpeed(speed - step);

export const step = 0.001;
export const maxSpeed = 6;
export const minSpeed = 0.001;
