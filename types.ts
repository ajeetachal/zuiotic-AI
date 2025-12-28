
export type StudioMode = 'try-on' | 'color-swap' | 'model-gen' | 'angle-shift';

export interface StudioAsset {
  id: string;
  url: string;
  type: 'garment' | 'model' | 'output';
  label?: string;
}

export interface StudioState {
  mode: StudioMode;
  garmentImage: string | null;
  modelImage: string | null;
  instruction: string;
  aspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
  isLoading: boolean;
  history: StudioAsset[];
}
