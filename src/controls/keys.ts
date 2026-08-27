import { canvas } from "@/gpu";
import { getSpeed, step } from "@/controls/speed";
import { presets, pitchTo } from "@/controls/audio";
import { decrementHue, incrementHue } from "@/controls/hue";

const {
	koi,
	eye,
	mark,
	gate,
	long,
	mesh,
	stop,
	birdy,
	petri,
	torus,
	flowy,
	orion,
	death,
	noise,
	dunno,
	alsooo_worms,
	nebula,
	frozen,
	bridge,
	stable,
	smiled,
	twinkle,
	perfect_2,
	gooball,
	squarish,
	neutrino,
	pendulum,
	eyeballs,
	unstable,
	bloob,
	heartbeat,
	alsoworms,
	butterfly,
	zwords,
} = presets;

const screenshot = () =>
	canvas.toBlob((blob) => blob && navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]));

export const initKeys = (c = 0) => {
	window.addEventListener("keydown", (e) => {
		if (e.key === "Enter") screenshot();
		if (e.key === "k") koi(c);

		if (e.key === "m") mesh(c);
		if (e.key === "M") mark(c);

		if (e.key === "g") torus(c);
		if (e.key === "G") gate(c);
		if (e.key === "c") pitchTo(1, c);
		if (e.key === "l") long(c);

		if (e.key === "r") pitchTo(1.5, c);
		if (e.key === "o") orion(c);
		if (e.key === "t") twinkle(c);
		if (e.key === "w") alsooo_worms(c);
		if (e.key === "a") gooball(c);
		if (e.key === "i") bridge(c);
		if (e.key === "y") stable(c);

		if (e.key === "n") noise(c);
		if (e.key === "N") neutrino(c);

		if (e.key === "s") squarish(c);
		if (e.key === "S") smiled(c);

		if (e.key === "f") flowy(c);
		if (e.key === "F") frozen(c);

		if (e.key === "p") perfect_2(c);
		if (e.key === "P") pendulum(c);

		if (e.key === "q") petri(c);
		if (e.key === "Q") nebula(c);

		if (e.key === "e") eyeballs(c);
		if (e.key === "E") eye(c);

		if (e.key === "j") alsoworms(c);

		if (e.key === "u") unstable(c);
		if (e.key === "v") pitchTo(2, c);

		if (e.key === "d") death(c);
		if (e.key === "D") dunno(c);

		if (e.key === "h") heartbeat(c);
		if (e.key === "b") bloob(c);
		if (e.key === "B") birdy(c);
		if (e.key === "x") butterfly(c);

		if (e.key === "z") zwords(c);

		if (e.key === "1") pitchTo(1, c);
		if (e.key === "2") pitchTo(2, c);
		if (e.key === "3") pitchTo(3, c);
		if (e.key === "4") pitchTo(4, c);
		if (e.key === "5") pitchTo(5, c);
		if (e.key === "6") pitchTo(6, c);
		if (e.key === "7") pitchTo(7, c);
		if (e.key === "8") pitchTo(8, c);
		if (e.key === "9") pitchTo(9, c);
		if (e.key === "0") pitchTo(10, c);
		if (e.key === "-") pitchTo(11, c);
		if (e.key === "=") pitchTo(12, c);
		if (e.key === " ") stop(c);

		if (e.key === "ArrowUp") incrementHue();
		if (e.key === "ArrowDown") decrementHue();
		if (e.key === "ArrowRight") pitchTo(getSpeed() + step, c);
		if (e.key === "ArrowLeft") pitchTo(getSpeed() - step, c);
		if (e.key === "F12") console.log(getSpeed());
	});
};
