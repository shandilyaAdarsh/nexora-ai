import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/supabase/config";
import { AGENT_PROFILES } from "@/data/agents";
import { SOLUTIONS } from "@/data/solutions";
import { RESOURCES } from "@/data/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date("2026-12-24");

  const staticRoutes = [
    "",
    "/platform",
    "/agents",
    "/solutions",
    "/pricing",
    "/resources",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const agentRoutes = AGENT_PROFILES.map((agent) => ({
    url: `${baseUrl}/agents/${agent.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const solutionRoutes = SOLUTIONS.map((solution) => ({
    url: `${baseUrl}/solutions/${solution.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const resourceRoutes = RESOURCES.map((resource) => ({
    url: `${baseUrl}/resources/${resource.slug}`,
    lastModified: new Date(resource.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...agentRoutes, ...solutionRoutes, ...resourceRoutes];
}
