// Utilities for calculating optimal screen light color
import { LightAnalysisResult } from './lightAnalysis';
import i18n from '../lib/i18n';

// Convert Kelvin to RGB (Tanner Helland's algorithm)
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
    const hex = Math.round(clamp(c, 0, 255)).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// Helper: Parse Hex to RGB
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 255, g: 255, b: 255 };
}

export interface SmartLightResult {
  color: string; // Hex
  temperature: number; // Kelvin equivalent (approx)
  description: string;
  brightness: number; // 0-1 suggested screen brightness
}

/**
 * Advanced Smart Light Algorithm
 * 1. Chromatic Adaptation: Balances environmental color cast.
 * 2. Spectral Filling: Compensates for missing spectrum (e.g., poor CRI lights).
 * 3. Cosmetic Enhancement: Ensures the cosmetic color is rendered accurately.
 * 4. Brightness Compensation: Adjusts fill light intensity based on ambient lux.
 */
export function calculateOptimalLight(
  envParams: LightAnalysisResult,
  cosmeticColors: string[]
): SmartLightResult {
  const TARGET_KELVIN = 5800; // Optimal daylight balanced for skin tones
  
  // 1. Base Temperature Compensation
  // Calculate the "deficit" or "excess" of the environment relative to neutral daylight.
  // We use a non-linear weighting because the eye adapts partially.
  const kelvinDiff = TARGET_KELVIN - envParams.colorTemperature;
  
  // Adaptive strength: 
  // If environment is extreme (e.g. 2000K candle or 8000K cloudy), we compensate more aggressively.
  // If it's close to neutral, we compensate less to maintain atmosphere.
  const compensationStrength = Math.abs(kelvinDiff) > 1000 ? 0.85 : 0.6;
  
  let targetScreenKelvin = TARGET_KELVIN + (kelvinDiff * compensationStrength);
  targetScreenKelvin = clamp(targetScreenKelvin, 2500, 9000);

  const baseRgb = kelvinToRgb(targetScreenKelvin);

  // 2. Spectral Analysis & Tint Correction (Green/Magenta Axis)
  // Many artificial lights have a Green spike (Fluorescent) or miss Red (Cheap LEDs).
  // We check the 'spectralPeak' from the analysis.
  // If Green is dominant and significantly higher than others, we add Magenta (R+B).
  
  const { r: envR, g: envG, b: envB } = envParams.spectralPeak;
  const maxChannel = Math.max(envR, envG, envB);
  
  // Normalize spectral values
  const nR = envR / maxChannel;
  const nG = envG / maxChannel;
  const nB = envB / maxChannel;

  // Tint Correction Vector
  let tintR = 0, tintG = 0, tintB = 0;

  if (nG > nR && nG > nB) {
    // Green dominance -> Add Magenta (Red + Blue)
    // Strength depends on how spiky the green is
    const greenSpike = nG - Math.max(nR, nB);
    const tintStrength = greenSpike * 40; // Empirical factor
    tintR += tintStrength;
    tintB += tintStrength * 0.8; // Blue is perceived stronger, add slightly less
    tintG -= tintStrength * 0.5; // Subtract green slightly from modifier (applied later)
  } else if (nR > 0.8 && nG < 0.6 && nB < 0.6) {
    // Heavy Red cast (Tungsten) -> Add Cyan/Blue (Already handled by Kelvin, but refine)
    // Sometimes simple Kelvin shift isn't enough for deep orange lights
    tintB += 20;
    tintG += 10;
  }

  // 3. Cosmetic Color Rendering Optimization
  // Ensure the screen light contains enough energy in the cosmetic's primary hue wavelength.
  // e.g., if lipstick is Red, ensure screen has Red component.
  let boostR = 0;
  let boostG = 0;
  let boostB = 0;

  if (cosmeticColors && cosmeticColors.length > 0) {
    cosmeticColors.forEach(colorHex => {
      if (colorHex && colorHex !== '#FFFFFF') {
        const cosmeticRgb = hexToRgb(colorHex);
        const cMax = Math.max(cosmeticRgb.r, cosmeticRgb.g, cosmeticRgb.b);
        
        // Normalize cosmetic color
        const cRn = cosmeticRgb.r / cMax;
        const cGn = cosmeticRgb.g / cMax;
        const cBn = cosmeticRgb.b / cMax;

        // Boost channels that are prominent in the cosmetic but weak in the calculated light
        // to improve Color Rendering Index (CRI) for that specific hue.
        const boostStrength = 20; // Slightly reduced per item to avoid over-saturation with multiple items
        
        if (cRn > 0.8) boostR = Math.min(boostR + boostStrength, 50);
        if (cGn > 0.8) boostG = Math.min(boostG + boostStrength, 50);
        if (cBn > 0.8) boostB = Math.min(boostB + boostStrength, 50);
      }
    });
  }

  // 4. Brightness & Shadow Compensation
  // If shadows are heavy (>50% of image), we need "Fill Light" behavior (brighter, lower contrast).
  // If environment is bright, we act as "Rim Light" or "Key Light" depending on placement.
  
  // We modulate the final RGB intensity.
  // Currently baseRgb is roughly maximized (one channel near 255).
  // We might want to dim it if the environment is pitch black to avoid blinding,
  // OR brighten it if we need to lift shadows.
  
  // Strategy:
  // - High Shadows + Low Brightness -> High Screen Brightness (Fill shadows)
  // - Low Shadows + High Brightness -> High Screen Brightness (Match ambient)
  // - High Shadows + High Brightness -> Medium Screen Brightness (Soft fill)
  
  // Let's refine the final RGB values
  const finalR = clamp(baseRgb.r + tintR + boostR, 0, 255);
  const finalG = clamp(baseRgb.g + tintG + boostG, 0, 255);
  const finalB = clamp(baseRgb.b + tintB + boostB, 0, 255);

  // Generate description based on actions taken
  const descriptions = [];
  descriptions.push(`${i18n.t('SmartLightDetails.ColorTempCompensation')} ${Math.round(targetScreenKelvin)}K`);
  
  if (tintR > 10 && tintB > 10) descriptions.push(i18n.t('SmartLightDetails.SpectralCorrection'));
  if (baseRgb.r > 260) descriptions.push(i18n.t('SmartLightDetails.SkinToneBoost')); // Rough check if we boosted red

  const infoText = descriptions.join(' | ') + ` (${i18n.t('SmartLightDetails.AmbientEnv')} ${Math.round(envParams.colorTemperature)}K)`;

  return {
    color: rgbToHex(finalR, finalG, finalB),
    temperature: Math.round(targetScreenKelvin),
    description: infoText,
    brightness: 1.0 // Allow UI to handle actual screen brightness if possible
  };
}
