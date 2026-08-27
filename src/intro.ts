import { presets } from "@/controls/audio";
import { segmentedText, text } from "@/text";
import { hasUsedPointer, initPointer, onPointerUsedOnce } from "@/controls/pointer";
import { isProbablyTouch } from "@/utils";
import { getNumAgents } from "@/gpu";

let currentIndex = 0;
const outDuration = 1500;
const inDuration = outDuration * 2.4;

const _texts = [
	"hello",
	"Have you met my friends?",
	`There are currently ${getNumAgents().toLocaleString("no-NB")} of them behind me.`,
	"I never meant for them to look like this",
	"they were meant to look like worms",
];

export const intro = (texts = _texts, t1 = "they were meant to look like", t2 = "worms") => {
	const textContainer = document.getElementById("text") as HTMLElement;
	textContainer.style.opacity = "0";
	window.setTimeout(() => {
		const isFinal = currentIndex === texts.length - 1;
		textContainer.innerHTML = isFinal ? segmentedText(t1, t2) : text(texts[currentIndex]);
		textContainer.style.opacity = "1";

		if (isFinal) {
			return window.setTimeout(() => {
				hideT1();
				showT2();
				localStorage.setItem("introDone", "true");
			}, inDuration);
		}

		window.setTimeout(intro, inDuration + outDuration);
		currentIndex++;
	}, outDuration);
};

const hideT1 = () => {
	const theyre = document.getElementById("theyre") as HTMLElement;
	theyre.style.transition = `all ${outDuration}ms`;
	theyre.style.opacity = "0";
};

const showT2 = () => {
	const $worms = document.getElementById("worms") as HTMLElement;
	$worms.style.transition = `all ${outDuration + 1000}ms`;
	$worms.style.opacity = "1";
	window.setTimeout(() => {
		presets.worms(0.001);
		$worms.style.transition = `all ${outDuration * 4}ms`;
		$worms.style.opacity = "0";
		if (hasUsedPointer) return;
		showHint();
	}, outDuration + 1000);
	initPointer();
};

const showHint = () => {
	if (hasUsedPointer) return;
	const mobile = isProbablyTouch();
	window.setTimeout(() => {
		const hint = document.createElement("div");
		hint.id = "hint";
		hint.style.position = "fixed";
		hint.style.top = "0";
		hint.style.left = "0";
		hint.style.width = "100%";
		hint.style.height = "100%";
		hint.style.display = "flex";
		hint.style.justifyContent = "center";
		hint.style.alignItems = "center";
		hint.style.opacity = "0";
		document.body.appendChild(hint);
		hint.innerHTML = mobile ? text("try tapping") : text("try clicking");
		hint.style.transition = "opacity";
		hint.style.transitionDuration = `${outDuration * 4}ms`;
		hint.style.opacity = "1";
		onPointerUsedOnce(hideHint);
	}, outDuration * 20);
};

export const hideHint = () => {
	const hint = document.getElementById("hint") as HTMLElement;
	hint.style.transition = "opacity 350ms";
	hint.style.opacity = "0";
};
