import { longtext } from "@/text";

const textContainer = document.getElementById("text") as HTMLElement;

const oops = () => {
	const text =
		"Looks like your browser doesn't let me show you the worms. If we are in the present, which I don't think you are, (but I was), then you might just have to enable an experimental feature in your browser:";
	const link =
		"<a href='https://developer.chrome.com/docs/web-platform/webgpu/troubleshooting-tips'>https://developer.chrome.com/docs/web-platform/webgpu/troubleshooting-tips</a>";
	textContainer.innerHTML = longtext(text);
	textContainer.innerHTML += longtext(link);
};

if (!navigator.gpu) oops();
