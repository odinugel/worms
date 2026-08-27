let _size: { width: number; height: number };

export const getSize = (maxTextureDimension2D: number, maxStorageBufferBindingSize: number) => {
	if (!_size) _size = _get_dimensions(maxTextureDimension2D, maxStorageBufferBindingSize);
	return _size;
};

const _get_dimensions = (maxTextureDimension2D: number, maxStorageBufferBindingSize: number) => {
	const desiredWidth = window.innerWidth;
	const desiredHeight = window.innerHeight;
	const maxDimension = maxTextureDimension2D;
	const maxTrailPixels = Math.floor(maxStorageBufferBindingSize / 4);

	const scale = Math.min(
		1,
		maxDimension / desiredWidth,
		maxDimension / desiredHeight,
		Math.sqrt(maxTrailPixels / (desiredWidth * desiredHeight)),
	);

	const width = Math.max(16, alignDown(desiredWidth * scale, 16));
	const height = Math.max(16, alignDown(desiredHeight * scale, 16));
	return { width, height };
};

const alignDown = (value: number, alignment: number) => Math.floor(value / alignment) * alignment;
