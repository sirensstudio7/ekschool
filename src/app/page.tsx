import React from "react";
import { LandingShell } from "@/components/LandingShell";
import { getEkschoolFeed } from "@/lib/ekschool";

export const revalidate = 300;

export default async function HomePage() {
  const { articles, popular, source } = await getEkschoolFeed();

  return <LandingShell articles={articles} popular={popular} feedSource={source} />;
}
