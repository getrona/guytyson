"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface CopyBioButtonProps {
  bio: string;
  copyLabel: string;
  copiedLabel: string;
}

export function CopyBioButton({
  bio,
  copyLabel,
  copiedLabel,
}: CopyBioButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bio);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <Button variant="ghost" onClick={handleCopy}>
      {copied ? copiedLabel : copyLabel}
    </Button>
  );
}
