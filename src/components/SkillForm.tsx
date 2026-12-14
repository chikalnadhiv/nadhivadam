"use client";

import * as React from "react";
import { createSkill, Skill } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import * as Icons from "lucide-react";
import { Sparkles, Loader2, Cpu, Code2, Boxes, Terminal, Database, CloudLightning, Workflow, GitBranch, Layers } from "lucide-react";

interface SkillFormProps {
  onSuccess: (skill: Skill) => void;
  onCancel: () => void;
}

const COMMON_ICONS = [
  { name: "Code2", label: "Code Icon", component: Code2 },
  { name: "Cpu", label: "Processor Icon", component: Cpu },
  { name: "Boxes", label: "Component Blocks", component: Boxes },
  { name: "Terminal", label: "Console Terminal", component: Terminal },
  { name: "Database", label: "Database Icon", component: Database },
  { name: "CloudLightning", label: "Cloud Engine", component: CloudLightning },
  { name: "Workflow", label: "API Workflow", component: Workflow },
  { name: "GitBranch", label: "Git Branch", component: GitBranch },
  { name: "Layers", label: "Layers / CSS Stack", component: Layers },
  { name: "Sparkles", label: "Sparkles / Animation", component: Sparkles },
];

export function SkillForm({ onSuccess, onCancel }: SkillFormProps) {
  const toast = useToast();

  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState<"frontend" | "backend" | "tools">("frontend");
  const [icon, setIcon] = React.useState("Code2");
  const [customIcon, setCustomIcon] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Skill name is required.");
      return;
    }

    const finalIcon = customIcon.trim() ? customIcon.trim() : icon;
    
    // Verify icon exists in Lucide
    if (!(Icons as any)[finalIcon]) {
      toast.error(`"${finalIcon}" is not a valid Lucide icon name. Please use a valid PascalCase Lucide icon (e.g. "Github").`);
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
    } catch (err: any) {
      toast.error(err.message || "Failed to add skill.");
    } finally {
      setSubmitting(false);
    }
  };

  // Resolve current active icon component for live preview
  const activeIconKey = customIcon.trim() ? customIcon.trim() : icon;
  const LiveIconComponent = (Icons as any)[activeIconKey] || Icons.HelpCircle;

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
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Next.js, Node.js, Docker"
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

      {/* Icon Selector Grid */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Icon
        </label>
        <div className="grid grid-cols-5 gap-2 p-3 rounded-xl border-0 bg-zinc-200/40 dark:bg-zinc-800/40">
          {COMMON_ICONS.map((ico) => {
            const IcoComponent = ico.component;
            const isSelected = icon === ico.name && !customIcon.trim();
            return (
              <button
                key={ico.name}
                type="button"
                onClick={() => {
                  setIcon(ico.name);
                  setCustomIcon("");
                }}
                className={`h-10 w-full rounded-lg flex items-center justify-center transition-all cursor-pointer border-0 ${
                  isSelected
                    ? "bg-foreground text-background shadow-xs"
                    : "bg-zinc-200/70 dark:bg-zinc-800 text-muted-foreground hover:text-foreground"
                }`}
                title={ico.label}
              >
                <IcoComponent className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Lucide Icon Text Input */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
            Custom Icon (optional)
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
          placeholder="e.g. Github, Server, Monitor (PascalCase)"
        />
      </div>

      {/* Icon Symbol Preview Banner */}
      <div className="flex items-center gap-3 p-3 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-800/60">
        <div className="h-10 w-10 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-foreground flex items-center justify-center shrink-0 border-0">
          <LiveIconComponent className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-foreground">Preview</p>
          <p className="text-[11px] text-muted-foreground font-mono">
            lucide-react/{activeIconKey}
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
