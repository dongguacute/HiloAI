import { LightAnalysisResult } from '../utils/lightAnalysis';

export interface CosmeticItem {
  type: 'cosmetic';
  id: string;
  name: string;
  category: string;
  shade: string;
  color: string;
}

export interface EnvironmentItem {
  type: 'environment';
  id: string;
  name: string;
  params: LightAnalysisResult;
  thumbnail?: string;
}

export type Item = CosmeticItem | EnvironmentItem;

export interface Project {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  items: Item[];
}
