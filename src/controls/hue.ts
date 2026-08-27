import { refresh } from "@/controls/params";
import { hslToRgb } from "@/controls/colors";

const _init_hue = () => {
	hue = localStorage.getItem("introDone") ? Math.random() : 0.6;
	console.log(hue);
};

let hue: number;
let saturation = 0.85;
let lightness = 0.65;

const _refresh = () => refresh();

const increment = (value: number, amount = 0.01, max = 1.0) => {
	let newValue = value + amount;
	if (newValue > max) newValue -= max;
	return newValue;
};

const decrement = (value: number, amount = 0.01, max = 1.0) => {
	let newValue = value - amount;
	if (newValue <= 0.0) newValue += max;
	return newValue;
};

export const setHue = (h: number) => {
	hue = h;
};

export const incrementHue = () => {
	hue = increment(hue);
	_refresh();
};
export const decrementHue = () => {
	hue = decrement(hue);
	_refresh();
};

export const incrementSaturation = () => {
	saturation = increment(saturation);
	_refresh();
};

export const decrementSaturation = () => {
	saturation = decrement(saturation);
	_refresh();
};

export const incrementLightness = () => {
	lightness = increment(lightness);
	_refresh();
};

export const decrementLightness = () => {
	lightness = decrement(lightness);
	_refresh();
};

export const getRgb = () => {
	if (hue === 0) _init_hue();
	return hslToRgb(hue, saturation, lightness);
};
