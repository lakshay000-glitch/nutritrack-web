import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { getAllCalculators, getCalculatorBySlug } from "@/lib/calculators/calculator-definitions";

export function generateStaticParams() {
  return getAllCalculators().map((calculator) => ({
    slug: calculator.slug
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculatorBySlug(slug);

  if (!calculator) {
    return {
      title: "Calculator Not Found"
    };
  }

  return {
    title: calculator.seoTitle,
    description: calculator.seoDescription
  };
}

export default async function CalculatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const calculator = getCalculatorBySlug(slug);

  if (!calculator) {
    notFound();
  }

  return <CalculatorLayout calculator={calculator} />;
}
