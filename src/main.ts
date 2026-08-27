import { tap } from "@/text";
import { fade } from "@/shaders/fade";
import { intro } from "@/intro";
import { update } from "@/shaders/update";
import { render } from "@/shaders/render";
import { deposit } from "@/shaders/deposit";
import { buffers } from "@/buffers/buffers";
import { initKeys } from "@/controls/keys";
import { initPointer } from "@/controls/pointer";
import { presets, startAudio } from "@/controls/audio";
import { commit, createEncoder, device } from "@/gpu";
//@ts-ignore
import "./style.css";

let sampling = false;
const is_sampling = () => sampling;
const passes = [update(), deposit(buffers), fade(buffers), render()];

const tick = () => {
	const encoder = createEncoder();
	for (const pass of passes) pass(encoder);
	commit(encoder);
};

const process = () => {
	if (!sampling) tick();
	requestAnimationFrame(process);
};

const start = () => {
	text.style.opacity = "0";
	text.style.cursor = "";

	startAudio();
	runIntro();
	requestAnimationFrame(process);
	initKeys();
};

const runIntro = () => {
	const introDone = localStorage.getItem("introDone");
	if (!introDone) {
		intro();
	} else {
		setTimeout(() => {
			presets.worms(0.0006);
			initPointer();
		}, 2000);
	}
};

const sample = async () => {
	if (sampling) return;
	sampling = true;
	await device.queue.onSubmittedWorkDone();
	const ts = performance.now();
	tick();
	await device.queue.onSubmittedWorkDone();
	const time = performance.now() - ts;
	sampling = false;
	console.log(`${time.toFixed(2)}ms (${(1000 / time).toFixed(2)}fps)`);
};

window.addEventListener("keydown", (e) => {
	if (e.key === "~") {
		if (is_sampling()) return;
		sample();
	}
});

const text = document.getElementById("text") as HTMLDivElement;
text.innerHTML = tap();
text.style.cursor = "pointer";
text.style.transitionDuration = "350ms";
text.style.opacity = "1";
document.body.addEventListener("pointerdown", start, { once: true });
