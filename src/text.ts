export const segmentedText = (t1: string, t2: string) => {
	return `<div class='text-xl pointer-events-none max-w-[20ch] text-pretty text-center text-shadow-2xl select-none'>
					<span id='theyre' class='text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-blue-500'>${t1}</span>
					<span> </span>
					<span id='worms' class='text-white bg-clip-text bg-gradient-to-r from-pink-200 to-blue-500 opacity-0'>${t2}</span>
			</div>`;
};

export const text = (t: string) => {
	return `<span class='text-transparent text-pretty text-center text-xl bg-clip-text bg-gradient-to-r from-pink-200 to-blue-500 select-none max-w-[20ch] text-shadow-2xl'>${t}</span>`;
};

export const longtext = (t: string) => {
	return `<p class='text-transparent text-pretty max-w-[80ch] text-center text-xl bg-clip-text bg-gradient-to-r from-pink-200 to-blue-500 text-shadow-2xl'>${t}</p>`;
};

export const tap = () => {
	return `<span class='text-transparent text-pretty text-center text-lg bg-clip-text bg-gradient-to-r from-white to-blue-800 select-none max-w-[20ch] text-shadow-2xl'>tap</span>`;
};
