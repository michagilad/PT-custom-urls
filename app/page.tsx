"use client";

import { useState } from "react";
import InputBox from "@/components/InputBox";
import TypeSelector from "@/components/TypeSelector";
import GenerateButton from "@/components/GenerateButton";
import OutputLink from "@/components/OutputLink";
import { buildUrl, parseProductTypes, type LinkType } from "@/lib/urlBuilder";

export default function Home() {
  const [rawInput, setRawInput] = useState("");
  const [linkType, setLinkType] = useState<LinkType>("captureRequests");
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = () => {
    setError("");
    setGeneratedUrl("");

    const productTypes = parseProductTypes(rawInput);

    if (productTypes.length === 0) {
      setError("Please enter at least one product type.");
      return;
    }

    if (productTypes.length > 230) {
      setError(`Too many product types (${productTypes.length}). Maximum is 230.`);
      return;
    }

    setGeneratedUrl(buildUrl(productTypes, linkType));
  };

  return (
    <main className="flex min-h-screen items-start justify-center px-4 py-16">
      <div className="w-full max-w-xl space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            EKO Link Generator
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Generate encoded Backstage URLs for product type filters.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
          <InputBox value={rawInput} onChange={setRawInput} />
          <TypeSelector value={linkType} onChange={(val) => { setLinkType(val); setGeneratedUrl(""); setError(""); }} />
          <GenerateButton onClick={handleGenerate} />
          <OutputLink url={generatedUrl} error={error} linkType={linkType} />
        </div>

      </div>
    </main>
  );
}
