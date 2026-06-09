import type { SampleImage } from "../types";

export const sampleImages: SampleImage[] = [
  {
    id: "architecture",
    name: "Architecture",
    url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "portrait",
    name: "Portrait",
    url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "travel",
    name: "Travel / nature",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82",
  },
];

export const defaultSampleImageId = sampleImages[0].id;

export function getSampleImage(sampleImageId: string) {
  return sampleImages.find((sample) => sample.id === sampleImageId) ?? sampleImages[0];
}
