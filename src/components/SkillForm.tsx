"use client";

import * as React from "react";
import { createSkill, Skill } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TECH_LOGOS, TechIcon, resolveTechLogo } from "@/components/ui/TechIcon";
import * as Icons from "lucide-react";
import { Loader2 } from "lucide-react";

interface SkillFormProps {
  onSuccess: (skill: Skill) => void;
  onCancel: () => void;
}

export function SkillForm({ onSuccess, onCancel }: SkillFormProps) {
  const toast = useToast();

  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState<"frontend" | "backend" | "tools">("frontend");
  const [icon, setIcon] = React.useState("nextjs");
  const [customIcon, setCustomIcon] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    const matched = resolveTechLogo(undefined, val);
    if (matched && !customIcon.trim()) {
      setIcon(matched.key);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Skill name is required.");
      return;
    }

    const finalIcon = customIcon.trim() ? customIcon.trim() : icon;
    const isBrandLogo = TECH_LOGOS.some((t) => t.key === finalIcon.toLowerCase());
    const isLucideIcon = Boolean((Icons as unknown as Record<string, unknown>)[finalIcon]);

    if (!isBrandLogo && !isLucideIcon) {
      toast.error(`"${finalIcon}" is not a valid logo key or PascalCase Lucide icon.`);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        category,
        icon: finalIcon,
      };

      const result = await createSkill(payload);
      toast.success(`Skill "${result.name}" added to Tech Stack!`);
      onSuccess(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to add skill.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const activeIconKey = customIcon.trim() ? customIcon.trim() : icon;
  const activeBrand = resolveTechLogo(activeIconKey, name);

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left font-sans">
      {/* Skill Name */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Name
        </label>
        <Input
          type="text"
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          placeholder="e.g. Next.js, Docker, Laravel, Supabase"
          required
        />
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Category
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(["frontend", "backend", "tools"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-2 text-xs font-semibold rounded-xl border-0 capitalize cursor-pointer transition-all ${
                category === cat
                  ? "bg-foreground text-background shadow-xs"
                  : "bg-zinc-200/60 dark:bg-zinc-800/75 text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Stack Brand Logo Selector Grid */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Tech Stack Logo
        </label>
        <div className="grid grid-cols-6 gap-1.5 p-2.5 rounded-xl border-0 bg-zinc-200/40 dark:bg-zinc-800/40 max-h-44 overflow-y-auto">
          {TECH_LOGOS.map((logo) => {
            const isSelected = icon === logo.key && !customIcon.trim();
            return (
              <button
                key={logo.key}
                type="button"
                onClick={() => {
                  setIcon(logo.key);
                  setCustomIcon("");
                  if (!name.trim()) {
                    setName(logo.label);
                  }
                }}
                className={`h-10 w-full rounded-lg flex items-center justify-center transition-all cursor-pointer border-0 ${
                  isSelected
                    ? "bg-foreground text-background shadow-xs"
                    : "bg-zinc-200/70 dark:bg-zinc-800 text-muted-foreground hover:text-foreground"
                }`}
                title={logo.label}
              >
                <TechIcon icon={logo.key} className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Lucide Icon Text Input */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
            Custom Lucide Icon (optional)
          </label>
          <a
            href="https://lucide.dev/icons"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Browse Lucide ↗
          </a>
        </div>
        <Input
          type="text"
          value={customIcon}
          onChange={(e) => setCustomIcon(e.target.value)}
          placeholder="e.g. Server, Terminal, Globe (PascalCase)"
        />
      </div>

      {/* Logo Preview */}
      <div className="flex items-center gap-3 p-3 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-800/60">
        <div className="h-10 w-10 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-foreground flex items-center justify-center shrink-0 border-0">
          <TechIcon icon={activeIconKey} name={name} className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-foreground">
            {activeBrand ? activeBrand.label : "Custom Icon Preview"}
          </p>
          <p className="text-[11px] text-muted-foreground font-mono">
            {activeBrand ? `stack/${activeBrand.key}` : `lucide-react/${activeIconKey}`}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 pt-2 border-0">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-lg"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={submitting}
          className="rounded-lg px-4"
        >
          {submitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Adding...
            </>
          ) : (
            <span>Add skill</span>
          )}
        </Button>
      </div>
    </form>
  );
}
