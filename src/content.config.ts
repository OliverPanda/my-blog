import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.string(),
    order: z.number(),
    heroImage: z.string(),
    heroVideo: z.string().optional(),
    scenarioLead: z.string(),
    background: z.string(),
    roleFocus: z.string(),
    suitableFor: z.array(z.string()),
    valueKeywords: z.array(z.string()),
    cardReason: z.string(),
    challenge: z.string(),
    solution: z.string(),
    clientValue: z.string(),
    resultAnchors: z.array(z.string()),
    contribution: z.string(),
    clientFocus: z.string(),
    idealClient: z.string(),
    talkFirst: z.string(),
    businessStage: z.string(),
    firstStep: z.string(),
    supportingMedia: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string(),
          kind: z.enum(["image", "video"]).optional(),
        }),
      )
      .optional(),
    lessons: z.array(z.string()),
    directValues: z.array(
      z.object({
        label: z.string(),
        text: z.string(),
      }),
    ),
    roiSignals: z.array(
      z.object({
        label: z.string(),
        text: z.string(),
      }),
    ),
  }),
});

export const collections = { projects };
