"use client";

import * as React from "react";
import { uploadProjectImage, Project, Skill } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImagePlus, Link2, Plus, Trash2, X, Loader2, FileUp, Check } from "lucide-react";
import Image from "next/image";

interface ProjectFormProps {
  project?: Project;
  availableSkills?: Skill[];
  onSuccess: (project: Project) => void;
  onCancel: () => void;
}

export function ProjectForm({ project, availableSkills = [], onSuccess, onCancel }: ProjectFormProps) {
  const toast = useToast();

  const [title, setTitle] = React.useState(project?.title || "");
  const [description, setDescription] = React.useState(project?.description || "");
  const [image, setImage] = React.useState(project?.image || "");
  const [link, setLink] = React.useState(project?.link || "");
  
  // Tech stack array input states
  const [tech, setTech] = React.useState<string[]>(project?.tech || []);
  const [currentTech, setCurrentTech] = React.useState("");

  // Upload/Submit states
  const [uploadProgress, setUploadProgress] = React.useState<number | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [isDragOver, setIsDragOver] = React.useState(false);
  const [previewMode, setPreviewMode] = React.useState<"image" | "live">("image");

  // File Input Ref
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Handle tech stack tags additions
  const handleAddTech = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    const cleanTech = currentTech.trim();
    if (!cleanTech) return;

    if (tech.some((t) => t.toLowerCase() === cleanTech.toLowerCase())) {
      toast.info(`"${cleanTech}" is already added.`);
      return;
    }

    setTech([...tech, cleanTech]);
    setCurrentTech("");
  };

  const handleToggleSkillTech = (skillName: string) => {
    const existingIndex = tech.findIndex(
      (t) => t.toLowerCase() === skillName.toLowerCase()
    );
    if (existingIndex !== -1) {
      setTech(tech.filter((_, idx) => idx !== existingIndex));
    } else {
      setTech([...tech, skillName]);
    }
  };

  const handleRemoveTech = (indexToRemove: number) => {
    setTech(tech.filter((_, idx) => idx !== indexToRemove));
  };

  // Keyboard navigation for tech tags input
  const handleTechInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTech(e);
    }
  };

  // Upload Image Handler
  const handleImageUpload = async (file: File) => {
    // Basic validation
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image file must be under 5MB.");
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    try {
      const publicUrl = await uploadProjectImage(file, (progress) => {
        setUploadProgress(progress);
      });
      setImage(publicUrl);
      toast.success("Project screenshot uploaded successfully!");
    } catch (err: any) {
      toast.error(`Image upload failed: ${err.message || err}`);
      setUploadProgress(null);
    } finally {
      setUploading(false);
    }
  };

  // File Select Handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  // Drag and Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  // Trigger File Dialog
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Form Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!title.trim()) {
      toast.warning("Project title is required.");
      return;
    }
    if (!description.trim()) {
      toast.warning("Project description is required.");
      return;
    }
    if (!image) {
      toast.warning("A project screenshot is required.");
      return;
    }
    if (tech.length === 0) {
      toast.warning("Please add at least one technology stack tag.");
      return;
    }
    if (!link.trim()) {
      toast.warning("A project external link is required.");
      return;
    }

    setSubmitting(true);
    try {
      const { createProject, updateProject } = await import("@/lib/api");
      const projectPayload = {
        title: title.trim(),
        description: description.trim(),
        image,
        tech,
        link: link.trim(),
      };

      let result: Project;
      if (project?.id) {
        result = await updateProject(project.id, projectPayload);
        toast.success("Project updated successfully!");
      } else {
        result = await createProject(projectPayload);
        toast.success("New project created successfully!");
      }
      onSuccess(result);
    } catch (err: any) {
      toast.error(err.message || "Failed to save project.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left font-sans">
      {/* Title */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Title
        </label>
        <Input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Portfolio Website"
          required
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Description
        </label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description of the project..."
          rows={3}
          required
        />
      </div>

      {/* Screenshot Upload / Live Preview */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
            {previewMode === "live" ? "Live Website Preview" : "Screenshot"}
          </label>
          <div className="inline-flex items-center rounded-lg bg-zinc-200/70 dark:bg-zinc-800 p-0.5 gap-0.5">
            {(["image", "live"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreviewMode(mode)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer border-0 ${
                  previewMode === mode
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground bg-transparent"
                }`}
              >
                {mode === "image" ? "Image" : "Live URL"}
              </button>
            ))}
          </div>
        </div>

        {previewMode === "live" ? (
          <div className="relative h-44 w-full rounded-xl overflow-hidden border-0 bg-zinc-200 dark:bg-zinc-950 flex items-center justify-center">
            {link.trim().startsWith("http") ? (
              <iframe
                src={link.trim()}
                title={title || "Live website preview"}
                className="w-[200%] h-[200%] origin-top-left scale-50 border-0 pointer-events-none bg-white"
                sandbox="allow-scripts allow-same-origin"
              />
            ) : (
              <p className="text-xs text-muted-foreground px-4 text-center">
                Enter a valid Project URL below (https://...) to preview the live website.
              </p>
            )}
          </div>
        ) : image ? (
          <div className="relative h-44 w-full rounded-xl overflow-hidden border-0 group bg-zinc-200 dark:bg-zinc-950">
            <Image
              src={image}
              alt="Project preview"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              unoptimized={image.startsWith("blob:")}
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity duration-200">
              <Button
                variant="secondary"
                size="sm"
                onClick={triggerFileInput}
                className="bg-background text-foreground"
              >
                <FileUp className="h-3.5 w-3.5" />
                Change
              </Button>
              <Button
                size="sm"
                onClick={() => setImage("")}
                className="bg-rose-500 hover:bg-rose-600 text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={triggerFileInput}
            className={`h-40 w-full rounded-xl border-0 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-colors ${
              isDragOver
                ? "bg-zinc-200 dark:bg-zinc-800"
                : uploading
                ? "bg-zinc-200/40 dark:bg-zinc-800/40 cursor-wait"
                : "bg-zinc-200/60 dark:bg-zinc-800/75 hover:bg-zinc-200 dark:hover:bg-zinc-800"
            }`}
          >
            {uploading ? (
              <div className="flex flex-col items-center gap-2.5 w-full max-w-[200px]">
                <Loader2 className="h-6 w-6 animate-spin text-foreground" />
                <div className="w-full bg-zinc-300 dark:bg-zinc-700 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-foreground h-full rounded-full transition-all duration-150"
                    style={{ width: `${uploadProgress ?? 0}%` }}
                  />
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  Uploading... {uploadProgress ?? 0}%
                </p>
              </div>
            ) : (
              <>
                <ImagePlus className="h-6 w-6 text-muted-foreground mb-2" />
                <p className="text-xs font-semibold text-foreground">
                  Drop screenshot here or click to browse
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  PNG, JPG, WebP up to 5MB
                </p>
              </>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          disabled={uploading}
        />
      </div>

      {/* Tech Stack Array Badging Input */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Tech Stack
        </label>
        
        {tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 p-2.5 rounded-xl border-0 bg-zinc-200/40 dark:bg-zinc-800/50 mb-1.5">
            {tech.map((badge, index) => (
              <Badge
                key={`${badge}-${index}`}
                variant="secondary"
                className="rounded-md px-2.5 py-1 text-xs font-medium"
              >
                {badge}
                <button
                  type="button"
                  onClick={() => handleRemoveTech(index)}
                  className="rounded-full p-0.5 text-muted-foreground hover:text-foreground transition cursor-pointer border-0 bg-transparent"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        <div className="relative flex items-center">
          <Input
            type="text"
            value={currentTech}
            onChange={(e) => setCurrentTech(e.target.value)}
            onKeyDown={handleTechInputKeyDown}
            placeholder="Type technology (e.g. Next.js) and press Enter"
            className="pr-11"
          />
          <Button
            size="icon"
            onClick={handleAddTech}
            className="absolute right-1.5 h-7 w-7 rounded-lg"
            aria-label="Add tech stack"
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>

        {availableSkills.length > 0 && (
          <div className="pt-1.5 space-y-1.5">
            <p className="text-[11px] font-medium text-muted-foreground">
              Or select from Skills &amp; Tech Stack:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {availableSkills.map((skill) => {
                const isSelected = tech.some(
                  (t) => t.toLowerCase() === skill.name.toLowerCase()
                );
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => handleToggleSkillTech(skill.name)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer border ${
                      isSelected
                        ? "bg-foreground text-background border-foreground"
                        : "bg-zinc-200/50 dark:bg-zinc-800/60 text-muted-foreground border-transparent hover:text-foreground hover:bg-zinc-200 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {isSelected ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Plus className="h-3 w-3" />
                    )}
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Project URL Link */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
          Project URL
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground pointer-events-none">
            <Link2 className="h-4 w-4" />
          </span>
          <Input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://github.com/username/repo-name"
            className="pl-10"
            required
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 pt-2 border-0">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={submitting || uploading}
          className="rounded-lg"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={submitting || uploading}
          className="rounded-lg px-4"
        >
          {submitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Saving...
            </>
          ) : (
            <span>{project?.id ? "Save changes" : "Create project"}</span>
          )}
        </Button>
      </div>
    </form>
  );
}
