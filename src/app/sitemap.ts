import type { MetadataRoute } from "next";
import { getPublishedProblems } from "@/content/algorithm";
import { getPublishedAwsAiTopics } from "@/content/aws-ai";
import { getPublishedCsTopics } from "@/content/cs-architecture";
import { getPublishedKafkaTopics } from "@/content/kafka";
import { getPublishedK8sTopics } from "@/content/kubernetes";
import { getPublishedRedisTopics } from "@/content/redis";
import { ALL_PROJECTS } from "@/data/career";
import { getPublicPosts } from "@/lib/posts";
import { getSiteUrl, toDate } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const posts = await getPublicPosts();
  const algorithmProblems = getPublishedProblems();
  const kubernetesTopics = getPublishedK8sTopics();
  const csTopics = getPublishedCsTopics();
  const kafkaTopics = getPublishedKafkaTopics();
  const redisTopics = getPublishedRedisTopics();
  const awsAiTopics = getPublishedAwsAiTopics();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/algorithm`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/kubernetes`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/cs-architecture`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/kafka`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/redis`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/aws-ai`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const projectEntries: MetadataRoute.Sitemap = ALL_PROJECTS.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: project.featured ? 0.85 : 0.75,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: toDate(post.updatedAt ?? post.publishedAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const algorithmEntries: MetadataRoute.Sitemap = algorithmProblems.map((problem) => ({
    url: `${siteUrl}/algorithm/${problem.slug}`,
    lastModified: toDate(problem.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const kubernetesEntries: MetadataRoute.Sitemap = kubernetesTopics.map((topic) => ({
    url: `${siteUrl}/kubernetes/${topic.slug}`,
    lastModified: toDate(topic.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const csEntries: MetadataRoute.Sitemap = csTopics.map((topic) => ({
    url: `${siteUrl}/cs-architecture/${topic.slug}`,
    lastModified: toDate(topic.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const kafkaEntries: MetadataRoute.Sitemap = kafkaTopics.map((topic) => ({
    url: `${siteUrl}/kafka/${topic.slug}`,
    lastModified: toDate(topic.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const redisEntries: MetadataRoute.Sitemap = redisTopics.map((topic) => ({
    url: `${siteUrl}/redis/${topic.slug}`,
    lastModified: toDate(topic.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const awsAiEntries: MetadataRoute.Sitemap = awsAiTopics.map((topic) => ({
    url: `${siteUrl}/aws-ai/${topic.slug}`,
    lastModified: toDate(topic.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...staticEntries,
    ...projectEntries,
    ...postEntries,
    ...algorithmEntries,
    ...kubernetesEntries,
    ...csEntries,
    ...kafkaEntries,
    ...redisEntries,
    ...awsAiEntries,
  ];
}
