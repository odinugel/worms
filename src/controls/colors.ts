export const hslToRgb = (hue: number, saturation: number, lightness: number) => {
	// If saturation is 0, it's a shade of gray
	const gray = lightness * 255;
	if (saturation === 0) return [gray, gray, gray];

	const maxValue = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
	const minValue = lightness * 2 - maxValue;

	const red = convertHueToRgb(minValue, maxValue, hue + 1 / 3);
	const green = convertHueToRgb(minValue, maxValue, hue);
	const blue = convertHueToRgb(minValue, maxValue, hue - 1 / 3);

	return [red, green, blue];
};

const convertHueToRgb = (minValue: number, maxValue: number, hueValue: number) => {
	let hue = hueValue;
	const diff = maxValue - minValue;

	if (hue < 0) hue += 1;
	if (hue > 1) hue -= 1;

	if (hue < 1 / 6) return minValue + diff * hue * 6;
	if (hue < 1 / 3) return maxValue;
	if (hue < 1 / 2) return minValue + diff * (2 / 3 - hue) * 6;
	return minValue;
};
