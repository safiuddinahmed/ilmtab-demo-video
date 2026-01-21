import {Config} from '@remotion/cli/config';

// Use PNG for sharp, lossless quality (instead of JPEG which causes blur)
Config.setVideoImageFormat('png');

// High-quality video codec
Config.setCodec('h264');

// Overwrite existing files
Config.setOverwriteOutput(true);

// Quality settings for H.264
// CRF: Lower = better quality (0-51 range)
// 18 = visually lossless, 23 = default, 28 = lower quality
Config.setCrf(18); // Near-lossless quality for professional output

// Pixel format for better compatibility
Config.setPixelFormat('yuv420p');
