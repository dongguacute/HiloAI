// Utilities for calculating optimal screen light color

// Convert Kelvin to RGB
// Based on Tanner Helland's algorithm
export function kelvinToRgb(kelvin: number): { r: number; g: number; b: number } {
  const temp = kelvin / 100;
  let r, g, b;

  if (temp <= 66) {
    r = 255;
    g = temp;
    g = 99.4708025861 * Math.log(g) - 161.1195681661;
    
    if (temp <= 19) {
      b = 0;
    } else {
      b = temp - 10;
      b = 138.5177312231 * Math.log(b) - 305.0447927307;
    }
  } else {
    r = temp - 60;
    r = 329.698727446 * Math.pow(r, -0.1332047592);
    
    g = temp - 60;
    g = 288.1221695283 * Math.pow(g, -0.0755148492);
    
    b = 255;
  }

  return {
    r: clamp(r, 0, 255),
    g: clamp(g, 0, 255),
    b: clamp(b, 0, 255)
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (c: number) => {
    const hex = Math.round(c).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export interface SmartLightResult {
  color: string; // Hex
  temperature: number; // Kelvin
  description: string;
}

export function calculateOptimalLight(
  envKelvin: number,
  envBrightness: number,
  cosmeticColorHex: string
): SmartLightResult {
  // Target Natural Light: ~5500K - 6500K
  const TARGET_KELVIN = 5500;
  
  // Compensation Logic
  // If Env is Warm (e.g. 3000K), Screen should be Cool (e.g. 7000K) to balance
  // Formula: Target + (Target - Env) * Strength
  // Strength depends on how dominant the screen is vs environment. 
  // Assuming screen is a fill light (moderate strength).
  const COMPENSATION_FACTOR = 0.8; 
  
  let targetScreenKelvin = TARGET_KELVIN + (TARGET_KELVIN - envKelvin) * COMPENSATION_FACTOR;
  
  // Clamp realistic screen limits (2000K - 9000K)
  targetScreenKelvin = clamp(targetScreenKelvin, 2000, 9000);

  // Get Base Color from Kelvin
  const { r, g, b } = kelvinToRgb(targetScreenKelvin);

  // Cosmetic Color Adjustment (Subtle)
  // If we have a cosmetic color, we might want to slightly tint the light 
  // to ensure that specific color pops, but without distorting it.
  // Actually, keeping it neutral/compensated is best for accuracy.
  // But let's add a tiny tint of the cosmetic's COMPLEMENTARY color? 
  // No, that makes it grey.
  // Let's just stick to the Temperature Compensation as the primary value.
  
  // However, we can use the cosmetic color to generate a description.
  
  return {
    color: rgbToHex(r, g, b),
    temperature: Math.round(targetScreenKelvin),
    description: `补偿色温 ${Math.round(targetScreenKelvin)}K (环境 ${envKelvin}K)`
  };
}
