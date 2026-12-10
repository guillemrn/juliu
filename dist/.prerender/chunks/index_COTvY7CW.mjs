import { D as getAssetsPrefix, E as unescapeHTML, S as shorthash, _ as renderTemplate, b as createRenderInstruction, d as Fragment, i as spreadAttributes, m as renderSlot, t as createConsoleLogger, u as renderComponent, v as maybeRenderHead, w as addAttribute, y as renderHead } from "./console_B3zmYAPF.mjs";
import { B as InvalidImageService, D as ExpectedImageOptions, E as ExpectedImage, F as ImageMissingAlt, I as IncompatibleDescriptorOptions, K as MissingImageDimension, L as InvalidComponentArgs, O as ExpectedNotESMImage, V as LocalImageUsedWrongly, X as NoImageMetadata, at as RemoteImageNotAllowed, d as joinPaths, dt as UnsupportedImageConversion, f as prependForwardSlash, ft as UnsupportedImageFormat, h as removeQueryString, k as FailedToFetchRemoteImageDimensions, p as removeBase, pt as AstroError, s as fileExtension, t as isRemoteAllowed, u as isRemotePath } from "./remote_BWLc8xoM.mjs";
import "mrmime";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/@astrojs/runtime/dist/internal/core/render-scope/scope.js
/**
* The channel is a write-once immutable *conduit* shared so every compiled copy
* of this module resolves the same AsyncLocalStorage instance (the prerender
* runtime is bundled, so the build orchestrator and the bundled runtime hold
* different module instances of this file); all mutable per-render state lives
* in stores reachable only through async execution context. Never installed in
* dev or production SSR runtimes. It holds no state, so it stays installed across builds.
*/
var SCOPE_KEY = Symbol.for("astro:render-scope");
/** The installed render scope, or `undefined` when none was installed. */
function getInstalledRenderScope() {
	return globalThis[SCOPE_KEY];
}
/** The current render's collectors store, or `undefined` when not collecting. */
function getRenderCollectors() {
	return getInstalledRenderScope()?.getStore();
}
// node_modules/@astrojs/runtime/dist/internal/core/render-scope/record.js
function isCollectingStaticImages() {
	return getRenderCollectors()?.staticImages !== void 0;
}
/** Keeps repeats; `collectPrerenderMetadata()` dedupes them. */
function recordStaticImage(image) {
	getRenderCollectors()?.staticImages?.push(image);
}
/** Records an untransformed image reference against the active render. */
function recordReferencedImage(fsPath) {
	getRenderCollectors()?.referencedImages?.add(fsPath);
}
// src/data/site.ts
var site = {
	name: "Juliú",
	tagline: "Books to do together.",
	description: "Coloring & activity books for ages 2–5. Color a page, talk about it, and make a memory together.",
	email: "hello@juliubooks.com",
	instagram: "https://www.instagram.com/",
	pinterest: "https://www.pinterest.com/",
	spanishUrl: "#",
	formAction: "",
	review: {
		stars: 4,
		short: "The ideal gift for my daughter this Christmas!",
		full: "It’s so cute! It features lovely, fun images and great activities; it’s the ideal gift for my daughter this Christmas!",
		source: "Verified buyer on Amazon · Adventures with Dad"
	}
};
// node_modules/astro/dist/assets/utils/image-asset.js
var RAW_SRC = Symbol.for("astro:image-asset:raw-src");
function createImageAsset(metadata, fsPath, track) {
	const asset = { ...metadata };
	Object.defineProperty(asset, "fsPath", {
		value: fsPath,
		enumerable: false
	});
	if (track) {
		let src = metadata.src;
		Object.defineProperty(asset, RAW_SRC, { get: () => src });
		Object.defineProperty(asset, "src", {
			enumerable: true,
			configurable: true,
			get() {
				recordReferencedImage(fsPath);
				return src;
			},
			set(value) {
				src = value;
			}
		});
	} else Object.defineProperty(asset, RAW_SRC, { get: () => asset.src });
	return asset;
}
function getUntrackedImage(image) {
	if (typeof image !== "object" || image === null || !(RAW_SRC in image)) return image;
	const asset = image;
	const copy = {};
	for (const key of Object.keys(asset)) copy[key] = key === "src" ? asset[RAW_SRC] : asset[key];
	Object.defineProperty(copy, "fsPath", {
		value: asset.fsPath,
		enumerable: false
	});
	return copy;
}
// src/assets/og.jpg
var og_default = createImageAsset({
	"src": "/_astro/og.UqjModss.jpg",
	"width": 1664,
	"height": 936,
	"format": "jpg"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/og.jpg", true);
// \0virtual:astro:logger
var level = "info";
// node_modules/astro/dist/assets/consts.js
/**
* Valid formats that our base services support.
* Certain formats can be imported (namely SVGs) but will not be processed.
*/
var VALID_SUPPORTED_FORMATS = [
	"jpeg",
	"jpg",
	"png",
	"tiff",
	"webp",
	"gif",
	"svg",
	"avif"
];
var DEFAULT_OUTPUT_FORMAT = "webp";
var DEFAULT_HASH_PROPS = [
	"src",
	"width",
	"height",
	"format",
	"quality",
	"fit",
	"position",
	"background"
];
// node_modules/astro/dist/assets/layout.js
var DEFAULT_RESOLUTIONS = [
	640,
	750,
	828,
	960,
	1080,
	1280,
	1668,
	1920,
	2048,
	2560,
	3200,
	3840,
	4480,
	5120,
	6016
];
var LIMITED_RESOLUTIONS = [
	640,
	750,
	828,
	1080,
	1280,
	1668,
	2048,
	2560
];
/**
* Gets the breakpoints for an image, based on the layout and width
*
* The rules are as follows:
*
* - For full-width layout we return all breakpoints smaller than the original image width
* - For fixed layout we return 1x and 2x the requested width, unless the original image is smaller than that.
* - For responsive layout we return all breakpoints smaller than 2x the requested width, unless the original image is smaller than that.
*/
var getWidths = ({ width, layout, breakpoints = DEFAULT_RESOLUTIONS, originalWidth }) => {
	const smallerThanOriginal = (w) => !originalWidth || w <= originalWidth;
	if (layout === "full-width") return breakpoints.filter(smallerThanOriginal);
	if (!width) return [];
	const doubleWidth = width * 2;
	const maxSize = originalWidth ? Math.min(doubleWidth, originalWidth) : doubleWidth;
	if (layout === "fixed") return originalWidth && width > originalWidth ? [originalWidth] : [width, maxSize];
	if (layout === "constrained") return [
		width,
		doubleWidth,
		...breakpoints
	].filter((w) => w <= maxSize).sort((a, b) => a - b);
	return [];
};
/**
* Gets the `sizes` attribute for an image, based on the layout and width
*/
var getSizesAttribute = ({ width, layout }) => {
	if (!width || !layout) return;
	switch (layout) {
		case "constrained": return `(min-width: ${width}px) ${width}px, 100vw`;
		case "fixed": return `${width}px`;
		case "full-width": return `100vw`;
		default: return;
	}
};
// node_modules/astro/dist/assets/utils/imageKind.js
/**
* Determines if the given source is an ECMAScript Module (ESM) imported image.
*
* @param {ImageMetadata | string} src - The source to check. It can be an `ImageMetadata` object or a string.
* @return {boolean} Returns `true` if the source is an `ImageMetadata` object; otherwise, `false`.
*/
function isESMImportedImage(src) {
	return typeof src === "object" || typeof src === "function" && "src" in src;
}
/**
* Determines if the provided source is a remote image URL in the form of a string.
*
* @param {ImageMetadata | string} src - The source to check, which can either be an `ImageMetadata` object or a string.
* @return {boolean} Returns `true` if the source is a string; otherwise, `false`.
*/
function isRemoteImage(src) {
	return typeof src === "string";
}
/**
* Resolves the source of an image transformation by handling asynchronous or synchronous inputs.
*
* @param {UnresolvedImageTransform['src']} src - The source of the image transformation.
* @return {Promise<string | ImageMetadata>} A promise that resolves to the image source. It returns either the default export of the resolved source or the resolved source itself if the default export doesn't exist.
*/
async function resolveSrc(src) {
	if (typeof src === "object" && "then" in src) {
		const resource = await src;
		return resource.default ?? resource;
	}
	return src;
}
// node_modules/astro/dist/assets/utils/inferSourceFormat.js
var DATA_PREFIX = "data:";
/**
* Infer the image format from a source path or URL.
*
* For `data:` URIs the MIME is read up to the first `;` or `,` (whichever comes first),
* so both `data:image/svg+xml;base64,...` and `data:image/svg+xml,<svg>...` work.
* `image/svg+xml` normalizes to `svg`; otherwise the subtype after the slash is returned.
*
* Returns undefined when the format cannot be determined.
*/
function inferSourceFormat(src) {
	if (src.startsWith(DATA_PREFIX)) {
		const sepIndex = src.indexOf(";");
		const commaIndex = src.indexOf(",");
		const mimeEnd = sepIndex === -1 ? commaIndex : commaIndex === -1 ? sepIndex : Math.min(sepIndex, commaIndex);
		if (mimeEnd === -1) return void 0;
		const mime = src.slice(5, mimeEnd);
		if (mime === "image/svg+xml") return "svg";
		return mime.split("/")[1] || void 0;
	}
	try {
		const cleanSrc = removeQueryString(src).split("#")[0];
		const lastSlash = cleanSrc.lastIndexOf("/");
		const basename = lastSlash === -1 ? cleanSrc : cleanSrc.slice(lastSlash + 1);
		const lastDot = basename.lastIndexOf(".");
		if (lastDot === -1) return void 0;
		return basename.slice(lastDot + 1).toLowerCase();
	} catch {
		return;
	}
}
function resolveDefaultOutputFormat(sourceFormat) {
	return sourceFormat === "svg" ? "svg" : DEFAULT_OUTPUT_FORMAT;
}
// node_modules/astro/dist/assets/utils/vendor/image-size/types/utils.js
var decoder = new TextDecoder();
var toUTF8String = (input, start = 0, end = input.length) => decoder.decode(input.slice(start, end));
var toHexString = (input, start = 0, end = input.length) => input.slice(start, end).reduce((memo, i) => memo + `0${i.toString(16)}`.slice(-2), "");
var getView = (input, offset) => new DataView(input.buffer, input.byteOffset + offset);
var readInt16LE = (input, offset = 0) => getView(input, offset).getInt16(0, true);
var readUInt16BE = (input, offset = 0) => getView(input, offset).getUint16(0, false);
var readUInt16LE = (input, offset = 0) => getView(input, offset).getUint16(0, true);
var readUInt24LE = (input, offset = 0) => {
	const view = getView(input, offset);
	return view.getUint16(0, true) + (view.getUint8(2) << 16);
};
var readInt32LE = (input, offset = 0) => getView(input, offset).getInt32(0, true);
var readUInt32BE = (input, offset = 0) => getView(input, offset).getUint32(0, false);
var readUInt32LE = (input, offset = 0) => getView(input, offset).getUint32(0, true);
var readUInt64 = (input, offset, isBigEndian) => getView(input, offset).getBigUint64(0, !isBigEndian);
var methods = {
	readUInt16BE,
	readUInt16LE,
	readUInt32BE,
	readUInt32LE
};
function readUInt(input, bits, offset = 0, isBigEndian = false) {
	return methods[`readUInt${bits}${isBigEndian ? "BE" : "LE"}`](input, offset);
}
var MIN_BOX_HEADER = 8;
function readBox(input, offset) {
	if (input.length - offset < MIN_BOX_HEADER) return;
	const boxSize = readUInt32BE(input, offset);
	if (boxSize === 0) return {
		name: toUTF8String(input, offset + 4, offset + 8),
		offset,
		size: input.length - offset
	};
	if (boxSize === 1) return;
	if (boxSize < MIN_BOX_HEADER) return;
	if (input.length - offset < boxSize) return;
	return {
		name: toUTF8String(input, offset + 4, offset + 8),
		offset,
		size: boxSize
	};
}
function findBox(input, boxName, startOffset) {
	let offset = startOffset;
	while (offset < input.length) {
		const box = readBox(input, offset);
		if (!box) break;
		if (box.name === boxName) return box;
		if (box.size < MIN_BOX_HEADER) break;
		const nextOffset = offset + box.size;
		if (nextOffset <= offset) break;
		offset = nextOffset;
	}
}
// node_modules/astro/dist/assets/utils/vendor/image-size/types/bmp.js
var BMP = {
	validate: (input) => toUTF8String(input, 0, 2) === "BM",
	calculate: (input) => ({
		height: Math.abs(readInt32LE(input, 22)),
		width: readUInt32LE(input, 18)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/ico.js
var TYPE_ICON = 1;
/**
* ICON Header
*
* | Offset | Size | Purpose |
* | 0	    | 2    | Reserved. Must always be 0.  |
* | 2      | 2    | Image type: 1 for icon (.ICO) image, 2 for cursor (.CUR) image. Other values are invalid. |
* | 4      | 2    | Number of images in the file. |
*
*/
var SIZE_HEADER$1 = 6;
/**
* Image Entry
*
* | Offset | Size | Purpose |
* | 0	    | 1    | Image width in pixels. Can be any number between 0 and 255. Value 0 means width is 256 pixels. |
* | 1      | 1    | Image height in pixels. Can be any number between 0 and 255. Value 0 means height is 256 pixels. |
* | 2      | 1    | Number of colors in the color palette. Should be 0 if the image does not use a color palette. |
* | 3      | 1    | Reserved. Should be 0. |
* | 4      | 2    | ICO format: Color planes. Should be 0 or 1. |
* |        |      | CUR format: The horizontal coordinates of the hotspot in number of pixels from the left. |
* | 6      | 2    | ICO format: Bits per pixel. |
* |        |      | CUR format: The vertical coordinates of the hotspot in number of pixels from the top. |
* | 8      | 4    | The size of the image's data in bytes |
* | 12     | 4    | The offset of BMP or PNG data from the beginning of the ICO/CUR file |
*
*/
var SIZE_IMAGE_ENTRY = 16;
function getSizeFromOffset(input, offset) {
	const value = input[offset];
	return value === 0 ? 256 : value;
}
function getImageSize$1(input, imageIndex) {
	const offset = SIZE_HEADER$1 + imageIndex * SIZE_IMAGE_ENTRY;
	return {
		height: getSizeFromOffset(input, offset + 1),
		width: getSizeFromOffset(input, offset)
	};
}
var ICO = {
	validate(input) {
		const reserved = readUInt16LE(input, 0);
		const imageCount = readUInt16LE(input, 4);
		if (reserved !== 0 || imageCount === 0) return false;
		return readUInt16LE(input, 2) === TYPE_ICON;
	},
	calculate(input) {
		const nbImages = readUInt16LE(input, 4);
		const imageSize = getImageSize$1(input, 0);
		if (nbImages === 1) return imageSize;
		const images = [];
		for (let imageIndex = 0; imageIndex < nbImages; imageIndex += 1) images.push(getImageSize$1(input, imageIndex));
		return {
			width: imageSize.width,
			height: imageSize.height,
			images
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/cur.js
var TYPE_CURSOR = 2;
var CUR = {
	validate(input) {
		const reserved = readUInt16LE(input, 0);
		const imageCount = readUInt16LE(input, 4);
		if (reserved !== 0 || imageCount === 0) return false;
		return readUInt16LE(input, 2) === TYPE_CURSOR;
	},
	calculate: (input) => ICO.calculate(input)
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/dds.js
var DDS = {
	validate: (input) => readUInt32LE(input, 0) === 542327876,
	calculate: (input) => ({
		height: readUInt32LE(input, 12),
		width: readUInt32LE(input, 16)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/gif.js
var gifRegexp = /^GIF8[79]a/;
var GIF = {
	validate: (input) => gifRegexp.test(toUTF8String(input, 0, 6)),
	calculate: (input) => ({
		height: readUInt16LE(input, 8),
		width: readUInt16LE(input, 6)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/heif.js
var brandMap = {
	avif: "avif",
	avis: "avif",
	mif1: "heif",
	msf1: "heif",
	heic: "heic",
	heix: "heic",
	hevc: "heic",
	hevx: "heic"
};
function detectType(input, start, end) {
	let hasAvif = false;
	let hasHeic = false;
	let hasHeif = false;
	for (let i = start; i <= end; i += 4) {
		const brand = toUTF8String(input, i, i + 4);
		if (brand === "avif" || brand === "avis") hasAvif = true;
		else if (brand === "heic" || brand === "heix" || brand === "hevc" || brand === "hevx") hasHeic = true;
		else if (brand === "mif1" || brand === "msf1") hasHeif = true;
	}
	if (hasAvif) return "avif";
	if (hasHeic) return "heic";
	if (hasHeif) return "heif";
}
var HEIF = {
	validate(input) {
		if (toUTF8String(input, 4, 8) !== "ftyp") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) in brandMap;
	},
	calculate(input) {
		const metaBox = findBox(input, "meta", 0);
		const iprpBox = metaBox && findBox(input, "iprp", metaBox.offset + 12);
		const ipcoBox = iprpBox && findBox(input, "ipco", iprpBox.offset + 8);
		if (!ipcoBox) throw new TypeError("Invalid HEIF, no ipco box found");
		const type = detectType(input, 8, metaBox.offset);
		const images = [];
		let currentOffset = ipcoBox.offset + 8;
		const ipcoEnd = ipcoBox.offset + ipcoBox.size;
		while (currentOffset < ipcoEnd) {
			const ispeBox = findBox(input, "ispe", currentOffset);
			if (!ispeBox) break;
			if (ispeBox.size < 8) break;
			if (ispeBox.offset + ispeBox.size > ipcoEnd) break;
			const rawWidth = readUInt32BE(input, ispeBox.offset + 12);
			const rawHeight = readUInt32BE(input, ispeBox.offset + 16);
			const clapBox = findBox(input, "clap", currentOffset);
			let width = rawWidth;
			let height = rawHeight;
			if (clapBox && clapBox.offset < ipcoEnd && clapBox.size >= 8) width = rawWidth - readUInt32BE(input, clapBox.offset + 12);
			images.push({
				height,
				width
			});
			const nextOffset = ispeBox.offset + ispeBox.size;
			if (nextOffset <= currentOffset) break;
			currentOffset = nextOffset;
		}
		if (images.length === 0) throw new TypeError("Invalid HEIF, no sizes found");
		return {
			width: images[0].width,
			height: images[0].height,
			type,
			...images.length > 1 ? { images } : {}
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/icns.js
/**
* ICNS Header
*
* | Offset | Size | Purpose                                                |
* | 0	    | 4    | Magic literal, must be "icns" (0x69, 0x63, 0x6e, 0x73) |
* | 4      | 4    | Length of file, in bytes, msb first.                   |
*
*/
var SIZE_HEADER = 8;
var FILE_LENGTH_OFFSET = 4;
var MIN_ENTRY_LENGTH = 8;
/**
* Image Entry
*
* | Offset | Size | Purpose                                                          |
* | 0	    | 4    | Icon type, see OSType below.                                     |
* | 4      | 4    | Length of data, in bytes (including type and length), msb first. |
* | 8      | n    | Icon data                                                        |
*/
var ENTRY_LENGTH_OFFSET = 4;
var ICON_TYPE_SIZE = {
	ICON: 32,
	"ICN#": 32,
	"icm#": 16,
	icm4: 16,
	icm8: 16,
	"ics#": 16,
	ics4: 16,
	ics8: 16,
	is32: 16,
	s8mk: 16,
	icp4: 16,
	icl4: 32,
	icl8: 32,
	il32: 32,
	l8mk: 32,
	icp5: 32,
	ic11: 32,
	ich4: 48,
	ich8: 48,
	ih32: 48,
	h8mk: 48,
	icp6: 64,
	ic12: 32,
	it32: 128,
	t8mk: 128,
	ic07: 128,
	ic08: 256,
	ic13: 256,
	ic09: 512,
	ic14: 512,
	ic10: 1024
};
function readImageHeader(input, imageOffset) {
	const imageLengthOffset = imageOffset + ENTRY_LENGTH_OFFSET;
	return [toUTF8String(input, imageOffset, imageLengthOffset), readUInt32BE(input, imageLengthOffset)];
}
function getImageSize(type) {
	const size = ICON_TYPE_SIZE[type];
	return {
		width: size,
		height: size,
		type
	};
}
var ICNS = {
	validate: (input) => toUTF8String(input, 0, 4) === "icns",
	calculate(input) {
		const inputLength = input.length;
		const fileLength = readUInt32BE(input, FILE_LENGTH_OFFSET);
		let imageOffset = SIZE_HEADER;
		const images = [];
		while (imageOffset < fileLength && imageOffset < inputLength) {
			if (inputLength - imageOffset < MIN_ENTRY_LENGTH) break;
			const imageHeader = readImageHeader(input, imageOffset);
			const entryLength = imageHeader[1];
			if (entryLength < MIN_ENTRY_LENGTH) break;
			const imageSize = getImageSize(imageHeader[0]);
			if (imageSize.width && imageSize.height) images.push(imageSize);
			const nextOffset = imageOffset + entryLength;
			if (nextOffset <= imageOffset) break;
			imageOffset = nextOffset;
		}
		if (images.length === 0) throw new TypeError("Invalid ICNS, no sizes found");
		return {
			width: images[0].width,
			height: images[0].height,
			...images.length > 1 ? { images } : {}
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/j2c.js
var J2C = {
	validate: (input) => readUInt32BE(input, 0) === 0xff4fff51,
	calculate: (input) => ({
		height: readUInt32BE(input, 12),
		width: readUInt32BE(input, 8)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jp2.js
var JP2 = {
	validate(input) {
		if (toUTF8String(input, 4, 8) !== "jP  ") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) === "jp2 ";
	},
	calculate(input) {
		const jp2hBox = findBox(input, "jp2h", 0);
		const ihdrBox = jp2hBox && jp2hBox.size >= 8 && findBox(input, "ihdr", jp2hBox.offset + 8);
		if (ihdrBox && ihdrBox.size >= 8) return {
			height: readUInt32BE(input, ihdrBox.offset + 8),
			width: readUInt32BE(input, ihdrBox.offset + 12)
		};
		throw new TypeError("Unsupported JPEG 2000 format");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jpg.js
var EXIF_MARKER = "45786966";
var APP1_DATA_SIZE_BYTES = 2;
var EXIF_HEADER_BYTES = 6;
var BIG_ENDIAN_BYTE_ALIGN = "4d4d";
var LITTLE_ENDIAN_BYTE_ALIGN = "4949";
var IDF_ENTRY_BYTES = 12;
function isEXIF(input) {
	return toHexString(input, 2, 6) === EXIF_MARKER;
}
function extractSize(input, index) {
	return {
		height: readUInt16BE(input, index),
		width: readUInt16BE(input, index + 2)
	};
}
function extractOrientation(exifBlock, isBigEndian) {
	const idfDirectoryEntries = readUInt(exifBlock, 16, 14, isBigEndian);
	for (let directoryEntryNumber = 0; directoryEntryNumber < idfDirectoryEntries; directoryEntryNumber++) {
		const start = 16 + directoryEntryNumber * IDF_ENTRY_BYTES;
		const end = start + IDF_ENTRY_BYTES;
		if (start > exifBlock.length) return;
		const block = exifBlock.slice(start, end);
		if (readUInt(block, 16, 0, isBigEndian) === 274) {
			if (readUInt(block, 16, 2, isBigEndian) !== 3) return;
			if (readUInt(block, 32, 4, isBigEndian) !== 1) return;
			return readUInt(block, 16, 8, isBigEndian);
		}
	}
}
function validateExifBlock(input, index) {
	const exifBlock = input.slice(APP1_DATA_SIZE_BYTES, index);
	const byteAlign = toHexString(exifBlock, EXIF_HEADER_BYTES, 8);
	const isBigEndian = byteAlign === BIG_ENDIAN_BYTE_ALIGN;
	if (isBigEndian || byteAlign === LITTLE_ENDIAN_BYTE_ALIGN) return extractOrientation(exifBlock, isBigEndian);
}
function validateInput(input, index) {
	if (index > input.length) throw new TypeError("Corrupt JPG, exceeded buffer limits");
}
var JPG = {
	validate: (input) => toHexString(input, 0, 2) === "ffd8",
	calculate(_input) {
		let input = _input.slice(4);
		let orientation;
		let next;
		while (input.length) {
			const i = readUInt16BE(input, 0);
			validateInput(input, i);
			if (input[i] !== 255) {
				input = input.slice(1);
				continue;
			}
			if (isEXIF(input)) orientation = validateExifBlock(input, i);
			next = input[i + 1];
			if (next === 192 || next === 193 || next === 194) {
				const size = extractSize(input, i + 5);
				if (!orientation) return size;
				return {
					height: size.height,
					orientation,
					width: size.width
				};
			}
			input = input.slice(i + 2);
		}
		throw new TypeError("Invalid JPG, no size found");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/utils/bit-reader.js
/** This class helps read Uint8Array bit-by-bit */
var BitReader = class {
	byteOffset = 2;
	bitOffset = 0;
	input;
	endianness;
	constructor(input, endianness) {
		this.input = input;
		this.endianness = endianness;
	}
	/** Reads a specified number of bits, and move the offset */
	getBits(length = 1) {
		let result = 0;
		let bitsRead = 0;
		while (bitsRead < length) {
			if (this.byteOffset >= this.input.length) throw new Error("Reached end of input");
			const currentByte = this.input[this.byteOffset];
			const bitsLeft = 8 - this.bitOffset;
			const bitsToRead = Math.min(length - bitsRead, bitsLeft);
			if (this.endianness === "little-endian") {
				const mask = (1 << bitsToRead) - 1;
				const bits = currentByte >> this.bitOffset & mask;
				result |= bits << bitsRead;
			} else {
				const bits = (currentByte & (1 << bitsToRead) - 1 << 8 - this.bitOffset - bitsToRead) >> 8 - this.bitOffset - bitsToRead;
				result = result << bitsToRead | bits;
			}
			bitsRead += bitsToRead;
			this.bitOffset += bitsToRead;
			if (this.bitOffset === 8) {
				this.byteOffset++;
				this.bitOffset = 0;
			}
		}
		return result;
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jxl-stream.js
function calculateImageDimension(reader, isSmallImage) {
	if (isSmallImage) return 8 * (1 + reader.getBits(5));
	const extraBits = [
		9,
		13,
		18,
		30
	][reader.getBits(2)];
	return 1 + reader.getBits(extraBits);
}
function calculateImageWidth(reader, isSmallImage, widthMode, height) {
	if (isSmallImage && widthMode === 0) return 8 * (1 + reader.getBits(5));
	if (widthMode === 0) return calculateImageDimension(reader, false);
	return Math.floor(height * [
		1,
		1.2,
		4 / 3,
		1.5,
		16 / 9,
		5 / 4,
		2
	][widthMode - 1]);
}
var JXLStream = {
	validate: (input) => {
		return toHexString(input, 0, 2) === "ff0a";
	},
	calculate(input) {
		const reader = new BitReader(input, "little-endian");
		const isSmallImage = reader.getBits(1) === 1;
		const height = calculateImageDimension(reader, isSmallImage);
		return {
			width: calculateImageWidth(reader, isSmallImage, reader.getBits(3), height),
			height
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jxl.js
/** Extracts the codestream from a containerized JPEG XL image */
function extractCodestream(input) {
	const jxlcBox = findBox(input, "jxlc", 0);
	if (jxlcBox && jxlcBox.size >= 8) return input.slice(jxlcBox.offset + 8, jxlcBox.offset + jxlcBox.size);
	const partialStreams = extractPartialStreams(input);
	if (partialStreams.length > 0) return concatenateCodestreams(partialStreams);
}
/** Extracts partial codestreams from jxlp boxes */
function extractPartialStreams(input) {
	const partialStreams = [];
	let offset = 0;
	while (offset < input.length) {
		const jxlpBox = findBox(input, "jxlp", offset);
		if (!jxlpBox) break;
		if (jxlpBox.size < 12) break;
		partialStreams.push(input.slice(jxlpBox.offset + 12, jxlpBox.offset + jxlpBox.size));
		const nextOffset = jxlpBox.offset + jxlpBox.size;
		if (nextOffset <= offset) break;
		offset = nextOffset;
	}
	return partialStreams;
}
/** Concatenates partial codestreams into a single codestream */
function concatenateCodestreams(partialCodestreams) {
	const totalLength = partialCodestreams.reduce((acc, curr) => acc + curr.length, 0);
	const codestream = new Uint8Array(totalLength);
	let position = 0;
	for (const partial of partialCodestreams) {
		codestream.set(partial, position);
		position += partial.length;
	}
	return codestream;
}
var JXL = {
	validate: (input) => {
		if (toUTF8String(input, 4, 8) !== "JXL ") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) === "jxl ";
	},
	calculate(input) {
		const codestream = extractCodestream(input);
		if (codestream) return JXLStream.calculate(codestream);
		throw new Error("No codestream found in JXL container");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/ktx.js
var KTX = {
	validate: (input) => {
		const signature = toUTF8String(input, 1, 7);
		return ["KTX 11", "KTX 20"].includes(signature);
	},
	calculate: (input) => {
		const type = input[5] === 49 ? "ktx" : "ktx2";
		const offset = type === "ktx" ? 36 : 20;
		return {
			height: readUInt32LE(input, offset + 4),
			width: readUInt32LE(input, offset),
			type
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/png.js
var pngSignature = "PNG\r\n\n";
var pngImageHeaderChunkName = "IHDR";
var pngFriedChunkName = "CgBI";
var PNG = {
	validate(input) {
		if (pngSignature === toUTF8String(input, 1, 8)) {
			let chunkName = toUTF8String(input, 12, 16);
			if (chunkName === pngFriedChunkName) chunkName = toUTF8String(input, 28, 32);
			if (chunkName !== pngImageHeaderChunkName) throw new TypeError("Invalid PNG");
			return true;
		}
		return false;
	},
	calculate(input) {
		if (toUTF8String(input, 12, 16) === pngFriedChunkName) return {
			height: readUInt32BE(input, 36),
			width: readUInt32BE(input, 32)
		};
		return {
			height: readUInt32BE(input, 20),
			width: readUInt32BE(input, 16)
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/pnm.js
var PNMTypes = {
	P1: "pbm/ascii",
	P2: "pgm/ascii",
	P3: "ppm/ascii",
	P4: "pbm",
	P5: "pgm",
	P6: "ppm",
	P7: "pam",
	PF: "pfm"
};
var handlers = {
	default: (lines) => {
		let dimensions = [];
		while (lines.length > 0) {
			const line = lines.shift();
			if (line[0] === "#") continue;
			dimensions = line.split(" ");
			break;
		}
		if (dimensions.length === 2) return {
			height: Number.parseInt(dimensions[1], 10),
			width: Number.parseInt(dimensions[0], 10)
		};
		throw new TypeError("Invalid PNM");
	},
	pam: (lines) => {
		const size = {};
		while (lines.length > 0) {
			const line = lines.shift();
			if (line.length > 16 || line.charCodeAt(0) > 128) continue;
			const [key, value] = line.split(" ");
			if (key && value) size[key.toLowerCase()] = Number.parseInt(value, 10);
			if (size.height && size.width) break;
		}
		if (size.height && size.width) return {
			height: size.height,
			width: size.width
		};
		throw new TypeError("Invalid PAM");
	}
};
var PNM = {
	validate: (input) => toUTF8String(input, 0, 2) in PNMTypes,
	calculate(input) {
		const type = PNMTypes[toUTF8String(input, 0, 2)];
		const lines = toUTF8String(input, 3).split(/[\r\n]+/);
		return (handlers[type] || handlers.default)(lines);
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/psd.js
var PSD = {
	validate: (input) => toUTF8String(input, 0, 4) === "8BPS",
	calculate: (input) => ({
		height: readUInt32BE(input, 14),
		width: readUInt32BE(input, 18)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/svg.js
var svgReg = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/;
var extractorRegExps = {
	height: /\sheight=(['"])([^%]+?)\1/,
	root: svgReg,
	viewbox: /\sviewBox=(['"])(.+?)\1/i,
	width: /\swidth=(['"])([^%]+?)\1/
};
var INCH_CM = 2.54;
var units = {
	in: 96,
	cm: 96 / INCH_CM,
	em: 16,
	ex: 8,
	m: 96 / INCH_CM * 100,
	mm: 96 / INCH_CM / 10,
	pc: 96 / 72 / 12,
	pt: 96 / 72,
	px: 1
};
var unitsReg = new RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(units).join("|")})?$`);
function parseLength(len) {
	const m = unitsReg.exec(len);
	if (!m) return;
	return Math.round(Number(m[1]) * (units[m[2]] || 1));
}
function parseViewbox(viewbox) {
	const bounds = viewbox.split(" ");
	return {
		height: parseLength(bounds[3]),
		width: parseLength(bounds[2])
	};
}
function parseAttributes(root) {
	const width = extractorRegExps.width.exec(root);
	const height = extractorRegExps.height.exec(root);
	const viewbox = extractorRegExps.viewbox.exec(root);
	return {
		height: height && parseLength(height[2]),
		viewbox: viewbox && parseViewbox(viewbox[2]),
		width: width && parseLength(width[2])
	};
}
function calculateByDimensions(attrs) {
	return {
		height: attrs.height,
		width: attrs.width
	};
}
function calculateByViewbox(attrs, viewbox) {
	const ratio = viewbox.width / viewbox.height;
	if (attrs.width) return {
		height: Math.floor(attrs.width / ratio),
		width: attrs.width
	};
	if (attrs.height) return {
		height: attrs.height,
		width: Math.floor(attrs.height * ratio)
	};
	return {
		height: viewbox.height,
		width: viewbox.width
	};
}
var SVG = {
	validate: (input) => svgReg.test(toUTF8String(input, 0, 1e3)),
	calculate(input) {
		const root = extractorRegExps.root.exec(toUTF8String(input));
		if (root) {
			const attrs = parseAttributes(root[0]);
			if (attrs.width != null && attrs.height != null) return calculateByDimensions(attrs);
			if (attrs.viewbox) return calculateByViewbox(attrs, attrs.viewbox);
		}
		throw new TypeError("Invalid SVG");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/tga.js
var TGA = {
	validate(input) {
		return readUInt16LE(input, 0) === 0 && readUInt16LE(input, 4) === 0;
	},
	calculate(input) {
		return {
			height: readUInt16LE(input, 14),
			width: readUInt16LE(input, 12)
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/tiff.js
var CONSTANTS = {
	TAG: {
		WIDTH: 256,
		HEIGHT: 257,
		COMPRESSION: 259
	},
	TYPE: {
		SHORT: 3,
		LONG: 4,
		LONG8: 16
	},
	ENTRY_SIZE: {
		STANDARD: 12,
		BIG: 20
	},
	COUNT_SIZE: {
		STANDARD: 2,
		BIG: 8
	}
};
function readIFD(input, { isBigEndian, isBigTiff }) {
	const ifdOffset = isBigTiff ? Number(readUInt64(input, 8, isBigEndian)) : readUInt(input, 32, 4, isBigEndian);
	const entryCountSize = isBigTiff ? CONSTANTS.COUNT_SIZE.BIG : CONSTANTS.COUNT_SIZE.STANDARD;
	return input.slice(ifdOffset + entryCountSize);
}
function readTagValue(input, type, offset, isBigEndian) {
	switch (type) {
		case CONSTANTS.TYPE.SHORT: return readUInt(input, 16, offset, isBigEndian);
		case CONSTANTS.TYPE.LONG: return readUInt(input, 32, offset, isBigEndian);
		case CONSTANTS.TYPE.LONG8: {
			const value = Number(readUInt64(input, offset, isBigEndian));
			if (value > Number.MAX_SAFE_INTEGER) throw new TypeError("Value too large");
			return value;
		}
		default: return 0;
	}
}
function nextTag(input, isBigTiff) {
	const entrySize = isBigTiff ? CONSTANTS.ENTRY_SIZE.BIG : CONSTANTS.ENTRY_SIZE.STANDARD;
	if (input.length > entrySize) return input.slice(entrySize);
}
function extractTags(input, { isBigEndian, isBigTiff }) {
	const tags = {};
	let temp = input;
	while (temp?.length) {
		const code = readUInt(temp, 16, 0, isBigEndian);
		const type = readUInt(temp, 16, 2, isBigEndian);
		const length = isBigTiff ? Number(readUInt64(temp, 4, isBigEndian)) : readUInt(temp, 32, 4, isBigEndian);
		if (code === 0) break;
		if (length === 1 && (type === CONSTANTS.TYPE.SHORT || type === CONSTANTS.TYPE.LONG || isBigTiff && type === CONSTANTS.TYPE.LONG8)) tags[code] = readTagValue(temp, type, isBigTiff ? 12 : 8, isBigEndian);
		temp = nextTag(temp, isBigTiff);
	}
	return tags;
}
function determineFormat(input) {
	const signature = toUTF8String(input, 0, 2);
	const version = readUInt(input, 16, 2, signature === "MM");
	return {
		isBigEndian: signature === "MM",
		isBigTiff: version === 43
	};
}
function validateBigTIFFHeader(input, isBigEndian) {
	const byteSize = readUInt(input, 16, 4, isBigEndian);
	const reserved = readUInt(input, 16, 6, isBigEndian);
	if (byteSize !== 8 || reserved !== 0) throw new TypeError("Invalid BigTIFF header");
}
var signatures = /* @__PURE__ */ new Set([
	"49492a00",
	"4d4d002a",
	"49492b00",
	"4d4d002b"
]);
var TIFF = {
	validate: (input) => {
		const signature = toHexString(input, 0, 4);
		return signatures.has(signature);
	},
	calculate(input) {
		const format = determineFormat(input);
		if (format.isBigTiff) validateBigTIFFHeader(input, format.isBigEndian);
		const tags = extractTags(readIFD(input, format), format);
		const info = {
			height: tags[CONSTANTS.TAG.HEIGHT],
			width: tags[CONSTANTS.TAG.WIDTH],
			type: format.isBigTiff ? "bigtiff" : "tiff"
		};
		if (tags[CONSTANTS.TAG.COMPRESSION]) info.compression = tags[CONSTANTS.TAG.COMPRESSION];
		if (!info.width || !info.height) throw new TypeError("Invalid Tiff. Missing tags");
		return info;
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/webp.js
function calculateExtended(input) {
	return {
		height: 1 + readUInt24LE(input, 7),
		width: 1 + readUInt24LE(input, 4)
	};
}
function calculateLossless(input) {
	return {
		height: 1 + ((input[4] & 15) << 10 | input[3] << 2 | (input[2] & 192) >> 6),
		width: 1 + ((input[2] & 63) << 8 | input[1])
	};
}
function calculateLossy(input) {
	return {
		height: readInt16LE(input, 8) & 16383,
		width: readInt16LE(input, 6) & 16383
	};
}
// node_modules/astro/dist/assets/utils/vendor/image-size/types/index.js
var typeHandlers = /* @__PURE__ */ new Map([
	["bmp", BMP],
	["cur", CUR],
	["dds", DDS],
	["gif", GIF],
	["heif", HEIF],
	["icns", ICNS],
	["ico", ICO],
	["j2c", J2C],
	["jp2", JP2],
	["jpg", JPG],
	["jxl", JXL],
	["jxl-stream", JXLStream],
	["ktx", KTX],
	["png", PNG],
	["pnm", PNM],
	["psd", PSD],
	["svg", SVG],
	["tga", TGA],
	["tiff", TIFF],
	["webp", {
		validate(input) {
			const riffHeader = "RIFF" === toUTF8String(input, 0, 4);
			const webpHeader = "WEBP" === toUTF8String(input, 8, 12);
			const vp8Header = "VP8" === toUTF8String(input, 12, 15);
			return riffHeader && webpHeader && vp8Header;
		},
		calculate(_input) {
			const chunkHeader = toUTF8String(_input, 12, 16);
			const input = _input.slice(20, 30);
			if (chunkHeader === "VP8X") {
				const extendedHeader = input[0];
				const validStart = (extendedHeader & 192) === 0;
				const validEnd = (extendedHeader & 1) === 0;
				if (validStart && validEnd) return calculateExtended(input);
				throw new TypeError("Invalid WebP");
			}
			if (chunkHeader === "VP8 " && input[0] !== 47) return calculateLossy(input);
			const signature = toHexString(input, 3, 6);
			if (chunkHeader === "VP8L" && signature !== "9d012a") return calculateLossless(input);
			throw new TypeError("Invalid WebP");
		}
	}]
]);
var types = Array.from(typeHandlers.keys());
// node_modules/astro/dist/assets/utils/vendor/image-size/detector.js
var firstBytes = /* @__PURE__ */ new Map([
	[0, "heif"],
	[56, "psd"],
	[66, "bmp"],
	[68, "dds"],
	[71, "gif"],
	[73, "tiff"],
	[77, "tiff"],
	[82, "webp"],
	[105, "icns"],
	[137, "png"],
	[255, "jpg"]
]);
function detector(input) {
	const byte = input[0];
	const type = firstBytes.get(byte);
	if (type && typeHandlers.get(type).validate(input)) return type;
	return types.find((imageType) => typeHandlers.get(imageType).validate(input));
}
// node_modules/astro/dist/assets/utils/vendor/image-size/lookup.js
/**
* Return size information based on an Uint8Array
*
* @param {Uint8Array} input
* @returns {ISizeCalculationResult}
*/
function lookup(input) {
	const type = detector(input);
	if (typeof type !== "undefined") {
		const size = typeHandlers.get(type).calculate(input);
		if (size !== void 0) {
			size.type = size.type ?? type;
			return size;
		}
	}
	throw new TypeError("unsupported file type: " + type);
}
// node_modules/astro/dist/assets/utils/metadata.js
/**
* Extracts image metadata such as dimensions, format, and orientation from the provided image data.
*
* @param {Uint8Array} data - The binary data of the image.
* @param {string} [src] - The source path or URL of the image, used for error messages. Optional.
* @return {Promise<Omit<ImageMetadata, 'src' | 'fsPath'>>} A promise that resolves with the extracted metadata, excluding `src` and `fsPath`.
* @throws {AstroError} Throws an error if the image metadata cannot be extracted.
*/
async function imageMetadata(data, src) {
	let result;
	try {
		result = lookup(data);
	} catch {
		throw new AstroError({
			...NoImageMetadata,
			message: NoImageMetadata.message(src)
		});
	}
	if (result.height == null || result.width == null || !result.type) throw new AstroError({
		...NoImageMetadata,
		message: NoImageMetadata.message(src)
	});
	const { width, height, type, orientation } = result;
	const isPortrait = (orientation || 0) >= 5;
	return {
		width: isPortrait ? height : width,
		height: isPortrait ? width : height,
		format: type,
		orientation
	};
}
// node_modules/astro/dist/assets/utils/redirectValidation.js
/**
* Recursively follows HTTP redirects with validation according to the image configuration.
*
* If any of the domains in the redirect chain are not allowed by either `image.remotePatterns`
* or `image.domains`, this function will throw an error for a disallowed redirect.
*
* @param options The options for this fetch call.
*/
async function fetchWithRedirects(options) {
	const { url, headers, imageConfig, fetchFn = globalThis.fetch, redirectLimit = 10, onMaxRedirectsExceeded = (_u) => /* @__PURE__ */ new Error("Maximum redirect depth exceeded"), onMissingLocationHeader = (_s, _u) => /* @__PURE__ */ new Error(`Redirect response ${_s} missing Location header`), onDisallowedRedirect = (_current, _target) => /* @__PURE__ */ new Error(`The image at ${_current} redirected to ${_target}, which is not an allowed remote location.`) } = options;
	if (redirectLimit <= 0) throw onMaxRedirectsExceeded(typeof url === "string" ? url : url.toString());
	const urlString = typeof url === "string" ? url : url.toString();
	const res = await fetchFn(new Request(url, { headers }), { redirect: "manual" });
	if ([
		301,
		302,
		303,
		307,
		308
	].includes(res.status)) {
		const location = res.headers.get("Location");
		if (!location) throw onMissingLocationHeader(res.status, urlString);
		const redirectUrl = new URL(location, urlString).toString();
		if (!isRemoteAllowed(redirectUrl, {
			domains: imageConfig.domains ?? [],
			remotePatterns: imageConfig.remotePatterns ?? []
		})) throw onDisallowedRedirect(urlString, redirectUrl);
		return fetchWithRedirects({
			url: redirectUrl,
			headers,
			imageConfig,
			fetchFn,
			redirectLimit: redirectLimit - 1,
			onMaxRedirectsExceeded,
			onMissingLocationHeader,
			onDisallowedRedirect
		});
	}
	return res;
}
// node_modules/astro/dist/assets/utils/remoteProbe.js
/**
* Infers the dimensions of a remote image by streaming its data and analyzing it progressively until sufficient metadata is available.
*
* @param {string} url - The URL of the remote image from which to infer size metadata.
* @param {RemoteImageConfig} [imageConfig] - Optional image config used to validate remote allowlists.
* @return {Promise<Omit<ImageMetadata, 'src' | 'fsPath'>>} Returns a promise that resolves to an object containing the image dimensions metadata excluding `src` and `fsPath`.
* @throws {AstroError} Thrown when the fetching fails or metadata cannot be extracted.
*/
async function inferRemoteSize(url, imageConfig) {
	if (!URL.canParse(url)) throw new AstroError({
		...FailedToFetchRemoteImageDimensions,
		message: FailedToFetchRemoteImageDimensions.message(url)
	});
	const allowlistConfig = imageConfig ? {
		domains: imageConfig.domains ?? [],
		remotePatterns: imageConfig.remotePatterns ?? []
	} : void 0;
	if (!allowlistConfig) {
		const parsedUrl = new URL(url);
		if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new AstroError({
			...FailedToFetchRemoteImageDimensions,
			message: FailedToFetchRemoteImageDimensions.message(url)
		});
	}
	if (allowlistConfig && !isRemoteAllowed(url, allowlistConfig)) throw new AstroError({
		...RemoteImageNotAllowed,
		message: RemoteImageNotAllowed.message(url)
	});
	let response;
	try {
		response = await fetchWithRedirects({
			url,
			onMaxRedirectsExceeded: (u) => new AstroError({
				...FailedToFetchRemoteImageDimensions,
				message: FailedToFetchRemoteImageDimensions.message(u)
			}),
			onMissingLocationHeader: (_status, u) => new AstroError({
				...FailedToFetchRemoteImageDimensions,
				message: FailedToFetchRemoteImageDimensions.message(u)
			}),
			imageConfig: imageConfig ?? {
				remotePatterns: [],
				domains: []
			}
		});
	} catch (_err) {
		throw new AstroError({
			...FailedToFetchRemoteImageDimensions,
			message: FailedToFetchRemoteImageDimensions.message(url)
		});
	}
	if (allowlistConfig && !isRemoteAllowed(response.url, allowlistConfig)) throw new AstroError({
		...RemoteImageNotAllowed,
		message: RemoteImageNotAllowed.message(url)
	});
	if (!response.body || !response.ok) throw new AstroError({
		...FailedToFetchRemoteImageDimensions,
		message: FailedToFetchRemoteImageDimensions.message(url)
	});
	const reader = response.body.getReader();
	let done, value;
	let accumulatedChunks = /* @__PURE__ */ new Uint8Array();
	while (!done) {
		const readResult = await reader.read();
		done = readResult.done;
		if (done) break;
		if (readResult.value) {
			value = readResult.value;
			let tmp = new Uint8Array(accumulatedChunks.length + value.length);
			tmp.set(accumulatedChunks, 0);
			tmp.set(value, accumulatedChunks.length);
			accumulatedChunks = tmp;
			try {
				const dimensions = await imageMetadata(accumulatedChunks, url);
				if (dimensions) {
					await reader.cancel();
					return dimensions;
				}
			} catch {}
		}
	}
	throw new AstroError({
		...NoImageMetadata,
		message: NoImageMetadata.message(url)
	});
}
// node_modules/astro/dist/assets/services/service.js
function isLocalService(service) {
	if (!service) return false;
	return "transform" in service;
}
function parseQuality(quality) {
	let result = Number.parseInt(quality);
	if (Number.isNaN(result)) return quality;
	return result;
}
var sortNumeric = (a, b) => a - b;
function verifyOptions(options) {
	if (!options.src || !isRemoteImage(options.src) && !isESMImportedImage(options.src)) throw new AstroError({
		...ExpectedImage,
		message: ExpectedImage.message(JSON.stringify(options.src), typeof options.src, JSON.stringify(options, (_, v) => v === void 0 ? null : v))
	});
	if (!isESMImportedImage(options.src)) {
		if (options.src.startsWith("/@fs/") || !isRemotePath(options.src) && !options.src.startsWith("/")) throw new AstroError({
			...LocalImageUsedWrongly,
			message: LocalImageUsedWrongly.message(options.src)
		});
		let missingDimension;
		if (!options.width && !options.height) missingDimension = "both";
		else if (!options.width && options.height) missingDimension = "width";
		else if (options.width && !options.height) missingDimension = "height";
		if (missingDimension) throw new AstroError({
			...MissingImageDimension,
			message: MissingImageDimension.message(missingDimension, options.src)
		});
	} else {
		if (!VALID_SUPPORTED_FORMATS.includes(options.src.format)) throw new AstroError({
			...UnsupportedImageFormat,
			message: UnsupportedImageFormat.message(options.src.format, options.src.src, VALID_SUPPORTED_FORMATS)
		});
		if (options.widths && options.densities) throw new AstroError(IncompatibleDescriptorOptions);
		if (options.src.format !== "svg" && options.format === "svg") throw new AstroError(UnsupportedImageConversion);
	}
}
/**
* Basic local service using the included `_image` endpoint.
* This service intentionally does not implement `transform`.
*
* Example usage:
* ```ts
* const service = {
*  getURL: baseService.getURL,
*  parseURL: baseService.parseURL,
*  getHTMLAttributes: baseService.getHTMLAttributes,
*  async transform(inputBuffer, transformOptions) {...}
* }
* ```
*
* This service adhere to the included services limitations:
* - Only a limited amount of formats are supported.
* - For remote images, `width` and `height` are always required.
*
*/
var baseService = {
	propertiesToHash: DEFAULT_HASH_PROPS,
	validateOptions(options) {
		verifyOptions(options);
		if (!options.format) {
			if (isESMImportedImage(options.src)) options.format = resolveDefaultOutputFormat(options.src.format);
			else {
				const inferred = inferSourceFormat(options.src);
				if (inferred) options.format = resolveDefaultOutputFormat(inferred);
			}
		}
		if (options.width) options.width = Math.round(options.width);
		if (options.height) options.height = Math.round(options.height);
		if (options.layout) delete options.layout;
		if (options.fit === "none") delete options.fit;
		return options;
	},
	getHTMLAttributes(options) {
		const { targetWidth, targetHeight } = getTargetDimensions(options);
		const { src, width, height, format, quality, densities, widths, formats, layout, priority, fit, position, background, ...attributes } = options;
		return {
			...attributes,
			width: targetWidth,
			height: targetHeight,
			loading: attributes.loading ?? "lazy",
			decoding: attributes.decoding ?? "async"
		};
	},
	getSrcSet(options) {
		const { targetWidth, targetHeight } = getTargetDimensions(options);
		const aspectRatio = targetWidth / targetHeight;
		const { widths, densities } = options;
		const targetFormat = options.format;
		let transformedWidths = (widths ?? []).sort(sortNumeric);
		let imageWidth = options.width;
		let maxWidth = Number.POSITIVE_INFINITY;
		if (isESMImportedImage(options.src)) {
			imageWidth = options.src.width;
			maxWidth = imageWidth;
			if (transformedWidths.length > 0 && transformedWidths.at(-1) > maxWidth) {
				transformedWidths = transformedWidths.filter((width) => width <= maxWidth);
				transformedWidths.push(maxWidth);
			}
		}
		transformedWidths = Array.from(new Set(transformedWidths));
		const { width: transformWidth, height: transformHeight, ...transformWithoutDimensions } = options;
		let allWidths = [];
		if (densities) {
			const densityValues = Array.from(new Set(densities.map((density) => {
				if (typeof density === "number") return density;
				else return Number.parseFloat(density);
			})));
			allWidths = densityValues.sort(sortNumeric).map((density) => Math.round(targetWidth * density)).map((width, index) => ({
				width,
				descriptor: `${densityValues[index]}x`
			}));
		} else if (transformedWidths.length > 0) allWidths = transformedWidths.map((width) => ({
			width,
			descriptor: `${width}w`
		}));
		return allWidths.map(({ width, descriptor }) => {
			const height = Math.round(width / aspectRatio);
			return {
				transform: {
					...transformWithoutDimensions,
					width,
					height
				},
				descriptor,
				attributes: targetFormat ? { type: `image/${targetFormat}` } : {}
			};
		});
	},
	getURL(options, imageConfig) {
		const searchParams = new URLSearchParams();
		if (isESMImportedImage(options.src)) searchParams.append("href", options.src.src);
		else if (isRemoteAllowed(options.src, imageConfig)) searchParams.append("href", options.src);
		else return options.src;
		Object.entries({
			w: "width",
			h: "height",
			q: "quality",
			f: "format",
			fit: "fit",
			position: "position",
			background: "background"
		}).forEach(([param, key]) => {
			options[key] && searchParams.append(param, options[key].toString());
		});
		let url = `${joinPaths("/", imageConfig.endpoint.route)}?${searchParams}`;
		if (imageConfig.assetQueryParams) {
			const assetQueryString = imageConfig.assetQueryParams.toString();
			if (assetQueryString) url += "&" + assetQueryString;
		}
		return url;
	},
	parseURL(url) {
		const params = url.searchParams;
		if (!params.has("href")) return;
		return {
			src: params.get("href"),
			width: params.has("w") ? Number.parseInt(params.get("w")) : void 0,
			height: params.has("h") ? Number.parseInt(params.get("h")) : void 0,
			format: params.has("f") ? params.get("f") : void 0,
			quality: params.get("q"),
			fit: params.get("fit"),
			position: params.get("position") ?? void 0,
			background: params.get("background") ?? void 0
		};
	},
	getRemoteSize(url, imageConfig) {
		return inferRemoteSize(url, imageConfig);
	}
};
/**
* Returns the final dimensions of an image based on the user's options.
*
* For local images:
* - If the user specified both width and height, we'll use those.
* - If the user specified only one of them, we'll use the original image's aspect ratio to calculate the other.
* - If the user didn't specify either, we'll use the original image's dimensions.
*
* For remote images:
* - Widths and heights are always required, so we'll use the user's specified width and height.
*/
function getTargetDimensions(options) {
	let targetWidth = options.width;
	let targetHeight = options.height;
	if (isESMImportedImage(options.src)) {
		const aspectRatio = options.src.width / options.src.height;
		if (targetHeight && !targetWidth) targetWidth = Math.round(targetHeight * aspectRatio);
		else if (targetWidth && !targetHeight) targetHeight = Math.round(targetWidth / aspectRatio);
		else if (!targetWidth && !targetHeight) {
			targetWidth = options.src.width;
			targetHeight = options.src.height;
		}
	}
	return {
		targetWidth,
		targetHeight
	};
}
// node_modules/astro/dist/assets/types.js
function isImageMetadata(src) {
	return !!src.fsPath && !Object.prototype.propertyIsEnumerable.call(src, "fsPath");
}
// node_modules/astro/dist/assets/utils/deterministic-string.js
/**
* Vendored from deterministic-object-hash@2.0.2 (MIT)
* https://github.com/nicholasgasior/deterministic-object-hash
*
* Only `deterministicString` is needed - the async `deterministicHash` (which
* pulls in `node:crypto`) is intentionally excluded so this module stays
* runtime-agnostic (works in Node, workerd, browsers, etc.).
*/
var objConstructorString = Function.prototype.toString.call(Object);
function isPlainObject(value) {
	if (typeof value !== "object" || value === null || Object.prototype.toString.call(value) !== "[object Object]") return false;
	const proto = Object.getPrototypeOf(value);
	if (proto === null) return true;
	if (!Object.prototype.hasOwnProperty.call(proto, "constructor")) return false;
	return typeof proto.constructor === "function" && proto.constructor instanceof proto.constructor && Function.prototype.toString.call(proto.constructor) === objConstructorString;
}
/** Recursively serializes any JS value into a deterministic string. */
function deterministicString(input) {
	if (typeof input === "string") return JSON.stringify(input);
	else if (typeof input === "symbol" || typeof input === "function") return input.toString();
	else if (typeof input === "bigint") return `${input}n`;
	else if (input === globalThis || input === void 0 || input === null || typeof input === "boolean" || typeof input === "number" || typeof input !== "object") return `${input}`;
	else if (input instanceof Date) return `(${input.constructor.name}:${input.getTime()})`;
	else if (input instanceof RegExp || input instanceof Error || input instanceof WeakMap || input instanceof WeakSet) return `(${input.constructor.name}:${input.toString()})`;
	else if (input instanceof Set) {
		let ret = `(${input.constructor.name}:[`;
		for (const val of input.values()) ret += `${deterministicString(val)},`;
		ret += "])";
		return ret;
	} else if (Array.isArray(input) || input instanceof Int8Array || input instanceof Uint8Array || input instanceof Uint8ClampedArray || input instanceof Int16Array || input instanceof Uint16Array || input instanceof Int32Array || input instanceof Uint32Array || input instanceof Float32Array || input instanceof Float64Array || input instanceof BigInt64Array || input instanceof BigUint64Array) {
		let ret = `(${input.constructor.name}:[`;
		for (const [k, v] of input.entries()) ret += `(${k}:${deterministicString(v)}),`;
		ret += "])";
		return ret;
	} else if (input instanceof ArrayBuffer || input instanceof SharedArrayBuffer) {
		if (input.byteLength % 8 === 0) return deterministicString(new BigUint64Array(input));
		else if (input.byteLength % 4 === 0) return deterministicString(new Uint32Array(input));
		else if (input.byteLength % 2 === 0) return deterministicString(new Uint16Array(input));
		else {
			let ret = "(";
			for (let i = 0; i < input.byteLength; i++) ret += `${deterministicString(new Uint8Array(input.slice(i, i + 1)))},`;
			ret += ")";
			return ret;
		}
	} else if (input instanceof Map || isPlainObject(input)) {
		const sortable = [];
		const entries = input instanceof Map ? input.entries() : Object.entries(input);
		for (const [k, v] of entries) sortable.push([deterministicString(k), deterministicString(v)]);
		if (!(input instanceof Map)) {
			const symbolKeys = Object.getOwnPropertySymbols(input);
			for (let i = 0; i < symbolKeys.length; i++) sortable.push([deterministicString(symbolKeys[i]), deterministicString(input[symbolKeys[i]])]);
		}
		sortable.sort(([a], [b]) => a.localeCompare(b));
		let ret = `(${input.constructor.name}:[`;
		for (const [k, v] of sortable) ret += `(${k}:${v}),`;
		ret += "])";
		return ret;
	}
	const allEntries = [];
	for (const k in input) allEntries.push([deterministicString(k), deterministicString(input[k])]);
	const symbolKeys = Object.getOwnPropertySymbols(input);
	for (let i = 0; i < symbolKeys.length; i++) allEntries.push([deterministicString(symbolKeys[i]), deterministicString(input[symbolKeys[i]])]);
	allEntries.sort(([a], [b]) => a.localeCompare(b));
	let ret = `(${input.constructor.name}:[`;
	for (const [k, v] of allEntries) ret += `(${k}:${v}),`;
	ret += "])";
	return ret;
}
// node_modules/astro/dist/assets/utils/hash.js
var INVALID_CHAR_REGEX = /[\u0000-\u001F"#$%&*+,:;<=>?[\]^`{|}\u007F]/g;
/** Pure-string replacement for `path.posix.basename` (no node: import). */
function basename(filePath, ext) {
	let end = filePath.length;
	while (end > 0 && filePath[end - 1] === "/") end--;
	const stripped = filePath.slice(0, end);
	const lastSlash = stripped.lastIndexOf("/");
	const base = lastSlash === -1 ? stripped : stripped.slice(lastSlash + 1);
	if (ext && base.endsWith(ext)) return base.slice(0, base.length - ext.length);
	return base;
}
/** Pure-string replacement for `path.posix.dirname` (no node: import). */
function dirname(filePath) {
	const lastSlash = filePath.lastIndexOf("/");
	if (lastSlash === -1) return ".";
	if (lastSlash === 0) return "/";
	return filePath.slice(0, lastSlash);
}
/** Pure-string replacement for `path.posix.extname` (no node: import). */
function extname(filePath) {
	const base = basename(filePath);
	const dotIndex = base.lastIndexOf(".");
	if (dotIndex <= 0) return "";
	return base.slice(dotIndex);
}
/**
* Converts a file path and transformation properties into a formatted filename.
*
* `<prefixDirname>/<baseFilename>_<hash><outputExtension>`
*/
function propsToFilename(filePath, transform, hash) {
	let filename = decodeURIComponent(removeQueryString(filePath));
	const ext = extname(filename);
	if (filePath.startsWith("data:")) filename = shorthash(filePath);
	else filename = basename(filename, ext).replace(INVALID_CHAR_REGEX, "_");
	const prefixDirname = isESMImportedImage(transform.src) ? dirname(filePath) : "";
	let outputExt = transform.format ? `.${transform.format}` : ext;
	return `${prefixDirname}/${filename}_${hash}${outputExt}`;
}
/** Hashes the subset of transform properties that affect the output image. */
function hashTransform(transform, imageService, propertiesToHash) {
	const hashFields = propertiesToHash.reduce((acc, prop) => {
		acc[prop] = transform[prop];
		return acc;
	}, { imageService });
	return shorthash(deterministicString(hashFields));
}
// node_modules/astro/dist/assets/utils/url.js
/**
* Placeholder base URL used when creating URL objects from relative paths.
* This avoids collisions with actual URLs (e.g., absolute asset prefixes like 'http://localhost:4321')
*/
var PLACEHOLDER_BASE = "astro://placeholder";
/**
* Creates a URL object from a path or URL string, using a placeholder base for relative paths.
* This allows safe manipulation of URLs using the native URL API.
*
* @param pathOrUrl - A relative path (e.g., '/_astro/image.png') or absolute URL (e.g., 'https://cdn.example.com/...')
* @returns A URL object that can be safely manipulated
*/
function createPlaceholderURL(pathOrUrl) {
	return new URL(pathOrUrl, PLACEHOLDER_BASE);
}
/**
* Extracts the pathname and search parameters from a URL created with `createPlaceholderURL`.
* Removes the placeholder base, returning just the path and query string.
*
* @param url - A URL object created with `createPlaceholderURL`
* @returns The URL string without the placeholder base
*/
function stringifyPlaceholderURL(url) {
	return url.href.replace(PLACEHOLDER_BASE, "");
}
// node_modules/astro/dist/assets/utils/static-image.js
function resolveStaticImage(options, hashProperties, originalFSPath, config) {
	const ESMImportedImageSrc = isESMImportedImage(options.src) ? options.src.src : options.src;
	const assetPrefix = getAssetsPrefix(fileExtension(ESMImportedImageSrc), config.assetsPrefix);
	const finalOriginalPath = removeBase(removeBase(ESMImportedImageSrc, config.base), assetPrefix);
	const hash = hashTransform(options, config.serviceEntrypoint, hashProperties);
	const finalFilePath = prependForwardSlash(joinPaths(isESMImportedImage(options.src) ? "" : config.assetsDir, prependForwardSlash(propsToFilename(finalOriginalPath, options, hash))));
	const url = createPlaceholderURL(config.assetsPrefix ? encodeURI(joinPaths(assetPrefix, finalFilePath)) : encodeURI(prependForwardSlash(joinPaths(config.base, finalFilePath))));
	if (config.assetQueryParams) config.assetQueryParams.forEach((value, key) => {
		url.searchParams.set(key, value);
	});
	return {
		url: stringifyPlaceholderURL(url),
		image: {
			originalPath: finalOriginalPath,
			hash,
			finalPath: finalFilePath,
			originalSrcPath: originalFSPath,
			transform: typeof options.src === "function" ? {
				...options,
				src: { ...options.src }
			} : options
		}
	};
}
// node_modules/astro/dist/assets/internal.js
var cssFitValues = [
	"fill",
	"contain",
	"cover",
	"scale-down"
];
var configuredImageService;
async function getConfiguredImageService() {
	if (!configuredImageService) {
		const { default: service } = await import("./sharp_DUOcdf16.mjs").catch((e) => {
			const error = new AstroError(InvalidImageService);
			error.cause = e;
			throw error;
		});
		configuredImageService = service;
	}
	return configuredImageService;
}
function getStaticImageConfig(imageConfig) {
	return isCollectingStaticImages() ? imageConfig.staticImageConfig : void 0;
}
async function getImage$1(options, imageConfig, logger) {
	if (!options || typeof options !== "object") throw new AstroError({
		...ExpectedImageOptions,
		message: ExpectedImageOptions.message(JSON.stringify(options))
	});
	if (typeof options.src === "undefined") throw new AstroError({
		...ExpectedImage,
		message: ExpectedImage.message(options.src, "undefined", JSON.stringify(options))
	});
	if (isImageMetadata(options)) throw new AstroError(ExpectedNotESMImage);
	const service = await getConfiguredImageService();
	const resolvedOptions = {
		...options,
		src: await resolveSrc(options.src)
	};
	let originalWidth;
	let originalHeight;
	if (resolvedOptions.inferSize) {
		delete resolvedOptions.inferSize;
		if (isRemoteImage(resolvedOptions.src) && isRemotePath(resolvedOptions.src)) {
			if (!isRemoteAllowed(resolvedOptions.src, imageConfig)) throw new AstroError({
				...RemoteImageNotAllowed,
				message: RemoteImageNotAllowed.message(resolvedOptions.src)
			});
			const getRemoteSize = (url) => service.getRemoteSize?.(url, imageConfig, logger) ?? inferRemoteSize(url, imageConfig);
			const result = await getRemoteSize(resolvedOptions.src);
			resolvedOptions.width ??= result.width;
			resolvedOptions.height ??= result.height;
			if (result.format) resolvedOptions.format ??= resolveDefaultOutputFormat(result.format);
			originalWidth = result.width;
			originalHeight = result.height;
		}
	}
	const originalFilePath = isESMImportedImage(resolvedOptions.src) ? resolvedOptions.src.fsPath : void 0;
	const clonedSrc = getUntrackedImage(resolvedOptions.src);
	if (isESMImportedImage(clonedSrc)) {
		originalWidth = clonedSrc.width;
		originalHeight = clonedSrc.height;
	}
	if (originalWidth && originalHeight) {
		const aspectRatio = originalWidth / originalHeight;
		if (resolvedOptions.height && !resolvedOptions.width) resolvedOptions.width = Math.round(resolvedOptions.height * aspectRatio);
		else if (resolvedOptions.width && !resolvedOptions.height) resolvedOptions.height = Math.round(resolvedOptions.width / aspectRatio);
		else if (!resolvedOptions.width && !resolvedOptions.height) {
			resolvedOptions.width = originalWidth;
			resolvedOptions.height = originalHeight;
		}
	}
	resolvedOptions.src = clonedSrc;
	const layout = options.layout ?? imageConfig.layout ?? "none";
	if (resolvedOptions.priority) {
		resolvedOptions.loading ??= "eager";
		resolvedOptions.decoding ??= "sync";
		resolvedOptions.fetchpriority ??= "high";
		delete resolvedOptions.priority;
	} else {
		resolvedOptions.loading ??= "lazy";
		resolvedOptions.decoding ??= "async";
		resolvedOptions.fetchpriority ??= void 0;
	}
	if (layout !== "none") {
		resolvedOptions.widths ||= getWidths({
			width: resolvedOptions.width,
			layout,
			originalWidth,
			breakpoints: imageConfig.breakpoints?.length ? imageConfig.breakpoints : isLocalService(service) ? LIMITED_RESOLUTIONS : DEFAULT_RESOLUTIONS
		});
		resolvedOptions.sizes ||= getSizesAttribute({
			width: resolvedOptions.width,
			layout
		});
		delete resolvedOptions.densities;
		resolvedOptions["data-astro-image"] = layout;
		if (resolvedOptions.fit && cssFitValues.includes(resolvedOptions.fit)) resolvedOptions["data-astro-image-fit"] = resolvedOptions.fit;
		resolvedOptions["data-astro-image-pos"] = (resolvedOptions.position || "center").replace(/\s+/g, "-");
	}
	const validatedOptions = service.validateOptions ? await service.validateOptions(resolvedOptions, imageConfig, logger) : resolvedOptions;
	validatedOptions.format ??= await peekRemoteFormatForStaticEmit(validatedOptions, imageConfig, service, logger);
	const srcSetTransforms = service.getSrcSet ? await service.getSrcSet(validatedOptions, imageConfig, logger) : [];
	const lazyImageURLFactory = (getValue) => {
		let cached = null;
		return () => cached ??= getValue();
	};
	const initialImageURL = await service.getURL(validatedOptions, imageConfig, logger);
	let lazyImageURL = lazyImageURLFactory(() => initialImageURL);
	const matchesValidatedTransform = (transform) => transform.width === validatedOptions.width && transform.height === validatedOptions.height && transform.format === validatedOptions.format;
	let srcSets = await Promise.all(srcSetTransforms.map(async (srcSet) => {
		return {
			transform: srcSet.transform,
			url: matchesValidatedTransform(srcSet.transform) ? initialImageURL : await service.getURL(srcSet.transform, imageConfig, logger),
			descriptor: srcSet.descriptor,
			attributes: srcSet.attributes
		};
	}));
	const staticImageConfig = getStaticImageConfig(imageConfig);
	if (isLocalService(service) && staticImageConfig && !(isRemoteImage(validatedOptions.src) && initialImageURL === validatedOptions.src)) {
		const propsToHash = service.propertiesToHash ?? DEFAULT_HASH_PROPS;
		const addStaticImage = (transform) => {
			const { url, image } = resolveStaticImage(transform, propsToHash, originalFilePath, {
				...staticImageConfig,
				serviceEntrypoint: imageConfig.service.entrypoint,
				assetQueryParams: imageConfig.assetQueryParams
			});
			recordStaticImage(image);
			return url;
		};
		lazyImageURL = lazyImageURLFactory(() => addStaticImage(validatedOptions));
		srcSets = srcSetTransforms.map((srcSet) => {
			return {
				transform: srcSet.transform,
				url: matchesValidatedTransform(srcSet.transform) ? lazyImageURL() : addStaticImage(srcSet.transform),
				descriptor: srcSet.descriptor,
				attributes: srcSet.attributes
			};
		});
	} else if (imageConfig.assetQueryParams) {
		const imageURLObj = createPlaceholderURL(initialImageURL);
		imageConfig.assetQueryParams.forEach((value, key) => {
			imageURLObj.searchParams.set(key, value);
		});
		lazyImageURL = lazyImageURLFactory(() => stringifyPlaceholderURL(imageURLObj));
		srcSets = srcSets.map((srcSet) => {
			const urlObj = createPlaceholderURL(srcSet.url);
			imageConfig.assetQueryParams.forEach((value, key) => {
				urlObj.searchParams.set(key, value);
			});
			return {
				...srcSet,
				url: stringifyPlaceholderURL(urlObj)
			};
		});
	}
	return {
		rawOptions: resolvedOptions,
		options: validatedOptions,
		get src() {
			return lazyImageURL();
		},
		srcSet: {
			values: srcSets,
			attribute: srcSets.map((srcSet) => `${srcSet.url} ${srcSet.descriptor}`).join(", ")
		},
		attributes: service.getHTMLAttributes !== void 0 ? await service.getHTMLAttributes(validatedOptions, imageConfig, logger) : {}
	};
}
/**
* Build-time only: probes the remote URL via `getRemoteSize` so we can commit a real `format`
* before the filename is hashed. Returns undefined when no peek applies (SSR, non-remote,
* disallowed remote, external service, missing `getRemoteSize`, or probe failure) — the
* transform service handles those by detecting from the actual buffer.
*/
async function peekRemoteFormatForStaticEmit(options, imageConfig, service, logger) {
	if (!isRemoteImage(options.src) || !isRemoteAllowed(options.src, imageConfig) || !getStaticImageConfig(imageConfig) || !isLocalService(service) || !service.getRemoteSize) return;
	try {
		return resolveDefaultOutputFormat((await service.getRemoteSize(options.src, imageConfig, logger)).format);
	} catch {
		return;
	}
}
var $$Image = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Image;
	const props = Astro.props;
	if (props.alt === void 0 || props.alt === null) throw new AstroError(ImageMissingAlt);
	if (typeof props.width === "string") props.width = Number.parseInt(props.width);
	if (typeof props.height === "string") props.height = Number.parseInt(props.height);
	const layout = props.layout ?? imageConfig.layout ?? "none";
	if (layout !== "none") {
		props.layout ??= layout;
		props.fit ??= imageConfig.objectFit ?? "cover";
		props.position ??= imageConfig.objectPosition ?? "center";
	} else if (imageConfig.objectFit || imageConfig.objectPosition) {
		if (imageConfig.objectFit) props.fit ??= imageConfig.objectFit;
		if (imageConfig.objectPosition) props.position ??= imageConfig.objectPosition;
	}
	const image = await getImage(props);
	const additionalAttributes = {};
	if (image.srcSet.values.length > 0) additionalAttributes.srcset = image.srcSet.attribute;
	const { class: className, ...attributes } = {
		...additionalAttributes,
		...image.attributes
	};
	return renderTemplate`${maybeRenderHead($$result)}<img${addAttribute(image.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/node_modules/astro/components/Image.astro", void 0);
// node_modules/astro/dist/assets/fonts/infra/remote-runtime-font-file-url-resolver.js
/**
* In development, font files are served through a Vite middleware.
* During prerendering, a temporary Node HTTP server is started to
* serve font files.
*
* When possible, the resolver uses a statically known server
* {@link address}. When the address is not yet available (e.g. the
* virtual module was evaluated before the HTTP server started
* listening — see #17722), the resolver falls back to deriving the
* origin from the caller-supplied {@link requestUrl}.
*/
var RemoteRuntimeFontFileUrlResolver = class {
	#urls;
	#address;
	constructor({ urls, address }) {
		this.#urls = urls;
		this.#address = address;
	}
	resolve(url, requestUrl) {
		if (!this.#urls.has(url)) return null;
		if (!url.startsWith("/")) {
			if (this.#address) url = new URL(url).pathname;
			else return url;
		}
		if (this.#address) return `http://${this.#address.family === "IPv6" ? `[${this.#address.address}]` : this.#address.address}:${this.#address.port}${url}`;
		if (requestUrl) return `${requestUrl.origin}${url}`;
		throw new Error("Server address unavailable, this should not happen. Open an issue.");
	}
};
new RemoteRuntimeFontFileUrlResolver({
	urls: /* @__PURE__ */ new Set(null),
	address: null
});
// \0astro:assets
var _astroLogger = createConsoleLogger({ level });
var _runtimeLogger = {
	info: (message) => _astroLogger.info(null, message),
	warn: (message) => _astroLogger.warn(null, message),
	error: (message) => _astroLogger.error(null, message)
};
var imageConfig = {
	"endpoint": { "route": "/_image" },
	"service": {
		"entrypoint": "astro/assets/services/sharp",
		"config": {}
	},
	"dangerouslyProcessSVG": false,
	"domains": [],
	"remotePatterns": [],
	"responsiveStyles": false
};
Object.defineProperties(imageConfig, {
	assetQueryParams: {
		value: void 0,
		enumerable: false,
		configurable: true
	},
	staticImageConfig: {
		value: {
			"base": "/",
			"assetsDir": "_astro"
		},
		enumerable: false,
		configurable: true
	}
});
var getImage = async (options) => await getImage$1(options, imageConfig, _runtimeLogger);
var $$Base = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Base;
	const { title = `${site.name} · ${site.tagline.replace(".", "")}`, description = site.description } = Astro.props;
	const og = await getImage({
		src: og_default,
		width: 1200,
		format: "jpg"
	});
	const canonical = new URL(Astro.url.pathname, Astro.site);
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonical, "href")}><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="theme-color" content="#FC644E"><meta property="og:type" content="website"><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(canonical, "content")}><meta property="og:image"${addAttribute(new URL(og.src, Astro.site), "content")}><meta name="twitter:card" content="summary_large_image">${renderHead($$result)}</head><body>${renderSlot($$result, $$slots["default"])}</body></html>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/layouts/Base.astro", void 0);
// src/components/scenes/Morning.astro
var $$Morning = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" class="scene scene--morning"><defs><linearGradient id="jskylilac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8B5FF"></stop><stop offset="0.55" stop-color="#E4DAFF"></stop><stop offset="0.78" stop-color="#FFE8F1"></stop></linearGradient><pattern id="jginglilac" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#FDE3D6"></rect><rect width="14" height="28" fill="#F8C9B6" opacity=".55"></rect><rect width="28" height="14" fill="#F8C9B6" opacity=".55"></rect></pattern></defs><rect width="1600" height="900" fill="url(#jskylilac)"></rect><g fill="#FFFFFF"><circle cx="40.0" cy="170.0" r="78.0"></circle><circle cx="111.5" cy="133.6" r="91.0"></circle><circle cx="196.0" cy="157.0" r="75.4"></circle><circle cx="261.0" cy="180.4" r="54.6"></circle><circle cx="-25.0" cy="185.6" r="52.0"></circle><rect x="-77.0" y="180.4" width="390.0" height="57.2" rx="28.6"></rect></g><g fill="#FFFFFF"><circle cx="1330.0" cy="190.0" r="75.0"></circle><circle cx="1398.75" cy="155.0" r="87.5"></circle><circle cx="1480.0" cy="177.5" r="72.5"></circle><circle cx="1542.5" cy="200.0" r="52.5"></circle><circle cx="1267.5" cy="205.0" r="50.0"></circle><rect x="1217.5" y="200.0" width="375.0" height="55.0" rx="27.5"></rect></g><g fill="#FFFFFF"><circle cx="560.0" cy="120.0" r="33.0"></circle><circle cx="590.25" cy="104.6" r="38.5"></circle><circle cx="626.0" cy="114.5" r="31.900000000000002"></circle><circle cx="653.5" cy="124.4" r="23.1"></circle><circle cx="532.5" cy="126.6" r="22.0"></circle><rect x="510.5" y="124.4" width="165.0" height="24.200000000000003" rx="12.100000000000001"></rect></g><path d="M0 700 C200 640 420 650 600 690 S1000 700 1200 660 S1500 640 1600 660 V900 H0Z" fill="#C9F0D9" stroke="#18264A" stroke-width="2" opacity="0.95"></path><circle cx="260.0" cy="712.0" r="31.4" fill="#18264A"></circle><circle cx="294.0" cy="703.5" r="36.5" fill="#18264A"></circle><circle cx="332.25" cy="712.0" r="29.7" fill="#18264A"></circle><circle cx="362.0" cy="718.8" r="24.599999999999998" fill="#18264A"></circle><circle cx="231.1" cy="718.8" r="24.599999999999998" fill="#18264A"></circle><circle cx="260.0" cy="712.0" r="28.9" fill="#FFB3CF"></circle><circle cx="294.0" cy="703.5" r="34.0" fill="#FFB3CF"></circle><circle cx="332.25" cy="712.0" r="27.2" fill="#FFB3CF"></circle><circle cx="362.0" cy="718.8" r="22.099999999999998" fill="#FFB3CF"></circle><circle cx="231.1" cy="718.8" r="22.099999999999998" fill="#FFB3CF"></circle><circle cx="1290.0" cy="700.0" r="31.4" fill="#18264A"></circle><circle cx="1324.0" cy="691.5" r="36.5" fill="#18264A"></circle><circle cx="1362.25" cy="700.0" r="29.7" fill="#18264A"></circle><circle cx="1392.0" cy="706.8" r="24.599999999999998" fill="#18264A"></circle><circle cx="1261.1" cy="706.8" r="24.599999999999998" fill="#18264A"></circle><circle cx="1290.0" cy="700.0" r="28.9" fill="#FFB3CF"></circle><circle cx="1324.0" cy="691.5" r="34.0" fill="#FFB3CF"></circle><circle cx="1362.25" cy="700.0" r="27.2" fill="#FFB3CF"></circle><circle cx="1392.0" cy="706.8" r="22.099999999999998" fill="#FFB3CF"></circle><circle cx="1261.1" cy="706.8" r="22.099999999999998" fill="#FFB3CF"></circle><circle cx="470.0" cy="722.0" r="21.200000000000003" fill="#18264A"></circle><circle cx="492.0" cy="716.5" r="24.5" fill="#18264A"></circle><circle cx="516.75" cy="722.0" r="20.1" fill="#18264A"></circle><circle cx="536.0" cy="726.4" r="16.8" fill="#18264A"></circle><circle cx="451.3" cy="726.4" r="16.8" fill="#18264A"></circle><circle cx="470.0" cy="722.0" r="18.700000000000003" fill="#FFC9DC"></circle><circle cx="492.0" cy="716.5" r="22.0" fill="#FFC9DC"></circle><circle cx="516.75" cy="722.0" r="17.6" fill="#FFC9DC"></circle><circle cx="536.0" cy="726.4" r="14.3" fill="#FFC9DC"></circle><circle cx="451.3" cy="726.4" r="14.3" fill="#FFC9DC"></circle><circle cx="1120.0" cy="716.0" r="21.200000000000003" fill="#18264A"></circle><circle cx="1142.0" cy="710.5" r="24.5" fill="#18264A"></circle><circle cx="1166.75" cy="716.0" r="20.1" fill="#18264A"></circle><circle cx="1186.0" cy="720.4" r="16.8" fill="#18264A"></circle><circle cx="1101.3" cy="720.4" r="16.8" fill="#18264A"></circle><circle cx="1120.0" cy="716.0" r="18.700000000000003" fill="#FFC9DC"></circle><circle cx="1142.0" cy="710.5" r="22.0" fill="#FFC9DC"></circle><circle cx="1166.75" cy="716.0" r="17.6" fill="#FFC9DC"></circle><circle cx="1186.0" cy="720.4" r="14.3" fill="#FFC9DC"></circle><circle cx="1101.3" cy="720.4" r="14.3" fill="#FFC9DC"></circle><path d="M98.8 770 C102.0 674.0 103.6 610.0 134.0 530.0 L145.2 538.0 C121.2 610.0 119.6 674.0 122.8 770 Z" fill="#B98455" stroke="#18264A" stroke-width="3" stroke-linejoin="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#B98455" stroke-width="11.200000000000001" stroke-linecap="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#18264A" stroke-width="17.200000000000003" stroke-linecap="round" opacity="0"></path><g><circle cx="110.0" cy="506.0" r="99.0" fill="#18264A"></circle><circle cx="38.0" cy="546.0" r="79.0" fill="#18264A"></circle><circle cx="182.0" cy="546.0" r="79.0" fill="#18264A"></circle><circle cx="62.0" cy="442.0" r="75.0" fill="#18264A"></circle><circle cx="158.0" cy="442.0" r="75.0" fill="#18264A"></circle><circle cx="110.0" cy="394.0" r="67.0" fill="#18264A"></circle><circle cx="14.0" cy="482.0" r="59.0" fill="#18264A"></circle><circle cx="206.0" cy="482.0" r="59.0" fill="#18264A"></circle><circle cx="110.0" cy="570.0" r="75.0" fill="#18264A"></circle><circle cx="110.0" cy="506.0" r="96.0" fill="#B89AF2"></circle><circle cx="38.0" cy="546.0" r="76.0" fill="#B89AF2"></circle><circle cx="182.0" cy="546.0" r="76.0" fill="#B89AF2"></circle><circle cx="62.0" cy="442.0" r="72.0" fill="#B89AF2"></circle><circle cx="158.0" cy="442.0" r="72.0" fill="#B89AF2"></circle><circle cx="110.0" cy="394.0" r="64.0" fill="#B89AF2"></circle><circle cx="14.0" cy="482.0" r="56.0" fill="#B89AF2"></circle><circle cx="206.0" cy="482.0" r="56.0" fill="#B89AF2"></circle><circle cx="110.0" cy="570.0" r="72.0" fill="#B89AF2"></circle><circle cx="100.4" cy="494.8" r="52.800000000000004" fill="#CDB8F7"></circle><circle cx="28.4" cy="534.8" r="41.800000000000004" fill="#CDB8F7"></circle><circle cx="172.4" cy="534.8" r="41.800000000000004" fill="#CDB8F7"></circle><circle cx="52.4" cy="430.8" r="39.6" fill="#CDB8F7"></circle><circle cx="148.4" cy="430.8" r="39.6" fill="#CDB8F7"></circle><circle cx="100.4" cy="382.8" r="35.2" fill="#CDB8F7"></circle><path d="M93.1626484746612 502.2237768698861 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M31.62990313727532 540.0282160266912 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M171.94822413781407 548.2392896735524 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M36.655965592790615 448.2082005293038 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M131.99986107014354 446.1420791425468 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M85.0353735543878 388.5399643736282 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M0.38461405256044756 497.15185949081706 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M182.76166275678867 480.2506910089964 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M102.87786311697886 588.5358503887961 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M1478.1 760 C1481.5 658.0 1483.2 590.0 1464.5 505.0 L1452.6 513.5 C1478.1 590.0 1500.2 658.0 1503.6 760 Z" fill="#B98455" stroke="#18264A" stroke-width="3" stroke-linejoin="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#B98455" stroke-width="11.9" stroke-linecap="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#18264A" stroke-width="17.9" stroke-linecap="round" opacity="0"></path><g><circle cx="1490.0" cy="479.5" r="105.0" fill="#18264A"></circle><circle cx="1413.5" cy="522.0" r="83.75" fill="#18264A"></circle><circle cx="1566.5" cy="522.0" r="83.75" fill="#18264A"></circle><circle cx="1439.0" cy="411.5" r="79.5" fill="#18264A"></circle><circle cx="1541.0" cy="411.5" r="79.5" fill="#18264A"></circle><circle cx="1490.0" cy="360.5" r="71.0" fill="#18264A"></circle><circle cx="1388.0" cy="454.0" r="62.5" fill="#18264A"></circle><circle cx="1592.0" cy="454.0" r="62.5" fill="#18264A"></circle><circle cx="1490.0" cy="547.5" r="79.5" fill="#18264A"></circle><circle cx="1490.0" cy="479.5" r="102.0" fill="#B89AF2"></circle><circle cx="1413.5" cy="522.0" r="80.75" fill="#B89AF2"></circle><circle cx="1566.5" cy="522.0" r="80.75" fill="#B89AF2"></circle><circle cx="1439.0" cy="411.5" r="76.5" fill="#B89AF2"></circle><circle cx="1541.0" cy="411.5" r="76.5" fill="#B89AF2"></circle><circle cx="1490.0" cy="360.5" r="68.0" fill="#B89AF2"></circle><circle cx="1388.0" cy="454.0" r="59.5" fill="#B89AF2"></circle><circle cx="1592.0" cy="454.0" r="59.5" fill="#B89AF2"></circle><circle cx="1490.0" cy="547.5" r="76.5" fill="#B89AF2"></circle><circle cx="1479.8" cy="467.6" r="56.1" fill="#CDB8F7"></circle><circle cx="1403.3" cy="510.1" r="44.4125" fill="#CDB8F7"></circle><circle cx="1556.3" cy="510.1" r="44.4125" fill="#CDB8F7"></circle><circle cx="1428.8" cy="399.6" r="42.075" fill="#CDB8F7"></circle><circle cx="1530.8" cy="399.6" r="42.075" fill="#CDB8F7"></circle><circle cx="1479.8" cy="348.6" r="37.400000000000006" fill="#CDB8F7"></circle><path d="M1480.721500252995 482.8012441208607 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1417.7926735901592 514.8858347483782 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1566.787927607655 522.1158762683674 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1415.0046728341529 406.50431908283144 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1522.5883820194656 427.27975918382094 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1467.2446969174139 369.3026048689584 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1380.82305794349 456.5788268960905 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1581.7233118341248 447.36797200545635 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path><path d="M1463.1264397788518 545.1272717063749 q11.9 -13.6 23.8 0" fill="none" stroke="#18264A" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700 V900 H0Z" fill="#A6E3BF"></path><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700" fill="none" stroke="#7FC9A0" stroke-width="2"></path><path d="M1081.2346861456517 817.7249612653694 l3 -11.1079064178086 M1086.7886393545562 817.7249612653694 l1 -14.810541890411466 M1093.2682514316111 817.7249612653694 l4 -10.182247549657882" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M470.99041279395715 867.2412300055363 l3 -12.955173281901942 M477.4679994349081 867.2412300055363 l1 -17.273564375869256 M485.0251838493509 867.2412300055363 l4 -11.875575508410114" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M382.473788343248 837.5472008849206 l3 -12.120943218294968 M388.5342599523955 837.5472008849206 l1 -16.16125762439329 M395.60481016306755 837.5472008849206 l4 -11.110864616770387" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1392.8985920698376 858.4751140742944 l3 -10.982101271472896 M1398.389642705574 858.4751140742944 l1 -14.642801695297194 M1404.7958684472667 858.4751140742944 l4 -10.066926165516822" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.5417629584188 775.9388800644199 l3 -11.60698954456909 M1566.3452577307032 775.9388800644199 l1 -15.475986059425454 M1573.116001631702 775.9388800644199 l4 -10.639740415855" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1203.4608053828765 780.5179121791681 l3 -11.947022882283868 M1209.4343168240184 780.5179121791681 l1 -15.929363843045156 M1216.4034135053505 780.5179121791681 l4 -10.951437642093545" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M53.88498450401926 850.2091406321433 l3 -13.269940157821503 M60.519954582930005 850.2091406321433 l1 -17.693253543762005 M68.26075300832588 850.2091406321433 l4 -12.164111811336378" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M493.6940369502188 853.864874446944 l3 -12.452975410104088 M499.9205246552708 853.864874446944 l1 -16.603967213472117 M507.18476031116484 853.864874446944 l4 -11.41522745926208" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.0313341403235 887.5319478395716 l3 -11.875672019614294 M1341.9691701501306 887.5319478395716 l1 -15.834229359485725 M1348.8966454949054 887.5319478395716 l4 -10.886032684646436" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1053.998754291305 768.1903727256247 l3 -12.967161702261233 M1060.4823351424354 768.1903727256247 l1 -17.28954893634831 M1068.0465128020878 768.1903727256247 l4 -11.886564893739465" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1307.4451259597142 798.4203968327101 l3 -11.451798923744212 M1313.1710254215864 798.4203968327101 l1 -15.26906523165895 M1319.8512414604372 798.4203968327101 l4 -10.497482346765528" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1061.9669204985419 763.0459952875044 l3 -11.816137374238878 M1067.8749891856614 763.0459952875044 l1 -15.754849832318502 M1074.7677359873007 763.0459952875044 l4 -10.83145925971897" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M262.28875210861105 775.8079322550338 l3 -9.882981212790291 M267.2302427150062 775.8079322550338 l1 -13.177308283720388 M272.9953150891339 775.8079322550338 l4 -9.059399445057766" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1221.9804140882031 777.4609299725224 l3 -10.78855120174519 M1227.3746896890757 777.4609299725224 l1 -14.384734935660251 M1233.6680112234271 777.4609299725224 l4 -9.889505268266422" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M120.77187421096087 820.6402991281597 l3 -12.237311563891378 M126.89052999290656 820.6402991281597 l1 -16.31641541852184 M134.02896173850988 820.6402991281597 l4 -11.217535600233765" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1404.249372003385 870.6027781078251 l3 -13.747125454552872 M1411.1229347306612 870.6027781078251 l1 -18.329500606070496 M1419.142091245817 870.6027781078251 l4 -12.601531666673466" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M437.92563549317424 816.0650298235793 l3 -11.3221015935918 M443.58668628997015 816.0650298235793 l1 -15.096135458122399 M450.1912455528987 816.0650298235793 l4 -10.37859312745915" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1407.8255766186155 889.2937125351389 l3 -10.324420347797323 M1412.9877867925143 889.2937125351389 l1 -13.765893797063098 M1419.0103653287292 889.2937125351389 l4 -9.46405198548088" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M274.80169011681375 791.3141770206373 l3 -10.720013201668133 M280.1616967176478 791.3141770206373 l1 -14.29335093555751 M286.41503775195423 791.3141770206373 l4 -9.826678768195789" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M412.6539620740596 760.5526364569836 l3 -11.610943205401576 M418.4594336767604 760.5526364569836 l1 -15.4812576072021 M425.23248387991134 760.5526364569836 l4 -10.643364604951444" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1516.907108254326 853.216643713357 l3 -12.074358878739737 M1522.944287693696 853.216643713357 l1 -16.09914517165298 M1529.9876637062941 853.216643713357 l4 -11.068162305511425" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M77.49272678780487 881.4369563578235 l3 -13.343853555389149 M84.16465356549945 881.4369563578235 l1 -17.791804740518867 M91.94856813947645 881.4369563578235 l4 -12.231865759106721" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1391.5654821131104 867.7128713615364 l3 -11.483418753078091 M1397.3071914896493 867.7128713615364 l1 -15.31122500410412 M1404.005852428945 867.7128713615364 l4 -10.526467190321583" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M629.9364051022425 773.9775076508938 l3 -12.644589915291403 M636.2587000598882 773.9775076508938 l1 -16.859453220388538 M643.6347108438082 773.9775076508938 l4 -11.59087408901712" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M92.5284723964724 769.0919281388084 l3 -10.60206329014159 M97.82950404154319 769.0919281388084 l1 -14.136084386855453 M104.01404096079246 769.0919281388084 l4 -9.718558015963124" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M253.11685850290698 805.9072430513663 l3 -9.852362898673281 M258.0430399522436 805.9072430513663 l1 -13.13648386489771 M263.79025164313634 805.9072430513663 l4 -9.031332657117176" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M-6.351434935501701 780.4207658577228 l3 -10.087028966508464 M-1.3079204522474692 780.4207658577228 l1 -13.449371955344619 M4.576179778215802 780.4207658577228 l4 -9.246443219299426" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M572.5780116477174 763.4426196999297 l3 -13.796795411394333 M579.4764093534145 763.4426196999297 l1 -18.395727215192444 M587.5245400100613 763.4426196999297 l4 -12.647062460444806" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M975.3031556405833 780.0543155196704 l3 -10.810837231473972 M980.7085742563204 780.0543155196704 l1 -14.414449641965295 M987.0148959746801 780.0543155196704 l4 -9.90993412885114" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M549.0301785474834 809.1620643363182 l3 -10.189642707658535 M554.1249999013127 809.1620643363182 l1 -13.586190276878048 M560.0689581474469 809.1620643363182 l4 -9.340505815353659" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1350.4079161060722 894.0688674301364 l3 -11.836749403967682 M1356.326290808056 894.0688674301364 l1 -15.782332538623576 M1363.2310612937038 894.0688674301364 l4 -10.850353620303709" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M767.4084498924369 771.5944293100823 l3 -10.09050056039121 M772.4537001726325 771.5944293100823 l1 -13.454000747188278 M778.3398254995274 771.5944293100823 l4 -9.24962551369194" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M539.165003978814 795.7421803818193 l3 -13.57850581498349 M545.9542568863056 795.7421803818193 l1 -18.104674419977986 M553.875051945046 795.7421803818193 l4 -12.446963663734865" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M248.85862300909136 763.1179223411085 l3 -14.164730749798569 M255.94098838399063 763.1179223411085 l1 -18.886307666398093 M264.2037479880398 763.1179223411085 l4 -12.98433652064869" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M837.0736803045769 779.7913427513772 l3 -12.207227644234148 M843.1772941266939 779.7913427513772 l1 -16.27630352564553 M850.2981769191639 779.7913427513772 l4 -11.189958673881303" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M33.73678229876893 831.2947745266714 l3 -14.29680596505107 M40.88518528129446 831.2947745266714 l1 -19.062407953401426 M49.224988760907586 831.2947745266714 l4 -13.10540546796348" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1374.0844798323362 853.9865660975532 l3 -10.853352946700937 M1379.5111563056867 853.9865660975532 l1 -14.471137262267916 M1385.842278857929 853.9865660975532 l4 -9.948906867809193" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M577.8494655109996 782.5506746621354 l3 -13.30530196032975 M584.5021164911645 782.5506746621354 l1 -17.740402613773 M592.2635426346902 782.5506746621354 l4 -12.196526796968937" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M518.4671560867444 790.11062586893 l3 -13.495253984513255 M525.2147830790009 790.11062586893 l1 -17.993671979351006 M533.087014569967 790.11062586893 l4 -12.370649485803817" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1566.902229474111 875.1048878307992 l3 -13.469177206971203 M1573.6368180775967 875.1048878307992 l1 -17.95890294262827 M1581.4938381149966 875.1048878307992 l4 -12.346745773056936" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1302.207142952496 859.8828577507214 l3 -10.688349552151607 M1307.5513177285718 859.8828577507214 l1 -14.251132736202143 M1313.7861883006603 859.8828577507214 l4 -9.797653756138974" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M39.07410186122774 763.7715051819787 l3 -10.941208987435344 M44.54470635494541 763.7715051819787 l1 -14.588278649913791 M50.92707826428269 763.7715051819787 l4 -10.029441571815731" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M405.21813298411826 853.4904621295167 l3 -14.191272366438422 M412.31376916733745 853.4904621295167 l1 -18.921696488584562 M420.5920113810932 853.4904621295167 l4 -13.008666335901886" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1573.2940582914182 888.92508522838 l3 -11.350252249736958 M1578.9691844162867 888.92508522838 l1 -15.133669666315942 M1585.5901648953 888.92508522838 l4 -10.40439789559221" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M345.71025707103814 790.6241866086483 l3 -10.544189584412724 M350.9823518632445 790.6241866086483 l1 -14.058919445883632 M357.1331291208186 790.6241866086483 l4 -9.665507119044996" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M317.7163945607276 844.2489636541054 l3 -13.921480021843749 M324.6771345716495 844.2489636541054 l1 -18.561973362458332 M332.79799791772507 844.2489636541054 l4 -12.761356686690103" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.2073139097724 824.7289125453077 l3 -12.734294605636842 M1342.574461212591 824.7289125453077 l1 -16.979059474182456 M1350.0027997325458 824.7289125453077 l4 -11.673103388500438" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1270.9161176788007 771.4450956708013 l3 -12.770811120983492 M1277.3015232392922 771.4450956708013 l1 -17.027748161311322 M1284.751163059866 771.4450956708013 l4 -11.706576860901535" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1446.842970611299 865.6108893532421 l3 -13.2006742071862 M1453.4433077148922 865.6108893532421 l1 -17.600898942914935 M1461.1437010024176 865.6108893532421 l4 -12.100618023254018" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M755.9271579711354 784.1004319755724 l3 -13.387850068897327 M762.6210830055842 784.1004319755724 l1 -17.85046675852977 M770.4306622124409 784.1004319755724 l4 -12.272195896489217" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M522.518216458633 868.1111818010532 l3 -14.263954987114358 M529.6501939521901 868.1111818010532 l1 -19.01860664948581 M537.9708343613402 868.1111818010532 l4 -13.075292071521496" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1507.9311986319187 857.8478198606191 l3 -10.416017567865099 M1513.1392074158512 857.8478198606191 l1 -13.888023423820131 M1519.2152176637726 857.8478198606191 l4 -9.548016103876341" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M193.96586097023658 780.4053445515011 l3 -13.943290059519548 M200.93750599999635 780.4053445515011 l1 -18.59105341269273 M209.0710918680494 780.4053445515011 l4 -12.781349221226252" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1281.3583377202326 779.733531680423 l3 -13.567250296921857 M1288.1419628686936 779.733531680423 l1 -18.089667062562476 M1296.0561922085647 779.733531680423 l4 -12.436646105511702" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.9682054763448 848.7312195193626 l3 -11.281956058356014 M1566.6091835055227 848.7312195193626 l1 -15.04260807780802 M1573.1903245395638 848.7312195193626 l4 -10.341793053493014" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M871.4104929767472 777.6828200212758 l3 -9.668366103149307 M876.2446760283218 777.6828200212758 l1 -12.891154804199076 M881.8845562551588 777.6828200212758 l4 -8.862668927886865" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1545.339224229706 847.7060804059671 l3 -12.127589026075468 M1551.4030187427438 847.7060804059671 l1 -16.170118701433957 M1558.477445674621 847.7060804059671 l4 -11.116956607235846" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1484.6101107223167 818.5642739622606 l3 -13.784366054349139 M1491.5022937494912 818.5642739622606 l1 -18.379154739132186 M1499.5431739478615 818.5642739622606 l4 -12.635668883153379" stroke="#6DB88E" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M90 827.2671849415034 v19.984758589134437" stroke="#5DA34A" stroke-width="2.4"></path><path d="M90 839.9847585891345 q-9.08398117687929 -4 -10.900777412255149 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="90.0" cy="811.8244169408086" r="5.450388706127574" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="97.77544154295622" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="94.80548715108486" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="85.19451284891514" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="82.22455845704378" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="90" cy="820" r="3.633592470751716" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M130 819.9031199664086 v21.733579907623444" stroke="#5DA34A" stroke-width="2.4"></path><path d="M130 833.7335799076235 q-9.878899958010656 -4 -11.854679949612787 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="130.0" cy="803.1089900377904" r="5.927339974806394" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="138.45585296100455" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="135.22600453377225" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="124.77399546622775" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="121.54414703899545" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="130" cy="812" r="3.9515599832042625" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M380 809.0328314826447 v24.840286577273048" stroke="#5DA34A" stroke-width="2.4"></path><path d="M380 824.840286577273 q-11.291039353305932 -4 -13.549247223967118 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="380.0" cy="789.8380645820247" r="6.774623611983559" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="389.66457489743595" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="385.97303577343445" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="374.02696422656555" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="370.33542510256405" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="380" cy="800" r="4.516415741322373" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M420 815.8224755086485 v21.51180764878339" stroke="#5DA34A" stroke-width="2.4"></path><path d="M420 829.5118076487834 q-9.77809438581063 -4 -11.733713262972756 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="420.0" cy="799.1997150527704" r="5.866856631486378" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="428.3695683443168" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="425.17267770795297" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="414.82732229204703" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="411.6304316556832" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="420" cy="808" r="3.9112377543242522" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M260 879.2020679914547 v25.305686976500496" stroke="#5DA34A" stroke-width="2.4"></path><path d="M260 895.3056869765005 q-11.502584989318407 -4 -13.803101987182089 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="260.0" cy="859.6476735096135" r="6.901550993591044" fill="#FFFFFF" stroke="#18264A" stroke-width="1.3"></circle><circle cx="269.84564756749705" cy="866.8009551831526" r="6.901550993591044" fill="#FFFFFF" stroke="#18264A" stroke-width="1.3"></circle><circle cx="266.0849448379659" cy="878.3752080620407" r="6.901550993591044" fill="#FFFFFF" stroke="#18264A" stroke-width="1.3"></circle><circle cx="253.9150551620341" cy="878.3752080620407" r="6.901550993591044" fill="#FFFFFF" stroke="#18264A" stroke-width="1.3"></circle><circle cx="250.15435243250292" cy="866.8009551831526" r="6.901550993591044" fill="#FFFFFF" stroke="#18264A" stroke-width="1.3"></circle><circle cx="260" cy="870" r="4.601033995727363" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M300 871.3840409351574 v25.80611257168267" stroke="#5DA34A" stroke-width="2.4"></path><path d="M300 887.8061125716827 q-11.73005116894667 -4 -14.076061402736002 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="300.0" cy="851.442953947948" r="7.038030701368001" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="310.0403474406321" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="306.20527597716864" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="293.79472402283136" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="289.9596525593679" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="300" cy="862" r="4.692020467578668" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M1240 824.3544896028905 v25.7248464079489" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1240 840.7248464079489 q-11.693112003613136 -4 -14.031734404335761 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1240.0" cy="804.4761991967482" r="7.015867202167881" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1250.0087293301249" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1246.1857349102152" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1233.8142650897848" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1229.9912706698751" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1240" cy="815" r="4.677244801445254" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M1280 829.1561128778034 v25.179310413959314" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1280 845.1793104139593 q-11.445141097254234 -4 -13.734169316705081 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1280.0" cy="809.6993730124711" r="6.867084658352541" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1289.796478418415" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1286.0545566326352" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1273.9454433673648" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1270.203521581585" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1280" cy="820" r="4.578056438901694" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M1450 868.2095078497017 v22.57614658667983" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1450 882.5761465866798 q-10.261884812127196 -4 -12.314261774552634 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1450.0" cy="850.7643036690855" r="6.157130887276317" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1458.7836691780394" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1455.4286060979632" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1444.5713939020368" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1441.2163308219606" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1450" cy="860" r="4.104753924850878" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M1500 857.5138318216531 v20.66303750954602" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1500 870.663037509546 q-9.392289777066372 -4 -11.270747732479645 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1500.0" cy="841.5469392006403" r="5.6353738662398225" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1508.0393385558702" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1504.9685844745952" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1495.0314155254048" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1491.9606614441298" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1500" cy="850" r="3.7569159108265486" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M1420 808.4564158054092 v23.255143464875296" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1420 823.2551434648753 q-10.570519756761499 -4 -12.684623708113797 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1420.0" cy="790.4865322189147" r="6.342311854056899" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1429.0478455257653" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1425.5918760598815" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1414.4081239401185" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1410.9521544742347" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="1420" cy="800" r="4.228207902704599" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M700 889.2947334368251 v25.560516951269094" stroke="#5DA34A" stroke-width="2.4"></path><path d="M700 905.560516951269 q-11.618416796031406 -4 -13.942100155237686 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="700.0" cy="869.5434248835718" r="6.971050077618843" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="709.9447939026088" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="706.146220642925" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="693.853779357075" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="690.0552060973912" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="700" cy="880" r="4.647366718412562" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M980 893.6605311334837 v23.816460617079994" stroke="#5DA34A" stroke-width="2.4"></path><path d="M980 908.81646061708 q-10.825663916854541 -4 -12.99079670022545 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="980.0" cy="875.2569024748309" r="6.495398350112725" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="989.2662363902112" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="985.7268490369416" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="974.2731509630584" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="970.7337636097888" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#18264A" stroke-width="1.3"></circle><circle cx="980" cy="885" r="4.330265566741817" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M600 800 L1000 800 L1080 892 L520 892 Z" fill="url(#jginglilac)" stroke="#18264A" stroke-width="2.5" stroke-linejoin="round"></path><path d="M680 830 L800 838 L800 872 L668 866 Z" fill="#FFFFFF" stroke="#18264A" stroke-width="2.2" stroke-linejoin="round"></path><path d="M800 838 L920 830 L932 866 L800 872 Z" fill="#FFFFFF" stroke="#18264A" stroke-width="2.2" stroke-linejoin="round"></path><path d="M735 852.0 v16.5" stroke="#5DA34A" stroke-width="2.4"></path><path d="M735 862.5 q-7.5 -4 -9.0 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="735.0" cy="839.25" r="4.5" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="741.4196314849922" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="738.9675504529741" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="731.0324495470259" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="728.5803685150078" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#18264A" stroke-width="1.3"></circle><circle cx="735" cy="846" r="3.0" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><path d="M840 862 a28 22 0 0 1 56 0" fill="none" stroke="#FC8A6E" stroke-width="3"></path><path d="M846 862 a22 16 0 0 1 44 0" fill="none" stroke="#FFD447" stroke-width="3"></path><path d="M852 862 a16 11 0 0 1 32 0" fill="none" stroke="#55C9D0" stroke-width="3"></path><circle cx="905" cy="844" r="6" fill="#FFD447" stroke="#18264A" stroke-width="1.2"></circle><g transform="translate(620 880) rotate(-12)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FC644E" stroke="#18264A" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FC644E" stroke="#18264A" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(960 878) rotate(14)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#B89AF2" stroke="#18264A" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#B89AF2" stroke="#18264A" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(720 884) rotate(6)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FFD447" stroke="#18264A" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FFD447" stroke="#18264A" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(1010 860) rotate(-20)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#55C9D0" stroke="#18264A" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#55C9D0" stroke="#18264A" stroke-width="1.6" stroke-linejoin="round"></path></g></svg>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/scenes/Morning.astro", void 0);
// src/components/scenes/Day.astro
var $$Day = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" class="scene scene--day"><defs><linearGradient id="jsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8EEF4"></stop><stop offset="0.55" stop-color="#C9F1EC"></stop><stop offset="0.78" stop-color="#FFF4DC"></stop></linearGradient><pattern id="jging" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#FDE3D6"></rect><rect width="14" height="28" fill="#F8C9B6" opacity=".55"></rect><rect width="28" height="14" fill="#F8C9B6" opacity=".55"></rect></pattern></defs><rect width="1600" height="900" fill="url(#jsky)"></rect><g fill="#FFFFFF"><circle cx="40.0" cy="170.0" r="78.0"></circle><circle cx="111.5" cy="133.6" r="91.0"></circle><circle cx="196.0" cy="157.0" r="75.4"></circle><circle cx="261.0" cy="180.4" r="54.6"></circle><circle cx="-25.0" cy="185.6" r="52.0"></circle><rect x="-77.0" y="180.4" width="390.0" height="57.2" rx="28.6"></rect></g><g fill="#FFFFFF"><circle cx="1330.0" cy="190.0" r="75.0"></circle><circle cx="1398.75" cy="155.0" r="87.5"></circle><circle cx="1480.0" cy="177.5" r="72.5"></circle><circle cx="1542.5" cy="200.0" r="52.5"></circle><circle cx="1267.5" cy="205.0" r="50.0"></circle><rect x="1217.5" y="200.0" width="375.0" height="55.0" rx="27.5"></rect></g><g fill="#FFFFFF"><circle cx="560.0" cy="120.0" r="33.0"></circle><circle cx="590.25" cy="104.6" r="38.5"></circle><circle cx="626.0" cy="114.5" r="31.900000000000002"></circle><circle cx="653.5" cy="124.4" r="23.1"></circle><circle cx="532.5" cy="126.6" r="22.0"></circle><rect x="510.5" y="124.4" width="165.0" height="24.200000000000003" rx="12.100000000000001"></rect></g><path d="M0 700 C200 640 420 650 600 690 S1000 700 1200 660 S1500 640 1600 660 V900 H0Z" fill="#D7EA8A" stroke="#2E4F4C" stroke-width="2" opacity="0.95"></path><circle cx="260.0" cy="712.0" r="31.4" fill="#2E4F4C"></circle><circle cx="294.0" cy="703.5" r="36.5" fill="#2E4F4C"></circle><circle cx="332.25" cy="712.0" r="29.7" fill="#2E4F4C"></circle><circle cx="362.0" cy="718.8" r="24.599999999999998" fill="#2E4F4C"></circle><circle cx="231.1" cy="718.8" r="24.599999999999998" fill="#2E4F4C"></circle><circle cx="260.0" cy="712.0" r="28.9" fill="#7FC69A"></circle><circle cx="294.0" cy="703.5" r="34.0" fill="#7FC69A"></circle><circle cx="332.25" cy="712.0" r="27.2" fill="#7FC69A"></circle><circle cx="362.0" cy="718.8" r="22.099999999999998" fill="#7FC69A"></circle><circle cx="231.1" cy="718.8" r="22.099999999999998" fill="#7FC69A"></circle><circle cx="1290.0" cy="700.0" r="31.4" fill="#2E4F4C"></circle><circle cx="1324.0" cy="691.5" r="36.5" fill="#2E4F4C"></circle><circle cx="1362.25" cy="700.0" r="29.7" fill="#2E4F4C"></circle><circle cx="1392.0" cy="706.8" r="24.599999999999998" fill="#2E4F4C"></circle><circle cx="1261.1" cy="706.8" r="24.599999999999998" fill="#2E4F4C"></circle><circle cx="1290.0" cy="700.0" r="28.9" fill="#7FC69A"></circle><circle cx="1324.0" cy="691.5" r="34.0" fill="#7FC69A"></circle><circle cx="1362.25" cy="700.0" r="27.2" fill="#7FC69A"></circle><circle cx="1392.0" cy="706.8" r="22.099999999999998" fill="#7FC69A"></circle><circle cx="1261.1" cy="706.8" r="22.099999999999998" fill="#7FC69A"></circle><circle cx="470.0" cy="722.0" r="21.200000000000003" fill="#2E4F4C"></circle><circle cx="492.0" cy="716.5" r="24.5" fill="#2E4F4C"></circle><circle cx="516.75" cy="722.0" r="20.1" fill="#2E4F4C"></circle><circle cx="536.0" cy="726.4" r="16.8" fill="#2E4F4C"></circle><circle cx="451.3" cy="726.4" r="16.8" fill="#2E4F4C"></circle><circle cx="470.0" cy="722.0" r="18.700000000000003" fill="#8ACF9E"></circle><circle cx="492.0" cy="716.5" r="22.0" fill="#8ACF9E"></circle><circle cx="516.75" cy="722.0" r="17.6" fill="#8ACF9E"></circle><circle cx="536.0" cy="726.4" r="14.3" fill="#8ACF9E"></circle><circle cx="451.3" cy="726.4" r="14.3" fill="#8ACF9E"></circle><circle cx="1120.0" cy="716.0" r="21.200000000000003" fill="#2E4F4C"></circle><circle cx="1142.0" cy="710.5" r="24.5" fill="#2E4F4C"></circle><circle cx="1166.75" cy="716.0" r="20.1" fill="#2E4F4C"></circle><circle cx="1186.0" cy="720.4" r="16.8" fill="#2E4F4C"></circle><circle cx="1101.3" cy="720.4" r="16.8" fill="#2E4F4C"></circle><circle cx="1120.0" cy="716.0" r="18.700000000000003" fill="#8ACF9E"></circle><circle cx="1142.0" cy="710.5" r="22.0" fill="#8ACF9E"></circle><circle cx="1166.75" cy="716.0" r="17.6" fill="#8ACF9E"></circle><circle cx="1186.0" cy="720.4" r="14.3" fill="#8ACF9E"></circle><circle cx="1101.3" cy="720.4" r="14.3" fill="#8ACF9E"></circle><path d="M98.8 770 C102.0 674.0 103.6 610.0 134.0 530.0 L145.2 538.0 C121.2 610.0 119.6 674.0 122.8 770 Z" fill="#B98455" stroke="#2E4F4C" stroke-width="3" stroke-linejoin="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#B98455" stroke-width="11.200000000000001" stroke-linecap="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#2E4F4C" stroke-width="17.200000000000003" stroke-linecap="round" opacity="0"></path><g><circle cx="110.0" cy="506.0" r="99.0" fill="#2E4F4C"></circle><circle cx="38.0" cy="546.0" r="79.0" fill="#2E4F4C"></circle><circle cx="182.0" cy="546.0" r="79.0" fill="#2E4F4C"></circle><circle cx="62.0" cy="442.0" r="75.0" fill="#2E4F4C"></circle><circle cx="158.0" cy="442.0" r="75.0" fill="#2E4F4C"></circle><circle cx="110.0" cy="394.0" r="67.0" fill="#2E4F4C"></circle><circle cx="14.0" cy="482.0" r="59.0" fill="#2E4F4C"></circle><circle cx="206.0" cy="482.0" r="59.0" fill="#2E4F4C"></circle><circle cx="110.0" cy="570.0" r="75.0" fill="#2E4F4C"></circle><circle cx="110.0" cy="506.0" r="96.0" fill="#74C8A6"></circle><circle cx="38.0" cy="546.0" r="76.0" fill="#74C8A6"></circle><circle cx="182.0" cy="546.0" r="76.0" fill="#74C8A6"></circle><circle cx="62.0" cy="442.0" r="72.0" fill="#74C8A6"></circle><circle cx="158.0" cy="442.0" r="72.0" fill="#74C8A6"></circle><circle cx="110.0" cy="394.0" r="64.0" fill="#74C8A6"></circle><circle cx="14.0" cy="482.0" r="56.0" fill="#74C8A6"></circle><circle cx="206.0" cy="482.0" r="56.0" fill="#74C8A6"></circle><circle cx="110.0" cy="570.0" r="72.0" fill="#74C8A6"></circle><circle cx="100.4" cy="494.8" r="52.800000000000004" fill="#8ED6B4"></circle><circle cx="28.4" cy="534.8" r="41.800000000000004" fill="#8ED6B4"></circle><circle cx="172.4" cy="534.8" r="41.800000000000004" fill="#8ED6B4"></circle><circle cx="52.4" cy="430.8" r="39.6" fill="#8ED6B4"></circle><circle cx="148.4" cy="430.8" r="39.6" fill="#8ED6B4"></circle><circle cx="100.4" cy="382.8" r="35.2" fill="#8ED6B4"></circle><path d="M93.1626484746612 502.2237768698861 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M31.62990313727532 540.0282160266912 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M171.94822413781407 548.2392896735524 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M36.655965592790615 448.2082005293038 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M131.99986107014354 446.1420791425468 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M85.0353735543878 388.5399643736282 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M0.38461405256044756 497.15185949081706 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M182.76166275678867 480.2506910089964 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M102.87786311697886 588.5358503887961 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M1478.1 760 C1481.5 658.0 1483.2 590.0 1464.5 505.0 L1452.6 513.5 C1478.1 590.0 1500.2 658.0 1503.6 760 Z" fill="#B98455" stroke="#2E4F4C" stroke-width="3" stroke-linejoin="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#B98455" stroke-width="11.9" stroke-linecap="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#2E4F4C" stroke-width="17.9" stroke-linecap="round" opacity="0"></path><g><circle cx="1490.0" cy="479.5" r="105.0" fill="#2E4F4C"></circle><circle cx="1413.5" cy="522.0" r="83.75" fill="#2E4F4C"></circle><circle cx="1566.5" cy="522.0" r="83.75" fill="#2E4F4C"></circle><circle cx="1439.0" cy="411.5" r="79.5" fill="#2E4F4C"></circle><circle cx="1541.0" cy="411.5" r="79.5" fill="#2E4F4C"></circle><circle cx="1490.0" cy="360.5" r="71.0" fill="#2E4F4C"></circle><circle cx="1388.0" cy="454.0" r="62.5" fill="#2E4F4C"></circle><circle cx="1592.0" cy="454.0" r="62.5" fill="#2E4F4C"></circle><circle cx="1490.0" cy="547.5" r="79.5" fill="#2E4F4C"></circle><circle cx="1490.0" cy="479.5" r="102.0" fill="#74C8A6"></circle><circle cx="1413.5" cy="522.0" r="80.75" fill="#74C8A6"></circle><circle cx="1566.5" cy="522.0" r="80.75" fill="#74C8A6"></circle><circle cx="1439.0" cy="411.5" r="76.5" fill="#74C8A6"></circle><circle cx="1541.0" cy="411.5" r="76.5" fill="#74C8A6"></circle><circle cx="1490.0" cy="360.5" r="68.0" fill="#74C8A6"></circle><circle cx="1388.0" cy="454.0" r="59.5" fill="#74C8A6"></circle><circle cx="1592.0" cy="454.0" r="59.5" fill="#74C8A6"></circle><circle cx="1490.0" cy="547.5" r="76.5" fill="#74C8A6"></circle><circle cx="1479.8" cy="467.6" r="56.1" fill="#8ED6B4"></circle><circle cx="1403.3" cy="510.1" r="44.4125" fill="#8ED6B4"></circle><circle cx="1556.3" cy="510.1" r="44.4125" fill="#8ED6B4"></circle><circle cx="1428.8" cy="399.6" r="42.075" fill="#8ED6B4"></circle><circle cx="1530.8" cy="399.6" r="42.075" fill="#8ED6B4"></circle><circle cx="1479.8" cy="348.6" r="37.400000000000006" fill="#8ED6B4"></circle><path d="M1480.721500252995 482.8012441208607 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1417.7926735901592 514.8858347483782 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1566.787927607655 522.1158762683674 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1415.0046728341529 406.50431908283144 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1522.5883820194656 427.27975918382094 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1467.2446969174139 369.3026048689584 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1380.82305794349 456.5788268960905 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1581.7233118341248 447.36797200545635 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path><path d="M1463.1264397788518 545.1272717063749 q11.9 -13.6 23.8 0" fill="none" stroke="#2E4F4C" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700 V900 H0Z" fill="#C7DE5F"></path><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700" fill="none" stroke="#9BB843" stroke-width="2"></path><path d="M1081.2346861456517 817.7249612653694 l3 -11.1079064178086 M1086.7886393545562 817.7249612653694 l1 -14.810541890411466 M1093.2682514316111 817.7249612653694 l4 -10.182247549657882" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M470.99041279395715 867.2412300055363 l3 -12.955173281901942 M477.4679994349081 867.2412300055363 l1 -17.273564375869256 M485.0251838493509 867.2412300055363 l4 -11.875575508410114" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M382.473788343248 837.5472008849206 l3 -12.120943218294968 M388.5342599523955 837.5472008849206 l1 -16.16125762439329 M395.60481016306755 837.5472008849206 l4 -11.110864616770387" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1392.8985920698376 858.4751140742944 l3 -10.982101271472896 M1398.389642705574 858.4751140742944 l1 -14.642801695297194 M1404.7958684472667 858.4751140742944 l4 -10.066926165516822" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.5417629584188 775.9388800644199 l3 -11.60698954456909 M1566.3452577307032 775.9388800644199 l1 -15.475986059425454 M1573.116001631702 775.9388800644199 l4 -10.639740415855" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1203.4608053828765 780.5179121791681 l3 -11.947022882283868 M1209.4343168240184 780.5179121791681 l1 -15.929363843045156 M1216.4034135053505 780.5179121791681 l4 -10.951437642093545" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M53.88498450401926 850.2091406321433 l3 -13.269940157821503 M60.519954582930005 850.2091406321433 l1 -17.693253543762005 M68.26075300832588 850.2091406321433 l4 -12.164111811336378" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M493.6940369502188 853.864874446944 l3 -12.452975410104088 M499.9205246552708 853.864874446944 l1 -16.603967213472117 M507.18476031116484 853.864874446944 l4 -11.41522745926208" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.0313341403235 887.5319478395716 l3 -11.875672019614294 M1341.9691701501306 887.5319478395716 l1 -15.834229359485725 M1348.8966454949054 887.5319478395716 l4 -10.886032684646436" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1053.998754291305 768.1903727256247 l3 -12.967161702261233 M1060.4823351424354 768.1903727256247 l1 -17.28954893634831 M1068.0465128020878 768.1903727256247 l4 -11.886564893739465" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1307.4451259597142 798.4203968327101 l3 -11.451798923744212 M1313.1710254215864 798.4203968327101 l1 -15.26906523165895 M1319.8512414604372 798.4203968327101 l4 -10.497482346765528" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1061.9669204985419 763.0459952875044 l3 -11.816137374238878 M1067.8749891856614 763.0459952875044 l1 -15.754849832318502 M1074.7677359873007 763.0459952875044 l4 -10.83145925971897" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M262.28875210861105 775.8079322550338 l3 -9.882981212790291 M267.2302427150062 775.8079322550338 l1 -13.177308283720388 M272.9953150891339 775.8079322550338 l4 -9.059399445057766" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1221.9804140882031 777.4609299725224 l3 -10.78855120174519 M1227.3746896890757 777.4609299725224 l1 -14.384734935660251 M1233.6680112234271 777.4609299725224 l4 -9.889505268266422" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M120.77187421096087 820.6402991281597 l3 -12.237311563891378 M126.89052999290656 820.6402991281597 l1 -16.31641541852184 M134.02896173850988 820.6402991281597 l4 -11.217535600233765" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1404.249372003385 870.6027781078251 l3 -13.747125454552872 M1411.1229347306612 870.6027781078251 l1 -18.329500606070496 M1419.142091245817 870.6027781078251 l4 -12.601531666673466" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M437.92563549317424 816.0650298235793 l3 -11.3221015935918 M443.58668628997015 816.0650298235793 l1 -15.096135458122399 M450.1912455528987 816.0650298235793 l4 -10.37859312745915" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1407.8255766186155 889.2937125351389 l3 -10.324420347797323 M1412.9877867925143 889.2937125351389 l1 -13.765893797063098 M1419.0103653287292 889.2937125351389 l4 -9.46405198548088" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M274.80169011681375 791.3141770206373 l3 -10.720013201668133 M280.1616967176478 791.3141770206373 l1 -14.29335093555751 M286.41503775195423 791.3141770206373 l4 -9.826678768195789" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M412.6539620740596 760.5526364569836 l3 -11.610943205401576 M418.4594336767604 760.5526364569836 l1 -15.4812576072021 M425.23248387991134 760.5526364569836 l4 -10.643364604951444" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1516.907108254326 853.216643713357 l3 -12.074358878739737 M1522.944287693696 853.216643713357 l1 -16.09914517165298 M1529.9876637062941 853.216643713357 l4 -11.068162305511425" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M77.49272678780487 881.4369563578235 l3 -13.343853555389149 M84.16465356549945 881.4369563578235 l1 -17.791804740518867 M91.94856813947645 881.4369563578235 l4 -12.231865759106721" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1391.5654821131104 867.7128713615364 l3 -11.483418753078091 M1397.3071914896493 867.7128713615364 l1 -15.31122500410412 M1404.005852428945 867.7128713615364 l4 -10.526467190321583" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M629.9364051022425 773.9775076508938 l3 -12.644589915291403 M636.2587000598882 773.9775076508938 l1 -16.859453220388538 M643.6347108438082 773.9775076508938 l4 -11.59087408901712" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M92.5284723964724 769.0919281388084 l3 -10.60206329014159 M97.82950404154319 769.0919281388084 l1 -14.136084386855453 M104.01404096079246 769.0919281388084 l4 -9.718558015963124" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M253.11685850290698 805.9072430513663 l3 -9.852362898673281 M258.0430399522436 805.9072430513663 l1 -13.13648386489771 M263.79025164313634 805.9072430513663 l4 -9.031332657117176" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M-6.351434935501701 780.4207658577228 l3 -10.087028966508464 M-1.3079204522474692 780.4207658577228 l1 -13.449371955344619 M4.576179778215802 780.4207658577228 l4 -9.246443219299426" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M572.5780116477174 763.4426196999297 l3 -13.796795411394333 M579.4764093534145 763.4426196999297 l1 -18.395727215192444 M587.5245400100613 763.4426196999297 l4 -12.647062460444806" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M975.3031556405833 780.0543155196704 l3 -10.810837231473972 M980.7085742563204 780.0543155196704 l1 -14.414449641965295 M987.0148959746801 780.0543155196704 l4 -9.90993412885114" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M549.0301785474834 809.1620643363182 l3 -10.189642707658535 M554.1249999013127 809.1620643363182 l1 -13.586190276878048 M560.0689581474469 809.1620643363182 l4 -9.340505815353659" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1350.4079161060722 894.0688674301364 l3 -11.836749403967682 M1356.326290808056 894.0688674301364 l1 -15.782332538623576 M1363.2310612937038 894.0688674301364 l4 -10.850353620303709" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M767.4084498924369 771.5944293100823 l3 -10.09050056039121 M772.4537001726325 771.5944293100823 l1 -13.454000747188278 M778.3398254995274 771.5944293100823 l4 -9.24962551369194" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M539.165003978814 795.7421803818193 l3 -13.57850581498349 M545.9542568863056 795.7421803818193 l1 -18.104674419977986 M553.875051945046 795.7421803818193 l4 -12.446963663734865" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M248.85862300909136 763.1179223411085 l3 -14.164730749798569 M255.94098838399063 763.1179223411085 l1 -18.886307666398093 M264.2037479880398 763.1179223411085 l4 -12.98433652064869" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M837.0736803045769 779.7913427513772 l3 -12.207227644234148 M843.1772941266939 779.7913427513772 l1 -16.27630352564553 M850.2981769191639 779.7913427513772 l4 -11.189958673881303" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M33.73678229876893 831.2947745266714 l3 -14.29680596505107 M40.88518528129446 831.2947745266714 l1 -19.062407953401426 M49.224988760907586 831.2947745266714 l4 -13.10540546796348" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1374.0844798323362 853.9865660975532 l3 -10.853352946700937 M1379.5111563056867 853.9865660975532 l1 -14.471137262267916 M1385.842278857929 853.9865660975532 l4 -9.948906867809193" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M577.8494655109996 782.5506746621354 l3 -13.30530196032975 M584.5021164911645 782.5506746621354 l1 -17.740402613773 M592.2635426346902 782.5506746621354 l4 -12.196526796968937" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M518.4671560867444 790.11062586893 l3 -13.495253984513255 M525.2147830790009 790.11062586893 l1 -17.993671979351006 M533.087014569967 790.11062586893 l4 -12.370649485803817" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1566.902229474111 875.1048878307992 l3 -13.469177206971203 M1573.6368180775967 875.1048878307992 l1 -17.95890294262827 M1581.4938381149966 875.1048878307992 l4 -12.346745773056936" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1302.207142952496 859.8828577507214 l3 -10.688349552151607 M1307.5513177285718 859.8828577507214 l1 -14.251132736202143 M1313.7861883006603 859.8828577507214 l4 -9.797653756138974" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M39.07410186122774 763.7715051819787 l3 -10.941208987435344 M44.54470635494541 763.7715051819787 l1 -14.588278649913791 M50.92707826428269 763.7715051819787 l4 -10.029441571815731" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M405.21813298411826 853.4904621295167 l3 -14.191272366438422 M412.31376916733745 853.4904621295167 l1 -18.921696488584562 M420.5920113810932 853.4904621295167 l4 -13.008666335901886" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1573.2940582914182 888.92508522838 l3 -11.350252249736958 M1578.9691844162867 888.92508522838 l1 -15.133669666315942 M1585.5901648953 888.92508522838 l4 -10.40439789559221" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M345.71025707103814 790.6241866086483 l3 -10.544189584412724 M350.9823518632445 790.6241866086483 l1 -14.058919445883632 M357.1331291208186 790.6241866086483 l4 -9.665507119044996" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M317.7163945607276 844.2489636541054 l3 -13.921480021843749 M324.6771345716495 844.2489636541054 l1 -18.561973362458332 M332.79799791772507 844.2489636541054 l4 -12.761356686690103" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.2073139097724 824.7289125453077 l3 -12.734294605636842 M1342.574461212591 824.7289125453077 l1 -16.979059474182456 M1350.0027997325458 824.7289125453077 l4 -11.673103388500438" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1270.9161176788007 771.4450956708013 l3 -12.770811120983492 M1277.3015232392922 771.4450956708013 l1 -17.027748161311322 M1284.751163059866 771.4450956708013 l4 -11.706576860901535" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1446.842970611299 865.6108893532421 l3 -13.2006742071862 M1453.4433077148922 865.6108893532421 l1 -17.600898942914935 M1461.1437010024176 865.6108893532421 l4 -12.100618023254018" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M755.9271579711354 784.1004319755724 l3 -13.387850068897327 M762.6210830055842 784.1004319755724 l1 -17.85046675852977 M770.4306622124409 784.1004319755724 l4 -12.272195896489217" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M522.518216458633 868.1111818010532 l3 -14.263954987114358 M529.6501939521901 868.1111818010532 l1 -19.01860664948581 M537.9708343613402 868.1111818010532 l4 -13.075292071521496" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1507.9311986319187 857.8478198606191 l3 -10.416017567865099 M1513.1392074158512 857.8478198606191 l1 -13.888023423820131 M1519.2152176637726 857.8478198606191 l4 -9.548016103876341" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M193.96586097023658 780.4053445515011 l3 -13.943290059519548 M200.93750599999635 780.4053445515011 l1 -18.59105341269273 M209.0710918680494 780.4053445515011 l4 -12.781349221226252" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1281.3583377202326 779.733531680423 l3 -13.567250296921857 M1288.1419628686936 779.733531680423 l1 -18.089667062562476 M1296.0561922085647 779.733531680423 l4 -12.436646105511702" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.9682054763448 848.7312195193626 l3 -11.281956058356014 M1566.6091835055227 848.7312195193626 l1 -15.04260807780802 M1573.1903245395638 848.7312195193626 l4 -10.341793053493014" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M871.4104929767472 777.6828200212758 l3 -9.668366103149307 M876.2446760283218 777.6828200212758 l1 -12.891154804199076 M881.8845562551588 777.6828200212758 l4 -8.862668927886865" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1545.339224229706 847.7060804059671 l3 -12.127589026075468 M1551.4030187427438 847.7060804059671 l1 -16.170118701433957 M1558.477445674621 847.7060804059671 l4 -11.116956607235846" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1484.6101107223167 818.5642739622606 l3 -13.784366054349139 M1491.5022937494912 818.5642739622606 l1 -18.379154739132186 M1499.5431739478615 818.5642739622606 l4 -12.635668883153379" stroke="#7FA83A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M90 827.2671849415034 v19.984758589134437" stroke="#5DA34A" stroke-width="2.4"></path><path d="M90 839.9847585891345 q-9.08398117687929 -4 -10.900777412255149 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="90.0" cy="811.8244169408086" r="5.450388706127574" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="97.77544154295622" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="94.80548715108486" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="85.19451284891514" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="82.22455845704378" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="90" cy="820" r="3.633592470751716" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M130 819.9031199664086 v21.733579907623444" stroke="#5DA34A" stroke-width="2.4"></path><path d="M130 833.7335799076235 q-9.878899958010656 -4 -11.854679949612787 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="130.0" cy="803.1089900377904" r="5.927339974806394" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="138.45585296100455" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="135.22600453377225" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="124.77399546622775" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="121.54414703899545" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="130" cy="812" r="3.9515599832042625" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M380 809.0328314826447 v24.840286577273048" stroke="#5DA34A" stroke-width="2.4"></path><path d="M380 824.840286577273 q-11.291039353305932 -4 -13.549247223967118 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="380.0" cy="789.8380645820247" r="6.774623611983559" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="389.66457489743595" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="385.97303577343445" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="374.02696422656555" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="370.33542510256405" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="380" cy="800" r="4.516415741322373" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M420 815.8224755086485 v21.51180764878339" stroke="#5DA34A" stroke-width="2.4"></path><path d="M420 829.5118076487834 q-9.77809438581063 -4 -11.733713262972756 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="420.0" cy="799.1997150527704" r="5.866856631486378" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="428.3695683443168" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="425.17267770795297" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="414.82732229204703" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="411.6304316556832" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="420" cy="808" r="3.9112377543242522" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M260 879.2020679914547 v25.305686976500496" stroke="#5DA34A" stroke-width="2.4"></path><path d="M260 895.3056869765005 q-11.502584989318407 -4 -13.803101987182089 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="260.0" cy="859.6476735096135" r="6.901550993591044" fill="#FFFFFF" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="269.84564756749705" cy="866.8009551831526" r="6.901550993591044" fill="#FFFFFF" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="266.0849448379659" cy="878.3752080620407" r="6.901550993591044" fill="#FFFFFF" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="253.9150551620341" cy="878.3752080620407" r="6.901550993591044" fill="#FFFFFF" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="250.15435243250292" cy="866.8009551831526" r="6.901550993591044" fill="#FFFFFF" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="260" cy="870" r="4.601033995727363" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M300 871.3840409351574 v25.80611257168267" stroke="#5DA34A" stroke-width="2.4"></path><path d="M300 887.8061125716827 q-11.73005116894667 -4 -14.076061402736002 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="300.0" cy="851.442953947948" r="7.038030701368001" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="310.0403474406321" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="306.20527597716864" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="293.79472402283136" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="289.9596525593679" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="300" cy="862" r="4.692020467578668" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M1240 824.3544896028905 v25.7248464079489" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1240 840.7248464079489 q-11.693112003613136 -4 -14.031734404335761 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1240.0" cy="804.4761991967482" r="7.015867202167881" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1250.0087293301249" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1246.1857349102152" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1233.8142650897848" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1229.9912706698751" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1240" cy="815" r="4.677244801445254" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M1280 829.1561128778034 v25.179310413959314" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1280 845.1793104139593 q-11.445141097254234 -4 -13.734169316705081 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1280.0" cy="809.6993730124711" r="6.867084658352541" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1289.796478418415" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1286.0545566326352" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1273.9454433673648" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1270.203521581585" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1280" cy="820" r="4.578056438901694" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M1450 868.2095078497017 v22.57614658667983" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1450 882.5761465866798 q-10.261884812127196 -4 -12.314261774552634 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1450.0" cy="850.7643036690855" r="6.157130887276317" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1458.7836691780394" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1455.4286060979632" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1444.5713939020368" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1441.2163308219606" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1450" cy="860" r="4.104753924850878" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M1500 857.5138318216531 v20.66303750954602" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1500 870.663037509546 q-9.392289777066372 -4 -11.270747732479645 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1500.0" cy="841.5469392006403" r="5.6353738662398225" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1508.0393385558702" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1504.9685844745952" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1495.0314155254048" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1491.9606614441298" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1500" cy="850" r="3.7569159108265486" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M1420 808.4564158054092 v23.255143464875296" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1420 823.2551434648753 q-10.570519756761499 -4 -12.684623708113797 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1420.0" cy="790.4865322189147" r="6.342311854056899" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1429.0478455257653" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1425.5918760598815" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1414.4081239401185" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1410.9521544742347" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="1420" cy="800" r="4.228207902704599" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M700 889.2947334368251 v25.560516951269094" stroke="#5DA34A" stroke-width="2.4"></path><path d="M700 905.560516951269 q-11.618416796031406 -4 -13.942100155237686 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="700.0" cy="869.5434248835718" r="6.971050077618843" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="709.9447939026088" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="706.146220642925" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="693.853779357075" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="690.0552060973912" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="700" cy="880" r="4.647366718412562" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M980 893.6605311334837 v23.816460617079994" stroke="#5DA34A" stroke-width="2.4"></path><path d="M980 908.81646061708 q-10.825663916854541 -4 -12.99079670022545 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="980.0" cy="875.2569024748309" r="6.495398350112725" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="989.2662363902112" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="985.7268490369416" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="974.2731509630584" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="970.7337636097888" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="980" cy="885" r="4.330265566741817" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M600 800 L1000 800 L1080 892 L520 892 Z" fill="url(#jging)" stroke="#2E4F4C" stroke-width="2.5" stroke-linejoin="round"></path><path d="M680 830 L800 838 L800 872 L668 866 Z" fill="#FFFFFF" stroke="#2E4F4C" stroke-width="2.2" stroke-linejoin="round"></path><path d="M800 838 L920 830 L932 866 L800 872 Z" fill="#FFFFFF" stroke="#2E4F4C" stroke-width="2.2" stroke-linejoin="round"></path><path d="M735 852.0 v16.5" stroke="#5DA34A" stroke-width="2.4"></path><path d="M735 862.5 q-7.5 -4 -9.0 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="735.0" cy="839.25" r="4.5" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="741.4196314849922" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="738.9675504529741" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="731.0324495470259" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="728.5803685150078" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#2E4F4C" stroke-width="1.3"></circle><circle cx="735" cy="846" r="3.0" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><path d="M840 862 a28 22 0 0 1 56 0" fill="none" stroke="#FC8A6E" stroke-width="3"></path><path d="M846 862 a22 16 0 0 1 44 0" fill="none" stroke="#FFD447" stroke-width="3"></path><path d="M852 862 a16 11 0 0 1 32 0" fill="none" stroke="#55C9D0" stroke-width="3"></path><circle cx="905" cy="844" r="6" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.2"></circle><g transform="translate(620 880) rotate(-12)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FC644E" stroke="#2E4F4C" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FC644E" stroke="#2E4F4C" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(960 878) rotate(14)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#B89AF2" stroke="#2E4F4C" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(720 884) rotate(6)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FFD447" stroke="#2E4F4C" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(1010 860) rotate(-20)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#55C9D0" stroke="#2E4F4C" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#55C9D0" stroke="#2E4F4C" stroke-width="1.6" stroke-linejoin="round"></path></g></svg>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/scenes/Day.astro", void 0);
// src/components/scenes/Golden.astro
var $$Golden = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" class="scene scene--golden"><defs><linearGradient id="jskysunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9F80"></stop><stop offset="0.55" stop-color="#FFC79E"></stop><stop offset="0.78" stop-color="#FFEFD0"></stop></linearGradient><pattern id="jgingsunset" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#FDE3D6"></rect><rect width="14" height="28" fill="#F8C9B6" opacity=".55"></rect><rect width="28" height="14" fill="#F8C9B6" opacity=".55"></rect></pattern></defs><rect width="1600" height="900" fill="url(#jskysunset)"></rect><circle cx="800" cy="690" r="150" fill="#FFD447" opacity="0.9"></circle><g fill="#FFF6EA"><circle cx="40.0" cy="170.0" r="78.0"></circle><circle cx="111.5" cy="133.6" r="91.0"></circle><circle cx="196.0" cy="157.0" r="75.4"></circle><circle cx="261.0" cy="180.4" r="54.6"></circle><circle cx="-25.0" cy="185.6" r="52.0"></circle><rect x="-77.0" y="180.4" width="390.0" height="57.2" rx="28.6"></rect></g><g fill="#FFF6EA"><circle cx="1330.0" cy="190.0" r="75.0"></circle><circle cx="1398.75" cy="155.0" r="87.5"></circle><circle cx="1480.0" cy="177.5" r="72.5"></circle><circle cx="1542.5" cy="200.0" r="52.5"></circle><circle cx="1267.5" cy="205.0" r="50.0"></circle><rect x="1217.5" y="200.0" width="375.0" height="55.0" rx="27.5"></rect></g><g fill="#FFF6EA"><circle cx="560.0" cy="120.0" r="33.0"></circle><circle cx="590.25" cy="104.6" r="38.5"></circle><circle cx="626.0" cy="114.5" r="31.900000000000002"></circle><circle cx="653.5" cy="124.4" r="23.1"></circle><circle cx="532.5" cy="126.6" r="22.0"></circle><rect x="510.5" y="124.4" width="165.0" height="24.200000000000003" rx="12.100000000000001"></rect></g><path d="M0 700 C200 640 420 650 600 690 S1000 700 1200 660 S1500 640 1600 660 V900 H0Z" fill="#F7C873" stroke="#5B2B36" stroke-width="2" opacity="0.95"></path><circle cx="260.0" cy="712.0" r="31.4" fill="#5B2B36"></circle><circle cx="294.0" cy="703.5" r="36.5" fill="#5B2B36"></circle><circle cx="332.25" cy="712.0" r="29.7" fill="#5B2B36"></circle><circle cx="362.0" cy="718.8" r="24.599999999999998" fill="#5B2B36"></circle><circle cx="231.1" cy="718.8" r="24.599999999999998" fill="#5B2B36"></circle><circle cx="260.0" cy="712.0" r="28.9" fill="#E9895F"></circle><circle cx="294.0" cy="703.5" r="34.0" fill="#E9895F"></circle><circle cx="332.25" cy="712.0" r="27.2" fill="#E9895F"></circle><circle cx="362.0" cy="718.8" r="22.099999999999998" fill="#E9895F"></circle><circle cx="231.1" cy="718.8" r="22.099999999999998" fill="#E9895F"></circle><circle cx="1290.0" cy="700.0" r="31.4" fill="#5B2B36"></circle><circle cx="1324.0" cy="691.5" r="36.5" fill="#5B2B36"></circle><circle cx="1362.25" cy="700.0" r="29.7" fill="#5B2B36"></circle><circle cx="1392.0" cy="706.8" r="24.599999999999998" fill="#5B2B36"></circle><circle cx="1261.1" cy="706.8" r="24.599999999999998" fill="#5B2B36"></circle><circle cx="1290.0" cy="700.0" r="28.9" fill="#E9895F"></circle><circle cx="1324.0" cy="691.5" r="34.0" fill="#E9895F"></circle><circle cx="1362.25" cy="700.0" r="27.2" fill="#E9895F"></circle><circle cx="1392.0" cy="706.8" r="22.099999999999998" fill="#E9895F"></circle><circle cx="1261.1" cy="706.8" r="22.099999999999998" fill="#E9895F"></circle><circle cx="470.0" cy="722.0" r="21.200000000000003" fill="#5B2B36"></circle><circle cx="492.0" cy="716.5" r="24.5" fill="#5B2B36"></circle><circle cx="516.75" cy="722.0" r="20.1" fill="#5B2B36"></circle><circle cx="536.0" cy="726.4" r="16.8" fill="#5B2B36"></circle><circle cx="451.3" cy="726.4" r="16.8" fill="#5B2B36"></circle><circle cx="470.0" cy="722.0" r="18.700000000000003" fill="#F0A070"></circle><circle cx="492.0" cy="716.5" r="22.0" fill="#F0A070"></circle><circle cx="516.75" cy="722.0" r="17.6" fill="#F0A070"></circle><circle cx="536.0" cy="726.4" r="14.3" fill="#F0A070"></circle><circle cx="451.3" cy="726.4" r="14.3" fill="#F0A070"></circle><circle cx="1120.0" cy="716.0" r="21.200000000000003" fill="#5B2B36"></circle><circle cx="1142.0" cy="710.5" r="24.5" fill="#5B2B36"></circle><circle cx="1166.75" cy="716.0" r="20.1" fill="#5B2B36"></circle><circle cx="1186.0" cy="720.4" r="16.8" fill="#5B2B36"></circle><circle cx="1101.3" cy="720.4" r="16.8" fill="#5B2B36"></circle><circle cx="1120.0" cy="716.0" r="18.700000000000003" fill="#F0A070"></circle><circle cx="1142.0" cy="710.5" r="22.0" fill="#F0A070"></circle><circle cx="1166.75" cy="716.0" r="17.6" fill="#F0A070"></circle><circle cx="1186.0" cy="720.4" r="14.3" fill="#F0A070"></circle><circle cx="1101.3" cy="720.4" r="14.3" fill="#F0A070"></circle><path d="M98.8 770 C102.0 674.0 103.6 610.0 134.0 530.0 L145.2 538.0 C121.2 610.0 119.6 674.0 122.8 770 Z" fill="#9C5B3C" stroke="#5B2B36" stroke-width="3" stroke-linejoin="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#9C5B3C" stroke-width="11.200000000000001" stroke-linecap="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#5B2B36" stroke-width="17.200000000000003" stroke-linecap="round" opacity="0"></path><g><circle cx="110.0" cy="506.0" r="99.0" fill="#5B2B36"></circle><circle cx="38.0" cy="546.0" r="79.0" fill="#5B2B36"></circle><circle cx="182.0" cy="546.0" r="79.0" fill="#5B2B36"></circle><circle cx="62.0" cy="442.0" r="75.0" fill="#5B2B36"></circle><circle cx="158.0" cy="442.0" r="75.0" fill="#5B2B36"></circle><circle cx="110.0" cy="394.0" r="67.0" fill="#5B2B36"></circle><circle cx="14.0" cy="482.0" r="59.0" fill="#5B2B36"></circle><circle cx="206.0" cy="482.0" r="59.0" fill="#5B2B36"></circle><circle cx="110.0" cy="570.0" r="75.0" fill="#5B2B36"></circle><circle cx="110.0" cy="506.0" r="96.0" fill="#FF8FB8"></circle><circle cx="38.0" cy="546.0" r="76.0" fill="#FF8FB8"></circle><circle cx="182.0" cy="546.0" r="76.0" fill="#FF8FB8"></circle><circle cx="62.0" cy="442.0" r="72.0" fill="#FF8FB8"></circle><circle cx="158.0" cy="442.0" r="72.0" fill="#FF8FB8"></circle><circle cx="110.0" cy="394.0" r="64.0" fill="#FF8FB8"></circle><circle cx="14.0" cy="482.0" r="56.0" fill="#FF8FB8"></circle><circle cx="206.0" cy="482.0" r="56.0" fill="#FF8FB8"></circle><circle cx="110.0" cy="570.0" r="72.0" fill="#FF8FB8"></circle><circle cx="100.4" cy="494.8" r="52.800000000000004" fill="#FFB3CF"></circle><circle cx="28.4" cy="534.8" r="41.800000000000004" fill="#FFB3CF"></circle><circle cx="172.4" cy="534.8" r="41.800000000000004" fill="#FFB3CF"></circle><circle cx="52.4" cy="430.8" r="39.6" fill="#FFB3CF"></circle><circle cx="148.4" cy="430.8" r="39.6" fill="#FFB3CF"></circle><circle cx="100.4" cy="382.8" r="35.2" fill="#FFB3CF"></circle><path d="M93.1626484746612 502.2237768698861 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M31.62990313727532 540.0282160266912 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M171.94822413781407 548.2392896735524 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M36.655965592790615 448.2082005293038 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M131.99986107014354 446.1420791425468 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M85.0353735543878 388.5399643736282 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M0.38461405256044756 497.15185949081706 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M182.76166275678867 480.2506910089964 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M102.87786311697886 588.5358503887961 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M1478.1 760 C1481.5 658.0 1483.2 590.0 1464.5 505.0 L1452.6 513.5 C1478.1 590.0 1500.2 658.0 1503.6 760 Z" fill="#9C5B3C" stroke="#5B2B36" stroke-width="3" stroke-linejoin="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#9C5B3C" stroke-width="11.9" stroke-linecap="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#5B2B36" stroke-width="17.9" stroke-linecap="round" opacity="0"></path><g><circle cx="1490.0" cy="479.5" r="105.0" fill="#5B2B36"></circle><circle cx="1413.5" cy="522.0" r="83.75" fill="#5B2B36"></circle><circle cx="1566.5" cy="522.0" r="83.75" fill="#5B2B36"></circle><circle cx="1439.0" cy="411.5" r="79.5" fill="#5B2B36"></circle><circle cx="1541.0" cy="411.5" r="79.5" fill="#5B2B36"></circle><circle cx="1490.0" cy="360.5" r="71.0" fill="#5B2B36"></circle><circle cx="1388.0" cy="454.0" r="62.5" fill="#5B2B36"></circle><circle cx="1592.0" cy="454.0" r="62.5" fill="#5B2B36"></circle><circle cx="1490.0" cy="547.5" r="79.5" fill="#5B2B36"></circle><circle cx="1490.0" cy="479.5" r="102.0" fill="#FF8FB8"></circle><circle cx="1413.5" cy="522.0" r="80.75" fill="#FF8FB8"></circle><circle cx="1566.5" cy="522.0" r="80.75" fill="#FF8FB8"></circle><circle cx="1439.0" cy="411.5" r="76.5" fill="#FF8FB8"></circle><circle cx="1541.0" cy="411.5" r="76.5" fill="#FF8FB8"></circle><circle cx="1490.0" cy="360.5" r="68.0" fill="#FF8FB8"></circle><circle cx="1388.0" cy="454.0" r="59.5" fill="#FF8FB8"></circle><circle cx="1592.0" cy="454.0" r="59.5" fill="#FF8FB8"></circle><circle cx="1490.0" cy="547.5" r="76.5" fill="#FF8FB8"></circle><circle cx="1479.8" cy="467.6" r="56.1" fill="#FFB3CF"></circle><circle cx="1403.3" cy="510.1" r="44.4125" fill="#FFB3CF"></circle><circle cx="1556.3" cy="510.1" r="44.4125" fill="#FFB3CF"></circle><circle cx="1428.8" cy="399.6" r="42.075" fill="#FFB3CF"></circle><circle cx="1530.8" cy="399.6" r="42.075" fill="#FFB3CF"></circle><circle cx="1479.8" cy="348.6" r="37.400000000000006" fill="#FFB3CF"></circle><path d="M1480.721500252995 482.8012441208607 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1417.7926735901592 514.8858347483782 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1566.787927607655 522.1158762683674 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1415.0046728341529 406.50431908283144 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1522.5883820194656 427.27975918382094 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1467.2446969174139 369.3026048689584 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1380.82305794349 456.5788268960905 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1581.7233118341248 447.36797200545635 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path><path d="M1463.1264397788518 545.1272717063749 q11.9 -13.6 23.8 0" fill="none" stroke="#5B2B36" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700 V900 H0Z" fill="#EDB15A"></path><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700" fill="none" stroke="#D9933E" stroke-width="2"></path><path d="M1081.2346861456517 817.7249612653694 l3 -11.1079064178086 M1086.7886393545562 817.7249612653694 l1 -14.810541890411466 M1093.2682514316111 817.7249612653694 l4 -10.182247549657882" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M470.99041279395715 867.2412300055363 l3 -12.955173281901942 M477.4679994349081 867.2412300055363 l1 -17.273564375869256 M485.0251838493509 867.2412300055363 l4 -11.875575508410114" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M382.473788343248 837.5472008849206 l3 -12.120943218294968 M388.5342599523955 837.5472008849206 l1 -16.16125762439329 M395.60481016306755 837.5472008849206 l4 -11.110864616770387" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1392.8985920698376 858.4751140742944 l3 -10.982101271472896 M1398.389642705574 858.4751140742944 l1 -14.642801695297194 M1404.7958684472667 858.4751140742944 l4 -10.066926165516822" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.5417629584188 775.9388800644199 l3 -11.60698954456909 M1566.3452577307032 775.9388800644199 l1 -15.475986059425454 M1573.116001631702 775.9388800644199 l4 -10.639740415855" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1203.4608053828765 780.5179121791681 l3 -11.947022882283868 M1209.4343168240184 780.5179121791681 l1 -15.929363843045156 M1216.4034135053505 780.5179121791681 l4 -10.951437642093545" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M53.88498450401926 850.2091406321433 l3 -13.269940157821503 M60.519954582930005 850.2091406321433 l1 -17.693253543762005 M68.26075300832588 850.2091406321433 l4 -12.164111811336378" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M493.6940369502188 853.864874446944 l3 -12.452975410104088 M499.9205246552708 853.864874446944 l1 -16.603967213472117 M507.18476031116484 853.864874446944 l4 -11.41522745926208" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.0313341403235 887.5319478395716 l3 -11.875672019614294 M1341.9691701501306 887.5319478395716 l1 -15.834229359485725 M1348.8966454949054 887.5319478395716 l4 -10.886032684646436" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1053.998754291305 768.1903727256247 l3 -12.967161702261233 M1060.4823351424354 768.1903727256247 l1 -17.28954893634831 M1068.0465128020878 768.1903727256247 l4 -11.886564893739465" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1307.4451259597142 798.4203968327101 l3 -11.451798923744212 M1313.1710254215864 798.4203968327101 l1 -15.26906523165895 M1319.8512414604372 798.4203968327101 l4 -10.497482346765528" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1061.9669204985419 763.0459952875044 l3 -11.816137374238878 M1067.8749891856614 763.0459952875044 l1 -15.754849832318502 M1074.7677359873007 763.0459952875044 l4 -10.83145925971897" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M262.28875210861105 775.8079322550338 l3 -9.882981212790291 M267.2302427150062 775.8079322550338 l1 -13.177308283720388 M272.9953150891339 775.8079322550338 l4 -9.059399445057766" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1221.9804140882031 777.4609299725224 l3 -10.78855120174519 M1227.3746896890757 777.4609299725224 l1 -14.384734935660251 M1233.6680112234271 777.4609299725224 l4 -9.889505268266422" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M120.77187421096087 820.6402991281597 l3 -12.237311563891378 M126.89052999290656 820.6402991281597 l1 -16.31641541852184 M134.02896173850988 820.6402991281597 l4 -11.217535600233765" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1404.249372003385 870.6027781078251 l3 -13.747125454552872 M1411.1229347306612 870.6027781078251 l1 -18.329500606070496 M1419.142091245817 870.6027781078251 l4 -12.601531666673466" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M437.92563549317424 816.0650298235793 l3 -11.3221015935918 M443.58668628997015 816.0650298235793 l1 -15.096135458122399 M450.1912455528987 816.0650298235793 l4 -10.37859312745915" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1407.8255766186155 889.2937125351389 l3 -10.324420347797323 M1412.9877867925143 889.2937125351389 l1 -13.765893797063098 M1419.0103653287292 889.2937125351389 l4 -9.46405198548088" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M274.80169011681375 791.3141770206373 l3 -10.720013201668133 M280.1616967176478 791.3141770206373 l1 -14.29335093555751 M286.41503775195423 791.3141770206373 l4 -9.826678768195789" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M412.6539620740596 760.5526364569836 l3 -11.610943205401576 M418.4594336767604 760.5526364569836 l1 -15.4812576072021 M425.23248387991134 760.5526364569836 l4 -10.643364604951444" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1516.907108254326 853.216643713357 l3 -12.074358878739737 M1522.944287693696 853.216643713357 l1 -16.09914517165298 M1529.9876637062941 853.216643713357 l4 -11.068162305511425" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M77.49272678780487 881.4369563578235 l3 -13.343853555389149 M84.16465356549945 881.4369563578235 l1 -17.791804740518867 M91.94856813947645 881.4369563578235 l4 -12.231865759106721" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1391.5654821131104 867.7128713615364 l3 -11.483418753078091 M1397.3071914896493 867.7128713615364 l1 -15.31122500410412 M1404.005852428945 867.7128713615364 l4 -10.526467190321583" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M629.9364051022425 773.9775076508938 l3 -12.644589915291403 M636.2587000598882 773.9775076508938 l1 -16.859453220388538 M643.6347108438082 773.9775076508938 l4 -11.59087408901712" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M92.5284723964724 769.0919281388084 l3 -10.60206329014159 M97.82950404154319 769.0919281388084 l1 -14.136084386855453 M104.01404096079246 769.0919281388084 l4 -9.718558015963124" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M253.11685850290698 805.9072430513663 l3 -9.852362898673281 M258.0430399522436 805.9072430513663 l1 -13.13648386489771 M263.79025164313634 805.9072430513663 l4 -9.031332657117176" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M-6.351434935501701 780.4207658577228 l3 -10.087028966508464 M-1.3079204522474692 780.4207658577228 l1 -13.449371955344619 M4.576179778215802 780.4207658577228 l4 -9.246443219299426" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M572.5780116477174 763.4426196999297 l3 -13.796795411394333 M579.4764093534145 763.4426196999297 l1 -18.395727215192444 M587.5245400100613 763.4426196999297 l4 -12.647062460444806" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M975.3031556405833 780.0543155196704 l3 -10.810837231473972 M980.7085742563204 780.0543155196704 l1 -14.414449641965295 M987.0148959746801 780.0543155196704 l4 -9.90993412885114" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M549.0301785474834 809.1620643363182 l3 -10.189642707658535 M554.1249999013127 809.1620643363182 l1 -13.586190276878048 M560.0689581474469 809.1620643363182 l4 -9.340505815353659" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1350.4079161060722 894.0688674301364 l3 -11.836749403967682 M1356.326290808056 894.0688674301364 l1 -15.782332538623576 M1363.2310612937038 894.0688674301364 l4 -10.850353620303709" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M767.4084498924369 771.5944293100823 l3 -10.09050056039121 M772.4537001726325 771.5944293100823 l1 -13.454000747188278 M778.3398254995274 771.5944293100823 l4 -9.24962551369194" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M539.165003978814 795.7421803818193 l3 -13.57850581498349 M545.9542568863056 795.7421803818193 l1 -18.104674419977986 M553.875051945046 795.7421803818193 l4 -12.446963663734865" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M248.85862300909136 763.1179223411085 l3 -14.164730749798569 M255.94098838399063 763.1179223411085 l1 -18.886307666398093 M264.2037479880398 763.1179223411085 l4 -12.98433652064869" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M837.0736803045769 779.7913427513772 l3 -12.207227644234148 M843.1772941266939 779.7913427513772 l1 -16.27630352564553 M850.2981769191639 779.7913427513772 l4 -11.189958673881303" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M33.73678229876893 831.2947745266714 l3 -14.29680596505107 M40.88518528129446 831.2947745266714 l1 -19.062407953401426 M49.224988760907586 831.2947745266714 l4 -13.10540546796348" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1374.0844798323362 853.9865660975532 l3 -10.853352946700937 M1379.5111563056867 853.9865660975532 l1 -14.471137262267916 M1385.842278857929 853.9865660975532 l4 -9.948906867809193" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M577.8494655109996 782.5506746621354 l3 -13.30530196032975 M584.5021164911645 782.5506746621354 l1 -17.740402613773 M592.2635426346902 782.5506746621354 l4 -12.196526796968937" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M518.4671560867444 790.11062586893 l3 -13.495253984513255 M525.2147830790009 790.11062586893 l1 -17.993671979351006 M533.087014569967 790.11062586893 l4 -12.370649485803817" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1566.902229474111 875.1048878307992 l3 -13.469177206971203 M1573.6368180775967 875.1048878307992 l1 -17.95890294262827 M1581.4938381149966 875.1048878307992 l4 -12.346745773056936" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1302.207142952496 859.8828577507214 l3 -10.688349552151607 M1307.5513177285718 859.8828577507214 l1 -14.251132736202143 M1313.7861883006603 859.8828577507214 l4 -9.797653756138974" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M39.07410186122774 763.7715051819787 l3 -10.941208987435344 M44.54470635494541 763.7715051819787 l1 -14.588278649913791 M50.92707826428269 763.7715051819787 l4 -10.029441571815731" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M405.21813298411826 853.4904621295167 l3 -14.191272366438422 M412.31376916733745 853.4904621295167 l1 -18.921696488584562 M420.5920113810932 853.4904621295167 l4 -13.008666335901886" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1573.2940582914182 888.92508522838 l3 -11.350252249736958 M1578.9691844162867 888.92508522838 l1 -15.133669666315942 M1585.5901648953 888.92508522838 l4 -10.40439789559221" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M345.71025707103814 790.6241866086483 l3 -10.544189584412724 M350.9823518632445 790.6241866086483 l1 -14.058919445883632 M357.1331291208186 790.6241866086483 l4 -9.665507119044996" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M317.7163945607276 844.2489636541054 l3 -13.921480021843749 M324.6771345716495 844.2489636541054 l1 -18.561973362458332 M332.79799791772507 844.2489636541054 l4 -12.761356686690103" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.2073139097724 824.7289125453077 l3 -12.734294605636842 M1342.574461212591 824.7289125453077 l1 -16.979059474182456 M1350.0027997325458 824.7289125453077 l4 -11.673103388500438" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1270.9161176788007 771.4450956708013 l3 -12.770811120983492 M1277.3015232392922 771.4450956708013 l1 -17.027748161311322 M1284.751163059866 771.4450956708013 l4 -11.706576860901535" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1446.842970611299 865.6108893532421 l3 -13.2006742071862 M1453.4433077148922 865.6108893532421 l1 -17.600898942914935 M1461.1437010024176 865.6108893532421 l4 -12.100618023254018" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M755.9271579711354 784.1004319755724 l3 -13.387850068897327 M762.6210830055842 784.1004319755724 l1 -17.85046675852977 M770.4306622124409 784.1004319755724 l4 -12.272195896489217" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M522.518216458633 868.1111818010532 l3 -14.263954987114358 M529.6501939521901 868.1111818010532 l1 -19.01860664948581 M537.9708343613402 868.1111818010532 l4 -13.075292071521496" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1507.9311986319187 857.8478198606191 l3 -10.416017567865099 M1513.1392074158512 857.8478198606191 l1 -13.888023423820131 M1519.2152176637726 857.8478198606191 l4 -9.548016103876341" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M193.96586097023658 780.4053445515011 l3 -13.943290059519548 M200.93750599999635 780.4053445515011 l1 -18.59105341269273 M209.0710918680494 780.4053445515011 l4 -12.781349221226252" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1281.3583377202326 779.733531680423 l3 -13.567250296921857 M1288.1419628686936 779.733531680423 l1 -18.089667062562476 M1296.0561922085647 779.733531680423 l4 -12.436646105511702" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.9682054763448 848.7312195193626 l3 -11.281956058356014 M1566.6091835055227 848.7312195193626 l1 -15.04260807780802 M1573.1903245395638 848.7312195193626 l4 -10.341793053493014" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M871.4104929767472 777.6828200212758 l3 -9.668366103149307 M876.2446760283218 777.6828200212758 l1 -12.891154804199076 M881.8845562551588 777.6828200212758 l4 -8.862668927886865" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1545.339224229706 847.7060804059671 l3 -12.127589026075468 M1551.4030187427438 847.7060804059671 l1 -16.170118701433957 M1558.477445674621 847.7060804059671 l4 -11.116956607235846" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1484.6101107223167 818.5642739622606 l3 -13.784366054349139 M1491.5022937494912 818.5642739622606 l1 -18.379154739132186 M1499.5431739478615 818.5642739622606 l4 -12.635668883153379" stroke="#C98238" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M90 827.2671849415034 v19.984758589134437" stroke="#5DA34A" stroke-width="2.4"></path><path d="M90 839.9847585891345 q-9.08398117687929 -4 -10.900777412255149 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="90.0" cy="811.8244169408086" r="5.450388706127574" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="97.77544154295622" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="94.80548715108486" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="85.19451284891514" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="82.22455845704378" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="90" cy="820" r="3.633592470751716" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M130 819.9031199664086 v21.733579907623444" stroke="#5DA34A" stroke-width="2.4"></path><path d="M130 833.7335799076235 q-9.878899958010656 -4 -11.854679949612787 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="130.0" cy="803.1089900377904" r="5.927339974806394" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="138.45585296100455" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="135.22600453377225" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="124.77399546622775" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="121.54414703899545" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="130" cy="812" r="3.9515599832042625" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M380 809.0328314826447 v24.840286577273048" stroke="#5DA34A" stroke-width="2.4"></path><path d="M380 824.840286577273 q-11.291039353305932 -4 -13.549247223967118 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="380.0" cy="789.8380645820247" r="6.774623611983559" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="389.66457489743595" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="385.97303577343445" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="374.02696422656555" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="370.33542510256405" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="380" cy="800" r="4.516415741322373" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M420 815.8224755086485 v21.51180764878339" stroke="#5DA34A" stroke-width="2.4"></path><path d="M420 829.5118076487834 q-9.77809438581063 -4 -11.733713262972756 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="420.0" cy="799.1997150527704" r="5.866856631486378" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="428.3695683443168" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="425.17267770795297" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="414.82732229204703" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="411.6304316556832" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="420" cy="808" r="3.9112377543242522" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M260 879.2020679914547 v25.305686976500496" stroke="#5DA34A" stroke-width="2.4"></path><path d="M260 895.3056869765005 q-11.502584989318407 -4 -13.803101987182089 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="260.0" cy="859.6476735096135" r="6.901550993591044" fill="#FFF6EA" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="269.84564756749705" cy="866.8009551831526" r="6.901550993591044" fill="#FFF6EA" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="266.0849448379659" cy="878.3752080620407" r="6.901550993591044" fill="#FFF6EA" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="253.9150551620341" cy="878.3752080620407" r="6.901550993591044" fill="#FFF6EA" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="250.15435243250292" cy="866.8009551831526" r="6.901550993591044" fill="#FFF6EA" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="260" cy="870" r="4.601033995727363" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M300 871.3840409351574 v25.80611257168267" stroke="#5DA34A" stroke-width="2.4"></path><path d="M300 887.8061125716827 q-11.73005116894667 -4 -14.076061402736002 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="300.0" cy="851.442953947948" r="7.038030701368001" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="310.0403474406321" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="306.20527597716864" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="293.79472402283136" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="289.9596525593679" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="300" cy="862" r="4.692020467578668" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M1240 824.3544896028905 v25.7248464079489" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1240 840.7248464079489 q-11.693112003613136 -4 -14.031734404335761 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1240.0" cy="804.4761991967482" r="7.015867202167881" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1250.0087293301249" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1246.1857349102152" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1233.8142650897848" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1229.9912706698751" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1240" cy="815" r="4.677244801445254" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M1280 829.1561128778034 v25.179310413959314" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1280 845.1793104139593 q-11.445141097254234 -4 -13.734169316705081 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1280.0" cy="809.6993730124711" r="6.867084658352541" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1289.796478418415" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1286.0545566326352" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1273.9454433673648" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1270.203521581585" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1280" cy="820" r="4.578056438901694" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M1450 868.2095078497017 v22.57614658667983" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1450 882.5761465866798 q-10.261884812127196 -4 -12.314261774552634 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1450.0" cy="850.7643036690855" r="6.157130887276317" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1458.7836691780394" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1455.4286060979632" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1444.5713939020368" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1441.2163308219606" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1450" cy="860" r="4.104753924850878" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M1500 857.5138318216531 v20.66303750954602" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1500 870.663037509546 q-9.392289777066372 -4 -11.270747732479645 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1500.0" cy="841.5469392006403" r="5.6353738662398225" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1508.0393385558702" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1504.9685844745952" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1495.0314155254048" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1491.9606614441298" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1500" cy="850" r="3.7569159108265486" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M1420 808.4564158054092 v23.255143464875296" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1420 823.2551434648753 q-10.570519756761499 -4 -12.684623708113797 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1420.0" cy="790.4865322189147" r="6.342311854056899" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1429.0478455257653" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1425.5918760598815" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1414.4081239401185" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1410.9521544742347" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="1420" cy="800" r="4.228207902704599" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M700 889.2947334368251 v25.560516951269094" stroke="#5DA34A" stroke-width="2.4"></path><path d="M700 905.560516951269 q-11.618416796031406 -4 -13.942100155237686 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="700.0" cy="869.5434248835718" r="6.971050077618843" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="709.9447939026088" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="706.146220642925" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="693.853779357075" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="690.0552060973912" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="700" cy="880" r="4.647366718412562" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M980 893.6605311334837 v23.816460617079994" stroke="#5DA34A" stroke-width="2.4"></path><path d="M980 908.81646061708 q-10.825663916854541 -4 -12.99079670022545 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="980.0" cy="875.2569024748309" r="6.495398350112725" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="989.2662363902112" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="985.7268490369416" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="974.2731509630584" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="970.7337636097888" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="980" cy="885" r="4.330265566741817" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M600 800 L1000 800 L1080 892 L520 892 Z" fill="url(#jgingsunset)" stroke="#5B2B36" stroke-width="2.5" stroke-linejoin="round"></path><path d="M680 830 L800 838 L800 872 L668 866 Z" fill="#FFF6EA" stroke="#5B2B36" stroke-width="2.2" stroke-linejoin="round"></path><path d="M800 838 L920 830 L932 866 L800 872 Z" fill="#FFF6EA" stroke="#5B2B36" stroke-width="2.2" stroke-linejoin="round"></path><path d="M735 852.0 v16.5" stroke="#5DA34A" stroke-width="2.4"></path><path d="M735 862.5 q-7.5 -4 -9.0 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="735.0" cy="839.25" r="4.5" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="741.4196314849922" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="738.9675504529741" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="731.0324495470259" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="728.5803685150078" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#5B2B36" stroke-width="1.3"></circle><circle cx="735" cy="846" r="3.0" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><path d="M840 862 a28 22 0 0 1 56 0" fill="none" stroke="#FC8A6E" stroke-width="3"></path><path d="M846 862 a22 16 0 0 1 44 0" fill="none" stroke="#FFD447" stroke-width="3"></path><path d="M852 862 a16 11 0 0 1 32 0" fill="none" stroke="#55C9D0" stroke-width="3"></path><circle cx="905" cy="844" r="6" fill="#FFD447" stroke="#5B2B36" stroke-width="1.2"></circle><g transform="translate(620 880) rotate(-12)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FC644E" stroke="#5B2B36" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FC644E" stroke="#5B2B36" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(960 878) rotate(14)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#B89AF2" stroke="#5B2B36" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(720 884) rotate(6)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FFD447" stroke="#5B2B36" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FFD447" stroke="#5B2B36" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(1010 860) rotate(-20)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#55C9D0" stroke="#5B2B36" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#55C9D0" stroke="#5B2B36" stroke-width="1.6" stroke-linejoin="round"></path></g></svg>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/scenes/Golden.astro", void 0);
// src/components/scenes/Night.astro
var $$Night = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" class="scene scene--night"><defs><linearGradient id="jskynight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121D3D"></stop><stop offset="0.55" stop-color="#24366B"></stop><stop offset="0.78" stop-color="#4C5E9E"></stop></linearGradient><pattern id="jgingnight" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#C9B7E8"></rect><rect width="14" height="28" fill="#A891D6" opacity=".55"></rect><rect width="28" height="14" fill="#A891D6" opacity=".55"></rect></pattern></defs><rect width="1600" height="900" fill="url(#jskynight)"></rect><circle cx="381" cy="314" r="2.5" fill="#FFF8ED" opacity="0.96"></circle><circle cx="758" cy="334" r="1.5" fill="#FFF8ED" opacity="0.95"></circle><circle cx="751" cy="317" r="2" fill="#FFF8ED" opacity="1.00"></circle><circle cx="752" cy="472" r="3" fill="#FFF8ED" opacity="0.70"></circle><circle cx="1378" cy="145" r="2" fill="#FFF8ED" opacity="0.93"></circle><circle cx="837" cy="420" r="1.5" fill="#FFF8ED" opacity="0.58"></circle><circle cx="1532" cy="43" r="1.5" fill="#FFF8ED" opacity="0.91"></circle><circle cx="431" cy="341" r="3" fill="#FFF8ED" opacity="0.86"></circle><circle cx="1474" cy="233" r="3" fill="#FFF8ED" opacity="0.98"></circle><circle cx="215" cy="217" r="1.5" fill="#FFF8ED" opacity="0.57"></circle><circle cx="347" cy="541" r="3" fill="#FFF8ED" opacity="0.89"></circle><circle cx="1368" cy="247" r="3" fill="#FFF8ED" opacity="0.79"></circle><circle cx="855" cy="240" r="2" fill="#FFF8ED" opacity="0.95"></circle><circle cx="1091" cy="522" r="2.5" fill="#FFF8ED" opacity="1.00"></circle><circle cx="1074" cy="108" r="2.5" fill="#FFF8ED" opacity="0.98"></circle><circle cx="1448" cy="327" r="2" fill="#FFF8ED" opacity="0.82"></circle><circle cx="1581" cy="164" r="1.5" fill="#FFF8ED" opacity="0.53"></circle><circle cx="1366" cy="554" r="1.5" fill="#FFF8ED" opacity="0.67"></circle><circle cx="107" cy="504" r="1.5" fill="#FFF8ED" opacity="0.65"></circle><circle cx="1230" cy="491" r="1.5" fill="#FFF8ED" opacity="0.80"></circle><circle cx="1219" cy="224" r="2.5" fill="#FFF8ED" opacity="0.78"></circle><circle cx="1475" cy="171" r="2" fill="#FFF8ED" opacity="1.00"></circle><circle cx="495" cy="62" r="1.5" fill="#FFF8ED" opacity="0.97"></circle><circle cx="1554" cy="177" r="2.5" fill="#FFF8ED" opacity="0.58"></circle><circle cx="68" cy="489" r="2.5" fill="#FFF8ED" opacity="0.68"></circle><circle cx="221" cy="485" r="3" fill="#FFF8ED" opacity="0.73"></circle><circle cx="832" cy="368" r="1.5" fill="#FFF8ED" opacity="0.81"></circle><circle cx="1505" cy="294" r="3" fill="#FFF8ED" opacity="0.82"></circle><circle cx="1145" cy="526" r="3" fill="#FFF8ED" opacity="0.99"></circle><circle cx="834" cy="316" r="1.5" fill="#FFF8ED" opacity="0.89"></circle><circle cx="1580" cy="190" r="3" fill="#FFF8ED" opacity="0.81"></circle><circle cx="1011" cy="52" r="2.5" fill="#FFF8ED" opacity="0.73"></circle><circle cx="1087" cy="210" r="2.5" fill="#FFF8ED" opacity="0.87"></circle><circle cx="35" cy="53" r="1.5" fill="#FFF8ED" opacity="0.98"></circle><circle cx="402" cy="266" r="2.5" fill="#FFF8ED" opacity="0.59"></circle><circle cx="296" cy="429" r="2.5" fill="#FFF8ED" opacity="0.65"></circle><circle cx="603" cy="437" r="1.5" fill="#FFF8ED" opacity="0.99"></circle><circle cx="1094" cy="91" r="2" fill="#FFF8ED" opacity="0.83"></circle><circle cx="431" cy="197" r="3" fill="#FFF8ED" opacity="0.82"></circle><circle cx="155" cy="344" r="2.5" fill="#FFF8ED" opacity="0.84"></circle><circle cx="359" cy="457" r="2" fill="#FFF8ED" opacity="0.54"></circle><circle cx="1187" cy="138" r="3" fill="#FFF8ED" opacity="0.64"></circle><circle cx="1259" cy="38" r="2" fill="#FFF8ED" opacity="0.66"></circle><circle cx="1338" cy="330" r="2.5" fill="#FFF8ED" opacity="0.67"></circle><circle cx="1325" cy="66" r="2.5" fill="#FFF8ED" opacity="0.79"></circle><circle cx="674" cy="300" r="2.5" fill="#FFF8ED" opacity="0.73"></circle><circle cx="1015" cy="177" r="3" fill="#FFF8ED" opacity="0.52"></circle><circle cx="661" cy="128" r="3" fill="#FFF8ED" opacity="0.97"></circle><circle cx="1408" cy="553" r="3" fill="#FFF8ED" opacity="0.78"></circle><circle cx="1577" cy="407" r="1.5" fill="#FFF8ED" opacity="0.87"></circle><circle cx="1339" cy="378" r="2.5" fill="#FFF8ED" opacity="0.77"></circle><circle cx="1424" cy="485" r="2.5" fill="#FFF8ED" opacity="0.56"></circle><circle cx="391" cy="39" r="2" fill="#FFF8ED" opacity="0.95"></circle><circle cx="1439" cy="332" r="1.5" fill="#FFF8ED" opacity="0.74"></circle><circle cx="193" cy="292" r="2" fill="#FFF8ED" opacity="0.83"></circle><circle cx="840" cy="243" r="1.5" fill="#FFF8ED" opacity="0.67"></circle><circle cx="404" cy="485" r="3" fill="#FFF8ED" opacity="0.91"></circle><circle cx="98" cy="139" r="1.5" fill="#FFF8ED" opacity="0.77"></circle><circle cx="1307" cy="113" r="2.5" fill="#FFF8ED" opacity="0.96"></circle><circle cx="1290" cy="465" r="1.5" fill="#FFF8ED" opacity="0.74"></circle><circle cx="913" cy="236" r="2.5" fill="#FFF8ED" opacity="0.62"></circle><circle cx="989" cy="301" r="1.5" fill="#FFF8ED" opacity="0.74"></circle><circle cx="1242" cy="21" r="1.5" fill="#FFF8ED" opacity="0.89"></circle><circle cx="74" cy="47" r="3" fill="#FFF8ED" opacity="0.99"></circle><circle cx="1367" cy="67" r="3" fill="#FFF8ED" opacity="0.66"></circle><circle cx="503" cy="210" r="3" fill="#FFF8ED" opacity="0.79"></circle><circle cx="577" cy="123" r="2.5" fill="#FFF8ED" opacity="0.71"></circle><circle cx="204" cy="22" r="3" fill="#FFF8ED" opacity="0.90"></circle><circle cx="907" cy="43" r="3" fill="#FFF8ED" opacity="0.80"></circle><circle cx="1252" cy="225" r="1.5" fill="#FFF8ED" opacity="0.81"></circle><circle cx="691" cy="221" r="3" fill="#FFF8ED" opacity="0.88"></circle><circle cx="504" cy="533" r="3" fill="#FFF8ED" opacity="0.73"></circle><circle cx="392" cy="309" r="1.5" fill="#FFF8ED" opacity="0.90"></circle><circle cx="359" cy="90" r="1.5" fill="#FFF8ED" opacity="0.97"></circle><circle cx="599" cy="505" r="2.5" fill="#FFF8ED" opacity="0.56"></circle><circle cx="1105" cy="527" r="3" fill="#FFF8ED" opacity="0.83"></circle><circle cx="1174" cy="324" r="1.5" fill="#FFF8ED" opacity="0.91"></circle><circle cx="1147" cy="276" r="2" fill="#FFF8ED" opacity="0.89"></circle><circle cx="71" cy="70" r="1.5" fill="#FFF8ED" opacity="0.83"></circle><circle cx="601" cy="463" r="2.5" fill="#FFF8ED" opacity="0.92"></circle><circle cx="194" cy="476" r="3" fill="#FFF8ED" opacity="0.92"></circle><circle cx="1524" cy="333" r="1.5" fill="#FFF8ED" opacity="0.52"></circle><circle cx="1228" cy="296" r="2" fill="#FFF8ED" opacity="0.55"></circle><circle cx="1198" cy="525" r="1.5" fill="#FFF8ED" opacity="0.78"></circle><circle cx="1391" cy="117" r="1.5" fill="#FFF8ED" opacity="0.62"></circle><circle cx="288" cy="155" r="3" fill="#FFF8ED" opacity="0.63"></circle><circle cx="959" cy="527" r="3" fill="#FFF8ED" opacity="0.98"></circle><circle cx="601" cy="147" r="3" fill="#FFF8ED" opacity="0.92"></circle><circle cx="1547" cy="244" r="3" fill="#FFF8ED" opacity="0.58"></circle><circle cx="642" cy="499" r="2" fill="#FFF8ED" opacity="0.55"></circle><circle cx="1020" cy="120" r="54" fill="#FFF3BF"></circle><circle cx="1044" cy="106" r="50" fill="#14204A"></circle><g fill="#3A4C86"><circle cx="40.0" cy="170.0" r="78.0"></circle><circle cx="111.5" cy="133.6" r="91.0"></circle><circle cx="196.0" cy="157.0" r="75.4"></circle><circle cx="261.0" cy="180.4" r="54.6"></circle><circle cx="-25.0" cy="185.6" r="52.0"></circle><rect x="-77.0" y="180.4" width="390.0" height="57.2" rx="28.6"></rect></g><g fill="#3A4C86"><circle cx="1330.0" cy="190.0" r="75.0"></circle><circle cx="1398.75" cy="155.0" r="87.5"></circle><circle cx="1480.0" cy="177.5" r="72.5"></circle><circle cx="1542.5" cy="200.0" r="52.5"></circle><circle cx="1267.5" cy="205.0" r="50.0"></circle><rect x="1217.5" y="200.0" width="375.0" height="55.0" rx="27.5"></rect></g><g fill="#3A4C86"><circle cx="560.0" cy="120.0" r="33.0"></circle><circle cx="590.25" cy="104.6" r="38.5"></circle><circle cx="626.0" cy="114.5" r="31.900000000000002"></circle><circle cx="653.5" cy="124.4" r="23.1"></circle><circle cx="532.5" cy="126.6" r="22.0"></circle><rect x="510.5" y="124.4" width="165.0" height="24.200000000000003" rx="12.100000000000001"></rect></g><path d="M0 700 C200 640 420 650 600 690 S1000 700 1200 660 S1500 640 1600 660 V900 H0Z" fill="#3F6E63" stroke="#0B1530" stroke-width="2" opacity="0.95"></path><circle cx="260.0" cy="712.0" r="31.4" fill="#0B1530"></circle><circle cx="294.0" cy="703.5" r="36.5" fill="#0B1530"></circle><circle cx="332.25" cy="712.0" r="29.7" fill="#0B1530"></circle><circle cx="362.0" cy="718.8" r="24.599999999999998" fill="#0B1530"></circle><circle cx="231.1" cy="718.8" r="24.599999999999998" fill="#0B1530"></circle><circle cx="260.0" cy="712.0" r="28.9" fill="#2C6E5F"></circle><circle cx="294.0" cy="703.5" r="34.0" fill="#2C6E5F"></circle><circle cx="332.25" cy="712.0" r="27.2" fill="#2C6E5F"></circle><circle cx="362.0" cy="718.8" r="22.099999999999998" fill="#2C6E5F"></circle><circle cx="231.1" cy="718.8" r="22.099999999999998" fill="#2C6E5F"></circle><circle cx="1290.0" cy="700.0" r="31.4" fill="#0B1530"></circle><circle cx="1324.0" cy="691.5" r="36.5" fill="#0B1530"></circle><circle cx="1362.25" cy="700.0" r="29.7" fill="#0B1530"></circle><circle cx="1392.0" cy="706.8" r="24.599999999999998" fill="#0B1530"></circle><circle cx="1261.1" cy="706.8" r="24.599999999999998" fill="#0B1530"></circle><circle cx="1290.0" cy="700.0" r="28.9" fill="#2C6E5F"></circle><circle cx="1324.0" cy="691.5" r="34.0" fill="#2C6E5F"></circle><circle cx="1362.25" cy="700.0" r="27.2" fill="#2C6E5F"></circle><circle cx="1392.0" cy="706.8" r="22.099999999999998" fill="#2C6E5F"></circle><circle cx="1261.1" cy="706.8" r="22.099999999999998" fill="#2C6E5F"></circle><circle cx="470.0" cy="722.0" r="21.200000000000003" fill="#0B1530"></circle><circle cx="492.0" cy="716.5" r="24.5" fill="#0B1530"></circle><circle cx="516.75" cy="722.0" r="20.1" fill="#0B1530"></circle><circle cx="536.0" cy="726.4" r="16.8" fill="#0B1530"></circle><circle cx="451.3" cy="726.4" r="16.8" fill="#0B1530"></circle><circle cx="470.0" cy="722.0" r="18.700000000000003" fill="#357A69"></circle><circle cx="492.0" cy="716.5" r="22.0" fill="#357A69"></circle><circle cx="516.75" cy="722.0" r="17.6" fill="#357A69"></circle><circle cx="536.0" cy="726.4" r="14.3" fill="#357A69"></circle><circle cx="451.3" cy="726.4" r="14.3" fill="#357A69"></circle><circle cx="1120.0" cy="716.0" r="21.200000000000003" fill="#0B1530"></circle><circle cx="1142.0" cy="710.5" r="24.5" fill="#0B1530"></circle><circle cx="1166.75" cy="716.0" r="20.1" fill="#0B1530"></circle><circle cx="1186.0" cy="720.4" r="16.8" fill="#0B1530"></circle><circle cx="1101.3" cy="720.4" r="16.8" fill="#0B1530"></circle><circle cx="1120.0" cy="716.0" r="18.700000000000003" fill="#357A69"></circle><circle cx="1142.0" cy="710.5" r="22.0" fill="#357A69"></circle><circle cx="1166.75" cy="716.0" r="17.6" fill="#357A69"></circle><circle cx="1186.0" cy="720.4" r="14.3" fill="#357A69"></circle><circle cx="1101.3" cy="720.4" r="14.3" fill="#357A69"></circle><path d="M98.8 770 C102.0 674.0 103.6 610.0 134.0 530.0 L145.2 538.0 C121.2 610.0 119.6 674.0 122.8 770 Z" fill="#7A5338" stroke="#0B1530" stroke-width="3" stroke-linejoin="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#7A5338" stroke-width="11.200000000000001" stroke-linecap="round"></path><path d="M110 658.0 q-32.0 -30 -56.0 -70" fill="none" stroke="#0B1530" stroke-width="17.200000000000003" stroke-linecap="round" opacity="0"></path><g><circle cx="110.0" cy="506.0" r="99.0" fill="#0B1530"></circle><circle cx="38.0" cy="546.0" r="79.0" fill="#0B1530"></circle><circle cx="182.0" cy="546.0" r="79.0" fill="#0B1530"></circle><circle cx="62.0" cy="442.0" r="75.0" fill="#0B1530"></circle><circle cx="158.0" cy="442.0" r="75.0" fill="#0B1530"></circle><circle cx="110.0" cy="394.0" r="67.0" fill="#0B1530"></circle><circle cx="14.0" cy="482.0" r="59.0" fill="#0B1530"></circle><circle cx="206.0" cy="482.0" r="59.0" fill="#0B1530"></circle><circle cx="110.0" cy="570.0" r="75.0" fill="#0B1530"></circle><circle cx="110.0" cy="506.0" r="96.0" fill="#2F8A72"></circle><circle cx="38.0" cy="546.0" r="76.0" fill="#2F8A72"></circle><circle cx="182.0" cy="546.0" r="76.0" fill="#2F8A72"></circle><circle cx="62.0" cy="442.0" r="72.0" fill="#2F8A72"></circle><circle cx="158.0" cy="442.0" r="72.0" fill="#2F8A72"></circle><circle cx="110.0" cy="394.0" r="64.0" fill="#2F8A72"></circle><circle cx="14.0" cy="482.0" r="56.0" fill="#2F8A72"></circle><circle cx="206.0" cy="482.0" r="56.0" fill="#2F8A72"></circle><circle cx="110.0" cy="570.0" r="72.0" fill="#2F8A72"></circle><circle cx="100.4" cy="494.8" r="52.800000000000004" fill="#3FA084"></circle><circle cx="28.4" cy="534.8" r="41.800000000000004" fill="#3FA084"></circle><circle cx="172.4" cy="534.8" r="41.800000000000004" fill="#3FA084"></circle><circle cx="52.4" cy="430.8" r="39.6" fill="#3FA084"></circle><circle cx="148.4" cy="430.8" r="39.6" fill="#3FA084"></circle><circle cx="100.4" cy="382.8" r="35.2" fill="#3FA084"></circle><path d="M93.1626484746612 502.2237768698861 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M31.62990313727532 540.0282160266912 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M171.94822413781407 548.2392896735524 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M36.655965592790615 448.2082005293038 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M131.99986107014354 446.1420791425468 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M85.0353735543878 388.5399643736282 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M0.38461405256044756 497.15185949081706 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M182.76166275678867 480.2506910089964 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M102.87786311697886 588.5358503887961 q11.200000000000001 -12.8 22.400000000000002 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M1478.1 760 C1481.5 658.0 1483.2 590.0 1464.5 505.0 L1452.6 513.5 C1478.1 590.0 1500.2 658.0 1503.6 760 Z" fill="#7A5338" stroke="#0B1530" stroke-width="3" stroke-linejoin="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#7A5338" stroke-width="11.9" stroke-linecap="round"></path><path d="M1490 641.0 q34.0 -30 59.5 -70" fill="none" stroke="#0B1530" stroke-width="17.9" stroke-linecap="round" opacity="0"></path><g><circle cx="1490.0" cy="479.5" r="105.0" fill="#0B1530"></circle><circle cx="1413.5" cy="522.0" r="83.75" fill="#0B1530"></circle><circle cx="1566.5" cy="522.0" r="83.75" fill="#0B1530"></circle><circle cx="1439.0" cy="411.5" r="79.5" fill="#0B1530"></circle><circle cx="1541.0" cy="411.5" r="79.5" fill="#0B1530"></circle><circle cx="1490.0" cy="360.5" r="71.0" fill="#0B1530"></circle><circle cx="1388.0" cy="454.0" r="62.5" fill="#0B1530"></circle><circle cx="1592.0" cy="454.0" r="62.5" fill="#0B1530"></circle><circle cx="1490.0" cy="547.5" r="79.5" fill="#0B1530"></circle><circle cx="1490.0" cy="479.5" r="102.0" fill="#2F8A72"></circle><circle cx="1413.5" cy="522.0" r="80.75" fill="#2F8A72"></circle><circle cx="1566.5" cy="522.0" r="80.75" fill="#2F8A72"></circle><circle cx="1439.0" cy="411.5" r="76.5" fill="#2F8A72"></circle><circle cx="1541.0" cy="411.5" r="76.5" fill="#2F8A72"></circle><circle cx="1490.0" cy="360.5" r="68.0" fill="#2F8A72"></circle><circle cx="1388.0" cy="454.0" r="59.5" fill="#2F8A72"></circle><circle cx="1592.0" cy="454.0" r="59.5" fill="#2F8A72"></circle><circle cx="1490.0" cy="547.5" r="76.5" fill="#2F8A72"></circle><circle cx="1479.8" cy="467.6" r="56.1" fill="#3FA084"></circle><circle cx="1403.3" cy="510.1" r="44.4125" fill="#3FA084"></circle><circle cx="1556.3" cy="510.1" r="44.4125" fill="#3FA084"></circle><circle cx="1428.8" cy="399.6" r="42.075" fill="#3FA084"></circle><circle cx="1530.8" cy="399.6" r="42.075" fill="#3FA084"></circle><circle cx="1479.8" cy="348.6" r="37.400000000000006" fill="#3FA084"></circle><path d="M1480.721500252995 482.8012441208607 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1417.7926735901592 514.8858347483782 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1566.787927607655 522.1158762683674 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1415.0046728341529 406.50431908283144 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1522.5883820194656 427.27975918382094 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1467.2446969174139 369.3026048689584 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1380.82305794349 456.5788268960905 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1581.7233118341248 447.36797200545635 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path><path d="M1463.1264397788518 545.1272717063749 q11.9 -13.6 23.8 0" fill="none" stroke="#0B1530" stroke-width="2.2" stroke-linecap="round"></path></g><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700 V900 H0Z" fill="#2F5B50"></path><path d="M0 740 C260 700 520 712 800 728 S1300 720 1600 700" fill="none" stroke="#264A41" stroke-width="2"></path><path d="M1081.2346861456517 817.7249612653694 l3 -11.1079064178086 M1086.7886393545562 817.7249612653694 l1 -14.810541890411466 M1093.2682514316111 817.7249612653694 l4 -10.182247549657882" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M470.99041279395715 867.2412300055363 l3 -12.955173281901942 M477.4679994349081 867.2412300055363 l1 -17.273564375869256 M485.0251838493509 867.2412300055363 l4 -11.875575508410114" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M382.473788343248 837.5472008849206 l3 -12.120943218294968 M388.5342599523955 837.5472008849206 l1 -16.16125762439329 M395.60481016306755 837.5472008849206 l4 -11.110864616770387" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1392.8985920698376 858.4751140742944 l3 -10.982101271472896 M1398.389642705574 858.4751140742944 l1 -14.642801695297194 M1404.7958684472667 858.4751140742944 l4 -10.066926165516822" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.5417629584188 775.9388800644199 l3 -11.60698954456909 M1566.3452577307032 775.9388800644199 l1 -15.475986059425454 M1573.116001631702 775.9388800644199 l4 -10.639740415855" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1203.4608053828765 780.5179121791681 l3 -11.947022882283868 M1209.4343168240184 780.5179121791681 l1 -15.929363843045156 M1216.4034135053505 780.5179121791681 l4 -10.951437642093545" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M53.88498450401926 850.2091406321433 l3 -13.269940157821503 M60.519954582930005 850.2091406321433 l1 -17.693253543762005 M68.26075300832588 850.2091406321433 l4 -12.164111811336378" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M493.6940369502188 853.864874446944 l3 -12.452975410104088 M499.9205246552708 853.864874446944 l1 -16.603967213472117 M507.18476031116484 853.864874446944 l4 -11.41522745926208" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.0313341403235 887.5319478395716 l3 -11.875672019614294 M1341.9691701501306 887.5319478395716 l1 -15.834229359485725 M1348.8966454949054 887.5319478395716 l4 -10.886032684646436" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1053.998754291305 768.1903727256247 l3 -12.967161702261233 M1060.4823351424354 768.1903727256247 l1 -17.28954893634831 M1068.0465128020878 768.1903727256247 l4 -11.886564893739465" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1307.4451259597142 798.4203968327101 l3 -11.451798923744212 M1313.1710254215864 798.4203968327101 l1 -15.26906523165895 M1319.8512414604372 798.4203968327101 l4 -10.497482346765528" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1061.9669204985419 763.0459952875044 l3 -11.816137374238878 M1067.8749891856614 763.0459952875044 l1 -15.754849832318502 M1074.7677359873007 763.0459952875044 l4 -10.83145925971897" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M262.28875210861105 775.8079322550338 l3 -9.882981212790291 M267.2302427150062 775.8079322550338 l1 -13.177308283720388 M272.9953150891339 775.8079322550338 l4 -9.059399445057766" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1221.9804140882031 777.4609299725224 l3 -10.78855120174519 M1227.3746896890757 777.4609299725224 l1 -14.384734935660251 M1233.6680112234271 777.4609299725224 l4 -9.889505268266422" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M120.77187421096087 820.6402991281597 l3 -12.237311563891378 M126.89052999290656 820.6402991281597 l1 -16.31641541852184 M134.02896173850988 820.6402991281597 l4 -11.217535600233765" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1404.249372003385 870.6027781078251 l3 -13.747125454552872 M1411.1229347306612 870.6027781078251 l1 -18.329500606070496 M1419.142091245817 870.6027781078251 l4 -12.601531666673466" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M437.92563549317424 816.0650298235793 l3 -11.3221015935918 M443.58668628997015 816.0650298235793 l1 -15.096135458122399 M450.1912455528987 816.0650298235793 l4 -10.37859312745915" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1407.8255766186155 889.2937125351389 l3 -10.324420347797323 M1412.9877867925143 889.2937125351389 l1 -13.765893797063098 M1419.0103653287292 889.2937125351389 l4 -9.46405198548088" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M274.80169011681375 791.3141770206373 l3 -10.720013201668133 M280.1616967176478 791.3141770206373 l1 -14.29335093555751 M286.41503775195423 791.3141770206373 l4 -9.826678768195789" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M412.6539620740596 760.5526364569836 l3 -11.610943205401576 M418.4594336767604 760.5526364569836 l1 -15.4812576072021 M425.23248387991134 760.5526364569836 l4 -10.643364604951444" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1516.907108254326 853.216643713357 l3 -12.074358878739737 M1522.944287693696 853.216643713357 l1 -16.09914517165298 M1529.9876637062941 853.216643713357 l4 -11.068162305511425" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M77.49272678780487 881.4369563578235 l3 -13.343853555389149 M84.16465356549945 881.4369563578235 l1 -17.791804740518867 M91.94856813947645 881.4369563578235 l4 -12.231865759106721" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1391.5654821131104 867.7128713615364 l3 -11.483418753078091 M1397.3071914896493 867.7128713615364 l1 -15.31122500410412 M1404.005852428945 867.7128713615364 l4 -10.526467190321583" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M629.9364051022425 773.9775076508938 l3 -12.644589915291403 M636.2587000598882 773.9775076508938 l1 -16.859453220388538 M643.6347108438082 773.9775076508938 l4 -11.59087408901712" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M92.5284723964724 769.0919281388084 l3 -10.60206329014159 M97.82950404154319 769.0919281388084 l1 -14.136084386855453 M104.01404096079246 769.0919281388084 l4 -9.718558015963124" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M253.11685850290698 805.9072430513663 l3 -9.852362898673281 M258.0430399522436 805.9072430513663 l1 -13.13648386489771 M263.79025164313634 805.9072430513663 l4 -9.031332657117176" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M-6.351434935501701 780.4207658577228 l3 -10.087028966508464 M-1.3079204522474692 780.4207658577228 l1 -13.449371955344619 M4.576179778215802 780.4207658577228 l4 -9.246443219299426" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M572.5780116477174 763.4426196999297 l3 -13.796795411394333 M579.4764093534145 763.4426196999297 l1 -18.395727215192444 M587.5245400100613 763.4426196999297 l4 -12.647062460444806" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M975.3031556405833 780.0543155196704 l3 -10.810837231473972 M980.7085742563204 780.0543155196704 l1 -14.414449641965295 M987.0148959746801 780.0543155196704 l4 -9.90993412885114" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M549.0301785474834 809.1620643363182 l3 -10.189642707658535 M554.1249999013127 809.1620643363182 l1 -13.586190276878048 M560.0689581474469 809.1620643363182 l4 -9.340505815353659" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1350.4079161060722 894.0688674301364 l3 -11.836749403967682 M1356.326290808056 894.0688674301364 l1 -15.782332538623576 M1363.2310612937038 894.0688674301364 l4 -10.850353620303709" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M767.4084498924369 771.5944293100823 l3 -10.09050056039121 M772.4537001726325 771.5944293100823 l1 -13.454000747188278 M778.3398254995274 771.5944293100823 l4 -9.24962551369194" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M539.165003978814 795.7421803818193 l3 -13.57850581498349 M545.9542568863056 795.7421803818193 l1 -18.104674419977986 M553.875051945046 795.7421803818193 l4 -12.446963663734865" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M248.85862300909136 763.1179223411085 l3 -14.164730749798569 M255.94098838399063 763.1179223411085 l1 -18.886307666398093 M264.2037479880398 763.1179223411085 l4 -12.98433652064869" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M837.0736803045769 779.7913427513772 l3 -12.207227644234148 M843.1772941266939 779.7913427513772 l1 -16.27630352564553 M850.2981769191639 779.7913427513772 l4 -11.189958673881303" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M33.73678229876893 831.2947745266714 l3 -14.29680596505107 M40.88518528129446 831.2947745266714 l1 -19.062407953401426 M49.224988760907586 831.2947745266714 l4 -13.10540546796348" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1374.0844798323362 853.9865660975532 l3 -10.853352946700937 M1379.5111563056867 853.9865660975532 l1 -14.471137262267916 M1385.842278857929 853.9865660975532 l4 -9.948906867809193" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M577.8494655109996 782.5506746621354 l3 -13.30530196032975 M584.5021164911645 782.5506746621354 l1 -17.740402613773 M592.2635426346902 782.5506746621354 l4 -12.196526796968937" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M518.4671560867444 790.11062586893 l3 -13.495253984513255 M525.2147830790009 790.11062586893 l1 -17.993671979351006 M533.087014569967 790.11062586893 l4 -12.370649485803817" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1566.902229474111 875.1048878307992 l3 -13.469177206971203 M1573.6368180775967 875.1048878307992 l1 -17.95890294262827 M1581.4938381149966 875.1048878307992 l4 -12.346745773056936" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1302.207142952496 859.8828577507214 l3 -10.688349552151607 M1307.5513177285718 859.8828577507214 l1 -14.251132736202143 M1313.7861883006603 859.8828577507214 l4 -9.797653756138974" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M39.07410186122774 763.7715051819787 l3 -10.941208987435344 M44.54470635494541 763.7715051819787 l1 -14.588278649913791 M50.92707826428269 763.7715051819787 l4 -10.029441571815731" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M405.21813298411826 853.4904621295167 l3 -14.191272366438422 M412.31376916733745 853.4904621295167 l1 -18.921696488584562 M420.5920113810932 853.4904621295167 l4 -13.008666335901886" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1573.2940582914182 888.92508522838 l3 -11.350252249736958 M1578.9691844162867 888.92508522838 l1 -15.133669666315942 M1585.5901648953 888.92508522838 l4 -10.40439789559221" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M345.71025707103814 790.6241866086483 l3 -10.544189584412724 M350.9823518632445 790.6241866086483 l1 -14.058919445883632 M357.1331291208186 790.6241866086483 l4 -9.665507119044996" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M317.7163945607276 844.2489636541054 l3 -13.921480021843749 M324.6771345716495 844.2489636541054 l1 -18.561973362458332 M332.79799791772507 844.2489636541054 l4 -12.761356686690103" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1336.2073139097724 824.7289125453077 l3 -12.734294605636842 M1342.574461212591 824.7289125453077 l1 -16.979059474182456 M1350.0027997325458 824.7289125453077 l4 -11.673103388500438" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1270.9161176788007 771.4450956708013 l3 -12.770811120983492 M1277.3015232392922 771.4450956708013 l1 -17.027748161311322 M1284.751163059866 771.4450956708013 l4 -11.706576860901535" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1446.842970611299 865.6108893532421 l3 -13.2006742071862 M1453.4433077148922 865.6108893532421 l1 -17.600898942914935 M1461.1437010024176 865.6108893532421 l4 -12.100618023254018" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M755.9271579711354 784.1004319755724 l3 -13.387850068897327 M762.6210830055842 784.1004319755724 l1 -17.85046675852977 M770.4306622124409 784.1004319755724 l4 -12.272195896489217" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M522.518216458633 868.1111818010532 l3 -14.263954987114358 M529.6501939521901 868.1111818010532 l1 -19.01860664948581 M537.9708343613402 868.1111818010532 l4 -13.075292071521496" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1507.9311986319187 857.8478198606191 l3 -10.416017567865099 M1513.1392074158512 857.8478198606191 l1 -13.888023423820131 M1519.2152176637726 857.8478198606191 l4 -9.548016103876341" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M193.96586097023658 780.4053445515011 l3 -13.943290059519548 M200.93750599999635 780.4053445515011 l1 -18.59105341269273 M209.0710918680494 780.4053445515011 l4 -12.781349221226252" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1281.3583377202326 779.733531680423 l3 -13.567250296921857 M1288.1419628686936 779.733531680423 l1 -18.089667062562476 M1296.0561922085647 779.733531680423 l4 -12.436646105511702" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1560.9682054763448 848.7312195193626 l3 -11.281956058356014 M1566.6091835055227 848.7312195193626 l1 -15.04260807780802 M1573.1903245395638 848.7312195193626 l4 -10.341793053493014" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M871.4104929767472 777.6828200212758 l3 -9.668366103149307 M876.2446760283218 777.6828200212758 l1 -12.891154804199076 M881.8845562551588 777.6828200212758 l4 -8.862668927886865" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1545.339224229706 847.7060804059671 l3 -12.127589026075468 M1551.4030187427438 847.7060804059671 l1 -16.170118701433957 M1558.477445674621 847.7060804059671 l4 -11.116956607235846" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M1484.6101107223167 818.5642739622606 l3 -13.784366054349139 M1491.5022937494912 818.5642739622606 l1 -18.379154739132186 M1499.5431739478615 818.5642739622606 l4 -12.635668883153379" stroke="#3F7A5A" stroke-width="2" stroke-linecap="round" fill="none"></path><path d="M90 827.2671849415034 v19.984758589134437" stroke="#5DA34A" stroke-width="2.4"></path><path d="M90 839.9847585891345 q-9.08398117687929 -4 -10.900777412255149 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="90.0" cy="811.8244169408086" r="5.450388706127574" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="97.77544154295622" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="94.80548715108486" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="85.19451284891514" cy="826.6141856338097" r="5.450388706127574" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="82.22455845704378" cy="817.4736058957859" r="5.450388706127574" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="90" cy="820" r="3.633592470751716" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M130 819.9031199664086 v21.733579907623444" stroke="#5DA34A" stroke-width="2.4"></path><path d="M130 833.7335799076235 q-9.878899958010656 -4 -11.854679949612787 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="130.0" cy="803.1089900377904" r="5.927339974806394" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="138.45585296100455" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="135.22600453377225" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="124.77399546622775" cy="819.1929781565846" r="5.927339974806394" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="121.54414703899545" cy="809.2525268245203" r="5.927339974806394" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="130" cy="812" r="3.9515599832042625" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M380 809.0328314826447 v24.840286577273048" stroke="#5DA34A" stroke-width="2.4"></path><path d="M380 824.840286577273 q-11.291039353305932 -4 -13.549247223967118 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="380.0" cy="789.8380645820247" r="6.774623611983559" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="389.66457489743595" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="385.97303577343445" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="374.02696422656555" cy="808.2211784488827" r="6.774623611983559" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="370.33542510256405" cy="796.8597892601049" r="6.774623611983559" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="380" cy="800" r="4.516415741322373" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M420 815.8224755086485 v21.51180764878339" stroke="#5DA34A" stroke-width="2.4"></path><path d="M420 829.5118076487834 q-9.77809438581063 -4 -11.733713262972756 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="420.0" cy="799.1997150527704" r="5.866856631486378" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="428.3695683443168" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="425.17267770795297" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="414.82732229204703" cy="815.1195800776508" r="5.866856631486378" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="411.6304316556832" cy="805.280562395964" r="5.866856631486378" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="420" cy="808" r="3.9112377543242522" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M260 879.2020679914547 v25.305686976500496" stroke="#5DA34A" stroke-width="2.4"></path><path d="M260 895.3056869765005 q-11.502584989318407 -4 -13.803101987182089 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="260.0" cy="859.6476735096135" r="6.901550993591044" fill="#FFFFFF" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="269.84564756749705" cy="866.8009551831526" r="6.901550993591044" fill="#FFFFFF" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="266.0849448379659" cy="878.3752080620407" r="6.901550993591044" fill="#FFFFFF" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="253.9150551620341" cy="878.3752080620407" r="6.901550993591044" fill="#FFFFFF" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="250.15435243250292" cy="866.8009551831526" r="6.901550993591044" fill="#FFFFFF" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="260" cy="870" r="4.601033995727363" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M300 871.3840409351574 v25.80611257168267" stroke="#5DA34A" stroke-width="2.4"></path><path d="M300 887.8061125716827 q-11.73005116894667 -4 -14.076061402736002 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="300.0" cy="851.442953947948" r="7.038030701368001" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="310.0403474406321" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="306.20527597716864" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="293.79472402283136" cy="870.540829666509" r="7.038030701368001" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="289.9596525593679" cy="858.737693359517" r="7.038030701368001" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="300" cy="862" r="4.692020467578668" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M1240 824.3544896028905 v25.7248464079489" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1240 840.7248464079489 q-11.693112003613136 -4 -14.031734404335761 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1240.0" cy="804.4761991967482" r="7.015867202167881" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1250.0087293301249" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1246.1857349102152" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1233.8142650897848" cy="823.5139336952475" r="7.015867202167881" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1229.9912706698751" cy="811.7479667063785" r="7.015867202167881" fill="#FC8A6E" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1240" cy="815" r="4.677244801445254" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M1280 829.1561128778034 v25.179310413959314" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1280 845.1793104139593 q-11.445141097254234 -4 -13.734169316705081 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1280.0" cy="809.6993730124711" r="6.867084658352541" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1289.796478418415" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1286.0545566326352" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1273.9454433673648" cy="828.333382285628" r="6.867084658352541" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1270.203521581585" cy="816.8169312081363" r="6.867084658352541" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1280" cy="820" r="4.578056438901694" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M1450 868.2095078497017 v22.57614658667983" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1450 882.5761465866798 q-10.261884812127196 -4 -12.314261774552634 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1450.0" cy="850.7643036690855" r="6.157130887276317" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1458.7836691780394" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1455.4286060979632" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1444.5713939020368" cy="867.4718352865962" r="6.157130887276317" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1441.2163308219606" cy="857.146012878861" r="6.157130887276317" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1450" cy="860" r="4.104753924850878" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M1500 857.5138318216531 v20.66303750954602" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1500 870.663037509546 q-9.392289777066372 -4 -11.270747732479645 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1500.0" cy="841.5469392006403" r="5.6353738662398225" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1508.0393385558702" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1504.9685844745952" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1495.0314155254048" cy="856.8386698411667" r="5.6353738662398225" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1491.9606614441298" cy="847.3878605585131" r="5.6353738662398225" fill="#B89AF2" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1500" cy="850" r="3.7569159108265486" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M1420 808.4564158054092 v23.255143464875296" stroke="#5DA34A" stroke-width="2.4"></path><path d="M1420 823.2551434648753 q-10.570519756761499 -4 -12.684623708113797 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="1420.0" cy="790.4865322189147" r="6.342311854056899" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1429.0478455257653" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1425.5918760598815" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1414.4081239401185" cy="807.6965571103366" r="6.342311854056899" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1410.9521544742347" cy="797.0601767802061" r="6.342311854056899" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="1420" cy="800" r="4.228207902704599" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M700 889.2947334368251 v25.560516951269094" stroke="#5DA34A" stroke-width="2.4"></path><path d="M700 905.560516951269 q-11.618416796031406 -4 -13.942100155237686 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="700.0" cy="869.5434248835718" r="6.971050077618843" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="709.9447939026088" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="706.146220642925" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="693.853779357075" cy="888.4595469721487" r="6.971050077618843" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="690.0552060973912" cy="876.7687405860655" r="6.971050077618843" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="700" cy="880" r="4.647366718412562" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M980 893.6605311334837 v23.816460617079994" stroke="#5DA34A" stroke-width="2.4"></path><path d="M980 908.81646061708 q-10.825663916854541 -4 -12.99079670022545 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="980.0" cy="875.2569024748309" r="6.495398350112725" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="989.2662363902112" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="985.7268490369416" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="974.2731509630584" cy="892.8823314757143" r="6.495398350112725" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="970.7337636097888" cy="881.9892172868703" r="6.495398350112725" fill="#FFD447" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="980" cy="885" r="4.330265566741817" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M600 800 L1000 800 L1080 892 L520 892 Z" fill="url(#jgingnight)" stroke="#0B1530" stroke-width="2.5" stroke-linejoin="round"></path><path d="M680 830 L800 838 L800 872 L668 866 Z" fill="#FFFFFF" stroke="#0B1530" stroke-width="2.2" stroke-linejoin="round"></path><path d="M800 838 L920 830 L932 866 L800 872 Z" fill="#FFFFFF" stroke="#0B1530" stroke-width="2.2" stroke-linejoin="round"></path><path d="M735 852.0 v16.5" stroke="#5DA34A" stroke-width="2.4"></path><path d="M735 862.5 q-7.5 -4 -9.0 -12" fill="#7CC05A" stroke="#5DA34A" stroke-width="1.6"></path><circle cx="735.0" cy="839.25" r="4.5" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="741.4196314849922" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="738.9675504529741" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="731.0324495470259" cy="851.4608647120309" r="4.5" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="728.5803685150078" cy="843.9141352879691" r="4.5" fill="#FF9EC4" stroke="#0B1530" stroke-width="1.3"></circle><circle cx="735" cy="846" r="3.0" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><path d="M840 862 a28 22 0 0 1 56 0" fill="none" stroke="#FC8A6E" stroke-width="3"></path><path d="M846 862 a22 16 0 0 1 44 0" fill="none" stroke="#FFD447" stroke-width="3"></path><path d="M852 862 a16 11 0 0 1 32 0" fill="none" stroke="#55C9D0" stroke-width="3"></path><circle cx="905" cy="844" r="6" fill="#FFD447" stroke="#0B1530" stroke-width="1.2"></circle><g transform="translate(620 880) rotate(-12)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FC644E" stroke="#0B1530" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FC644E" stroke="#0B1530" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(960 878) rotate(14)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#B89AF2" stroke="#0B1530" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#B89AF2" stroke="#0B1530" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(720 884) rotate(6)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#FFD447" stroke="#0B1530" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#FFD447" stroke="#0B1530" stroke-width="1.6" stroke-linejoin="round"></path></g><g transform="translate(1010 860) rotate(-20)"><rect x="-22" y="-5" width="38" height="10" rx="2" fill="#55C9D0" stroke="#0B1530" stroke-width="1.6"></rect><path d="M16 -5 L26 0 L16 5 Z" fill="#55C9D0" stroke="#0B1530" stroke-width="1.6" stroke-linejoin="round"></path></g></svg>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/scenes/Night.astro", void 0);
// src/assets/family/walking.png
var walking_default = createImageAsset({
	"src": "/_astro/walking.C7OUuW2J.png",
	"width": 1536,
	"height": 1024,
	"format": "png"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/family/walking.png", true);
// src/assets/family/coloring.png
var coloring_default = createImageAsset({
	"src": "/_astro/coloring.D0upPO6C.png",
	"width": 1536,
	"height": 1024,
	"format": "png"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/family/coloring.png", true);
// src/assets/family/sunset.png
var sunset_default = createImageAsset({
	"src": "/_astro/sunset.BTExfSRc.png",
	"width": 1536,
	"height": 1024,
	"format": "png"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/family/sunset.png", true);
// src/components/Hero.astro
var $$Hero = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<header class="hero" id="top" data-scene="day" data-astro-cid-ge2uvauf>${renderComponent($$result, "Morning", $$Morning, { "data-astro-cid-ge2uvauf": true })}${renderComponent($$result, "Day", $$Day, { "data-astro-cid-ge2uvauf": true })}${renderComponent($$result, "Golden", $$Golden, { "data-astro-cid-ge2uvauf": true })}${renderComponent($$result, "Night", $$Night, { "data-astro-cid-ge2uvauf": true })}${renderComponent($$result, "Image", $$Image, {
		"src": walking_default,
		"alt": "Illustration: a mom, dad and their daughter walking hand in hand toward the blanket, seen from behind",
		"class": "family family--morning",
		"widths": [
			320,
			500,
			1e3
		],
		"sizes": "(max-width: 700px) 70vw, 500px",
		"data-astro-cid-ge2uvauf": true
	})}${renderComponent($$result, "Image", $$Image, {
		"src": coloring_default,
		"alt": "Illustration: a mom, dad and their daughter sitting on the blanket with crayons, seen from behind",
		"class": "family family--day",
		"widths": [
			320,
			520,
			1040
		],
		"sizes": "(max-width: 700px) 80vw, 520px",
		"loading": "eager",
		"data-astro-cid-ge2uvauf": true
	})}${renderComponent($$result, "Image", $$Image, {
		"src": sunset_default,
		"alt": "Illustration: a mom with her arm around her daughter, next to dad, watching the sunset, seen from behind",
		"class": "family family--golden",
		"widths": [
			320,
			470,
			940
		],
		"sizes": "(max-width: 700px) 75vw, 470px",
		"data-astro-cid-ge2uvauf": true
	})}<nav aria-label="Main" class="nav" data-astro-cid-ge2uvauf><div class="nav__side" data-astro-cid-ge2uvauf><a href="#books" data-astro-cid-ge2uvauf>Books</a><a href="#inside" data-astro-cid-ge2uvauf>Inside a page</a></div><a href="#top" class="logo" data-astro-cid-ge2uvauf>Juliú</a><div class="nav__side" data-astro-cid-ge2uvauf><a href="#story" data-astro-cid-ge2uvauf>Our story</a><a href="#free" data-astro-cid-ge2uvauf>Free page</a></div></nav><div class="copy" data-astro-cid-ge2uvauf><h1 data-astro-cid-ge2uvauf>Small moments.<br data-astro-cid-ge2uvauf>Big memories.</h1><p class="sub" data-astro-cid-ge2uvauf>Coloring books for ages 2–5, made to share with Mom &amp; Dad.</p><div class="ctas" data-astro-cid-ge2uvauf><a href="#books" class="cta" data-astro-cid-ge2uvauf>See the books</a><a href="#free" class="link" data-astro-cid-ge2uvauf>Get a free page →</a></div></div><p class="note hand" aria-hidden="true" data-astro-cid-ge2uvauf><span data-note="morning" data-astro-cid-ge2uvauf>here we go! ♡</span><span data-note="day" data-astro-cid-ge2uvauf>our Saturday spot ♡</span><span data-note="golden" data-astro-cid-ge2uvauf>best part of the day ♡</span><span data-note="night" data-astro-cid-ge2uvauf>asleep at home by now ♡</span></p><svg class="arrow" aria-hidden="true" width="90" height="60" viewBox="0 0 90 60" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-astro-cid-ge2uvauf><path d="M4 8c20 2 52 8 70 40" data-astro-cid-ge2uvauf></path><path d="M62 44l12 6 2-13" data-astro-cid-ge2uvauf></path></svg></header><script>
  (function () {
    var hero = document.getElementById('top');
    function sceneFor(h) {
      if (h >= 6 && h < 10) return 'morning';
      if (h >= 10 && h < 17) return 'day';
      if (h >= 17 && h < 20) return 'golden';
      return 'night';
    }
    var forced = new URLSearchParams(location.search).get('scene');
    function update() { hero.dataset.scene = forced || sceneFor(new Date().getHours()); }
    update();
    if (!forced) setInterval(update, 60000);
  })();
<\/script>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/Hero.astro", void 0);
// src/assets/pages/p-dance.jpg
var p_dance_default = createImageAsset({
	"src": "/_astro/p-dance.COjigKVE.jpg",
	"width": 1275,
	"height": 1650,
	"format": "jpg"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/pages/p-dance.jpg", true);
// src/components/HowItWorks.astro
var $$HowItWorks = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="inside" class="wrap inside" data-astro-cid-l43jfdkk><div data-astro-cid-l43jfdkk><h2 class="h2" data-astro-cid-l43jfdkk>Every page has three parts.</h2><p class="intro" data-astro-cid-l43jfdkk>This is activity 18 from <em data-astro-cid-l43jfdkk>Adventures with Mom</em>. A picture to color, a question to talk about, and one small thing to do together.</p><ol data-astro-cid-l43jfdkk>${[
		{
			n: 1,
			title: "Color",
			text: "Bold lines made for small hands. Coloring outside them counts too."
		},
		{
			n: 2,
			title: "Talk",
			html: "A question to ask while you color, like <em>What new move would you invent?</em>"
		},
		{
			n: 3,
			title: "Do it, then date it",
			text: "A tiny activity, then write down the date. The book turns into a diary of your days together."
		}
	].map((s) => renderTemplate`<li data-astro-cid-l43jfdkk><span class="dot" data-astro-cid-l43jfdkk>${s.n}</span><div data-astro-cid-l43jfdkk><h3 data-astro-cid-l43jfdkk>${s.title}</h3>${s.html ? renderTemplate`<p data-astro-cid-l43jfdkk>${unescapeHTML(s.html)}</p>` : renderTemplate`<p data-astro-cid-l43jfdkk>${s.text}</p>`}</div></li>`)}</ol></div><figure data-astro-cid-l43jfdkk><div class="page" data-astro-cid-l43jfdkk>${renderComponent($$result, "Image", $$Image, {
		"src": p_dance_default,
		"alt": "A real page from the book: Mom and daughter dancing, with a Let's Talk question and a Copy activity below",
		"widths": [460, 920],
		"sizes": "(max-width: 900px) 90vw, 460px",
		"data-astro-cid-l43jfdkk": true
	})}${[
		28,
		72,
		86
	].map((top, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<span class="tick"${addAttribute(`top:${top}%`, "style")} aria-hidden="true" data-astro-cid-l43jfdkk></span><span class="dot mark"${addAttribute(`top:calc(${top}% - 19px)`, "style")} aria-hidden="true" data-astro-cid-l43jfdkk>${i + 1}</span>` })}`)}</div><figcaption class="hand" data-astro-cid-l43jfdkk>her favorite page ♡</figcaption></figure></section>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/HowItWorks.astro", void 0);
// src/assets/books/dad.jpg
var dad_default = createImageAsset({
	"src": "/_astro/dad.C8qQnIpP.jpg",
	"width": 804,
	"height": 1056,
	"format": "jpg"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/books/dad.jpg", true);
// src/assets/books/mom.jpg
var mom_default = createImageAsset({
	"src": "/_astro/mom._A-VYHYP.jpg",
	"width": 804,
	"height": 1056,
	"format": "jpg"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/books/mom.jpg", true);
// src/assets/books/park.jpg
var park_default = createImageAsset({
	"src": "/_astro/park.BtL9RJHO.jpg",
	"width": 804,
	"height": 1056,
	"format": "jpg"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/books/park.jpg", true);
// src/data/books.ts
var books = [
	{
		title: "Adventures with Dad",
		blurb: "Scrambled eggs, puddle jumping, and wishing on stars.",
		url: "https://www.amazon.com/dp/B0HQF9P28Q",
		price: "$9.99",
		cover: dad_default,
		accent: "var(--coral)"
	},
	{
		title: "Adventures with Mom",
		blurb: "Smoothies, cookie dough, dance breaks, and the dog.",
		url: "https://www.amazon.com/dp/B0HRX2227H",
		price: "$9.99",
		cover: mom_default,
		accent: "var(--sunshine)"
	},
	{
		title: "Adventures at the Park",
		blurb: "Ducks, a nest in a tree, and one big splash. A real family day outdoors.",
		url: "",
		price: "$9.99",
		cover: park_default,
		accent: "var(--lime)"
	}
];
// src/components/Books.astro
var $$Books = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="books" class="books" data-astro-cid-gpv5se4v><div class="wrap inner" data-astro-cid-gpv5se4v><div class="head" data-astro-cid-gpv5se4v><h2 class="h2" data-astro-cid-gpv5se4v>Pick your adventure.</h2><span class="chip" data-astro-cid-gpv5se4v>Available on Amazon</span></div><div class="shelf" data-astro-cid-gpv5se4v>${books.map((b) => b.url ? renderTemplate`<a${addAttribute(b.url, "href")} target="_blank" rel="noopener" data-astro-cid-gpv5se4v>${renderComponent($$result, "Image", $$Image, {
		"src": b.cover,
		"alt": `${b.title} cover`,
		"widths": [300, 600],
		"sizes": "(max-width: 700px) 80vw, 330px",
		"data-astro-cid-gpv5se4v": true
	})}</a>` : renderTemplate`<div data-astro-cid-gpv5se4v>${renderComponent($$result, "Image", $$Image, {
		"src": b.cover,
		"alt": `${b.title} cover`,
		"widths": [300, 600],
		"sizes": "(max-width: 700px) 80vw, 330px",
		"data-astro-cid-gpv5se4v": true
	})}</div>`)}</div><div class="info" data-astro-cid-gpv5se4v>${books.map((b) => renderTemplate`<div data-astro-cid-gpv5se4v>${renderComponent($$result, "Image", $$Image, {
		"class": "m-cover",
		"src": b.cover,
		"alt": "",
		"widths": [300, 600],
		"sizes": "80vw",
		"data-astro-cid-gpv5se4v": true
	})}<h3 data-astro-cid-gpv5se4v>${b.title}</h3><p data-astro-cid-gpv5se4v>${b.blurb}</p><div class="buy" data-astro-cid-gpv5se4v>${b.url ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<a class="btn btn--sm btn--pop"${addAttribute(`background:${b.accent}`, "style")}${addAttribute(b.url, "href")} target="_blank" rel="noopener" data-astro-cid-gpv5se4v>Buy on Amazon</a><b data-astro-cid-gpv5se4v>${b.price}</b>` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<span class="btn btn--sm soon"${addAttribute(`background:${b.accent}`, "style")} data-astro-cid-gpv5se4v>Coming soon</span><a href="#free" class="notify" data-astro-cid-gpv5se4v>Tell me when it’s out</a>` })}`}</div></div>`)}</div></div></section>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/Books.astro", void 0);
// src/assets/pages/p-album.jpg
var p_album_default = createImageAsset({
	"src": "/_astro/p-album.DwYArLhN.jpg",
	"width": 1400,
	"height": 933,
	"format": "jpg"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/pages/p-album.jpg", true);
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const { name, fill = "var(--sunshine)", size = 60, class: cls, style } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg aria-hidden="true"${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24"${addAttribute(cls, "class")}${addAttribute(style, "style")}>${name === "star" && renderTemplate`<path d="M12 2l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 16.8 6.1 20l1.3-6.6L2.5 8.9l6.6-.8z"${addAttribute(fill, "fill")} stroke="#18264A" stroke-width="1.5" stroke-linejoin="round"></path>`}${name === "heart" && renderTemplate`<path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"${addAttribute(fill, "fill")} stroke="#18264A" stroke-width="1.5" stroke-linejoin="round"></path>`}${name === "flower" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<g${addAttribute(fill, "fill")} stroke="#18264A" stroke-width="1.5"><circle cx="12" cy="6.5" r="3.5"></circle><circle cx="17.5" cy="12" r="3.5"></circle><circle cx="12" cy="17.5" r="3.5"></circle><circle cx="6.5" cy="12" r="3.5"></circle></g><circle cx="12" cy="12" r="2.6" fill="#FFD447" stroke="#18264A" stroke-width="1.5"></circle>` })}`}</svg>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/Icon.astro", void 0);
// src/components/Story.astro
var $$Story = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="story" class="story" data-astro-cid-n2lz65zz><div class="wrap inner" data-astro-cid-n2lz65zz><div class="pic" data-astro-cid-n2lz65zz>${renderComponent($$result, "Image", $$Image, {
		"src": p_album_default,
		"alt": "Coloring page: a mom and her daughter looking through a photo album",
		"widths": [500, 1e3],
		"sizes": "(max-width: 900px) 90vw, 540px",
		"data-astro-cid-n2lz65zz": true
	})}</div><div class="copy" data-astro-cid-n2lz65zz><p class="eyebrow" data-astro-cid-n2lz65zz>Our story</p><h2 data-astro-cid-n2lz65zz>Inspired by real moments with our daughter.</h2><p data-astro-cid-n2lz65zz>Juliú started at our kitchen table. Whisking eggs, jumping in puddles, watching ducks at the park: small moments we didn’t want to forget.</p><p data-astro-cid-n2lz65zz>So we turned them into books that aren’t about coloring perfectly. They’re about joining in, asking questions, and doing it together.</p><div class="sign" data-astro-cid-n2lz65zz>${renderComponent($$result, "Icon", $$Icon, {
		"name": "flower",
		"fill": "var(--bubblegum)",
		"size": 56,
		"data-astro-cid-n2lz65zz": true
	})}<span class="hand" data-astro-cid-n2lz65zz>— Guillermo &amp; family</span></div></div></div></section>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/Story.astro", void 0);
// src/assets/pages/p-free.jpg
var p_free_default = createImageAsset({
	"src": "/_astro/p-free.ByZJCyKf.jpg",
	"width": 600,
	"height": 769,
	"format": "jpg"
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/assets/pages/p-free.jpg", true);
// src/components/FreePage.astro
var $$FreePage = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="free" class="free" data-astro-cid-s4ao4bma><div class="wrap pad" data-astro-cid-s4ao4bma><div class="box" data-astro-cid-s4ao4bma><div class="copy" data-astro-cid-s4ao4bma><h2 data-astro-cid-s4ao4bma>Try a page tonight.</h2><p data-astro-cid-s4ao4bma>We’ll email you a page from the books. Print it, grab the crayons, and see how your little one likes it.</p><form method="post"${addAttribute(site.formAction || void 0, "action")}${addAttribute(site.formAction ? "yes" : "no", "data-ready")} data-astro-cid-s4ao4bma><label for="email" data-astro-cid-s4ao4bma>Your email</label><div class="row" data-astro-cid-s4ao4bma><input id="email" name="email" type="email" required autocomplete="email" placeholder="you@example.com" data-astro-cid-s4ao4bma><button type="submit" data-astro-cid-s4ao4bma>Send me the page</button></div><p class="note" aria-live="polite" data-astro-cid-s4ao4bma>Just the page and news about new books. Unsubscribe anytime.</p></form></div><div class="paper" data-astro-cid-s4ao4bma>${renderComponent($$result, "Image", $$Image, {
		"src": p_free_default,
		"alt": "The free coloring page: a dance break",
		"widths": [270, 540],
		"sizes": "270px",
		"data-astro-cid-s4ao4bma": true
	})}<p class="hand" data-astro-cid-s4ao4bma>free printable ♡</p></div></div></div></section>${renderScript($$result, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/FreePage.astro?astro&type=script&index=0&lang.ts")}`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/FreePage.astro", void 0);
// src/components/ReviewFaq.astro
var $$ReviewFaq = createComponent(($$result, $$props, $$slots) => {
	const faqs = [
		{
			q: "What ages is it for?",
			a: "Ages 2–5. Toddlers color while you talk; older kids can do most activities on their own."
		},
		{
			q: "Will markers bleed through?",
			a: "Every page is printed on one side only, so a marker won’t ruin the next drawing."
		},
		{
			q: "Is there a Spanish edition?",
			a: "Yes. Aventuras con Papá is available, and more are on the way."
		},
		{
			q: "Is it a good gift?",
			a: "Yes. Every page has a spot to write the date, so it becomes a keepsake. Amazon prints and ships it in the US."
		}
	];
	const ld = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="faq" data-astro-cid-4udy5bkb><p class="eyebrow" data-astro-cid-4udy5bkb>Let’s talk</p><h2 data-astro-cid-4udy5bkb>Parents ask us…</h2><div class="chat" data-astro-cid-4udy5bkb>${faqs.map((f) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<p class="q" data-astro-cid-4udy5bkb>${f.q}</p><div class="a" data-astro-cid-4udy5bkb><span class="dot" aria-hidden="true" data-astro-cid-4udy5bkb>J</span><p data-astro-cid-4udy5bkb>${f.a}</p></div>` })}`)}</div><p class="more" data-astro-cid-4udy5bkb>Something else? <a${addAttribute(`mailto:${site.email}`, "href")} data-astro-cid-4udy5bkb>Write to us</a>. We read every email.</p><script type="application/ld+json">${unescapeHTML(JSON.stringify(ld))}<\/script></section>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/ReviewFaq.astro", void 0);
// src/components/Footer.astro
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return renderTemplate`${maybeRenderHead($$result)}<footer class="footer" data-astro-cid-jo6i4kqk><div class="wrap cols" data-astro-cid-jo6i4kqk><div data-astro-cid-jo6i4kqk><p class="tag" data-astro-cid-jo6i4kqk>Small moments.<br data-astro-cid-jo6i4kqk>Big memories.</p><p class="about" data-astro-cid-jo6i4kqk>Coloring books made by a family, for families.</p></div><div data-astro-cid-jo6i4kqk><p class="label" data-astro-cid-jo6i4kqk>Books</p>${books.map((b) => renderTemplate`<a${addAttribute(b.url || "#books", "href")}${addAttribute(b.url ? "_blank" : void 0, "target")}${addAttribute(b.url ? "noopener" : void 0, "rel")} data-astro-cid-jo6i4kqk>${b.title}</a>`)}<a${addAttribute(site.spanishUrl, "href")} data-astro-cid-jo6i4kqk>Aventuras con Papá</a></div><div data-astro-cid-jo6i4kqk><p class="label" data-astro-cid-jo6i4kqk>Juliú</p><a href="#story" data-astro-cid-jo6i4kqk>Our story</a><a href="#inside" data-astro-cid-jo6i4kqk>Inside a page</a><a href="#free" data-astro-cid-jo6i4kqk>Free page</a></div><div data-astro-cid-jo6i4kqk><p class="label" data-astro-cid-jo6i4kqk>Say hi</p><a${addAttribute(site.instagram, "href")} target="_blank" rel="noopener" data-astro-cid-jo6i4kqk>Instagram</a><a${addAttribute(site.pinterest, "href")} target="_blank" rel="noopener" data-astro-cid-jo6i4kqk>Pinterest</a><a${addAttribute(`mailto:${site.email}`, "href")} data-astro-cid-jo6i4kqk>${site.email}</a></div></div><div class="wrap legal" data-astro-cid-jo6i4kqk><span data-astro-cid-jo6i4kqk>© ${year} Juliú.</span><span data-astro-cid-jo6i4kqk>Sold and shipped by Amazon</span></div><p class="word" aria-hidden="true" data-astro-cid-jo6i4kqk>Juliú</p></footer>`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/components/Footer.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero", $$Hero, {})}${maybeRenderHead($$result)}<main>${renderComponent($$result, "HowItWorks", $$HowItWorks, {})}${renderComponent($$result, "Books", $$Books, {})}${renderComponent($$result, "Story", $$Story, {})}${renderComponent($$result, "FreePage", $$FreePage, {})}${renderComponent($$result, "ReviewFaq", $$ReviewFaq, {})}</main>${renderComponent($$result, "Footer", $$Footer, {})}` })}`;
}, "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/pages/index.astro", void 0);
var $$file = "/sessions/rcw-017tv5jdxr5y2dmfxge3gita/mnt/Juliú/landing/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var index___astro_exports = /* @__PURE__ */ __exportAll({ page: () => page });
var page = () => pages_exports;
export { resolveDefaultOutputFormat as a, detector as i, baseService as n, page, parseQuality as r, index___astro_exports as t };
