
export interface LightAnalysisResult {
  colorTemperature: number; // Kelvin
  brightness: number; // Normalized 0-1 or approximate Lux
  spectralPeak: {
    r: number;
    g: number;
    b: number;
    dominant: 'R' | 'G' | 'B';
  };
  shadowDistribution: {
    shadows: number; // % of dark pixels
    midtones: number;
    highlights: number;
  };
  rawRGB: { r: number; g: number; b: number };
}

export function analyzeImage(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D
): LightAnalysisResult {
  const width = canvas.width;
  const height = canvas.height;
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  let totalR = 0;
  let totalG = 0;
  let totalB = 0;
  let totalLuminance = 0;

  // Histogram buckets for shadow distribution (simplified)
  // 0-85: Shadows, 86-170: Midtones, 171-255: Highlights
  let shadowsCount = 0;
  let midtonesCount = 0;
  let highlightsCount = 0;

  const pixelCount = width * height;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    totalR += r;
    totalG += g;
    totalB += b;

    // Relative luminance (Rec. 709)
    // Y = 0.2126R + 0.7152G + 0.0722B
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    totalLuminance += luminance;

    if (luminance < 85) {
      shadowsCount++;
    } else if (luminance < 170) {
      midtonesCount++;
    } else {
      highlightsCount++;
    }
  }

  const avgR = totalR / pixelCount;
  const avgG = totalG / pixelCount;
  const avgB = totalB / pixelCount;
  const avgLuminance = totalLuminance / pixelCount;

  // 1. Color Temperature Calculation (McCamy's approximation)
  // First convert RGB to CIE XYZ, then to xy
  // Using sRGB to XYZ matrix (normalized)
  // X = 0.4124R + 0.3576G + 0.1805B
  // Y = 0.2126R + 0.7152G + 0.0722B
  // Z = 0.0193R + 0.1192G + 0.9505B
  // Note: This assumes linear RGB, but input is sRGB (gamma encoded). 
  // For approximation, using sRGB values directly is common in simple apps, 
  // though mathematically less precise. We'll use normalized values.
  
  const rNorm = avgR / 255;
  const gNorm = avgG / 255;
  const bNorm = avgB / 255;

  const X = 0.4124 * rNorm + 0.3576 * gNorm + 0.1805 * bNorm;
  const Y = 0.2126 * rNorm + 0.7152 * gNorm + 0.0722 * bNorm;
  const Z = 0.0193 * rNorm + 0.1192 * gNorm + 0.9505 * bNorm;

  const x = X / (X + Y + Z);
  const y = Y / (X + Y + Z);

  const n = (x - 0.3320) / (y - 0.1858);
  const cct = -449 * Math.pow(n, 3) + 3525 * Math.pow(n, 2) - 6823.3 * n + 5520.33;

  // 2. Brightness
  // Map average luminance (0-255) to a rough Lux value.
  // This is highly uncalibrated. A white pixel (255) could be sunlight or a dim lamp.
  // We'll return the raw 0-255 luminance and a "relative brightness" score.
  // For "Lux", we can only pretend without EXIF data (ISO, Shutter Speed, Aperture).
  // We'll just output the luminance value as cd/m² placeholder (assuming screen calibration)
  const brightness = avgLuminance; 

  // 3. Spectral Peak
  const maxChannelVal = Math.max(avgR, avgG, avgB);
  let dominant: 'R' | 'G' | 'B' = 'R';
  if (maxChannelVal === avgG) dominant = 'G';
  if (maxChannelVal === avgB) dominant = 'B';

  // 4. Shadow Distribution
  const shadowDist = {
    shadows: (shadowsCount / pixelCount) * 100,
    midtones: (midtonesCount / pixelCount) * 100,
    highlights: (highlightsCount / pixelCount) * 100,
  };

  return {
    colorTemperature: Math.round(cct),
    brightness: Math.round(brightness * 100) / 100,
    spectralPeak: {
      r: Math.round(avgR),
      g: Math.round(avgG),
      b: Math.round(avgB),
      dominant,
    },
    shadowDistribution: {
      shadows: Math.round(shadowDist.shadows * 10) / 10,
      midtones: Math.round(shadowDist.midtones * 10) / 10,
      highlights: Math.round(shadowDist.highlights * 10) / 10,
    },
    rawRGB: { r: Math.round(avgR), g: Math.round(avgG), b: Math.round(avgB) }
  };
}
