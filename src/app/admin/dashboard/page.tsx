"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import {
  getProjects, deleteProject, reorderProjects, Project,
  getSkills, deleteSkill, Skill,
  getMessages, markMessageRead, deleteMessage, Message,
  getProfile, updateProfile, Profile,
  uploadProjectImage
} from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { TechIcon } from "@/components/ui/TechIcon";
import { ProjectForm } from "@/components/ProjectForm";
import { SkillForm } from "@/components/SkillForm";
import {
  FolderGit2,
  Plus,
  ExternalLink,
  Edit2,
  Trash2,
  LogOut,
  AlertTriangle,
  Loader2,
  Calendar,
  Save,
  SunMedium,
  Moon,
  Search,
  Eye,
  EyeOff,
  Inbox,
  Code2,
  ImagePlus,
  RotateCcw,
  GripVertical,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import * as Icons from "lucide-react";
import { getStoredQuotes, saveStoredQuotes, QuoteItem } from "@/lib/quotes";

type DashboardTab = "projects" | "skills" | "inbox" | "profile" | "quotes" | "security";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading, signOut, updateCredentials, isMocked } = useAuth();
  const toast = useToast();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  const [activeTab, setActiveTab] = React.useState<DashboardTab>("projects");

  // --- Database Resource States ---
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [skills, setSkills] = React.useState<Skill[]>([]);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [profile, setProfile] = React.useState<Profile | null>(null);

  // --- Quotes State ---
  const [quotes, setQuotes] = React.useState<QuoteItem[]>([]);
  const [editingQuote, setEditingQuote] = React.useState<QuoteItem | null>(null);
  const [isQuoteFormOpen, setIsQuoteFormOpen] = React.useState(false);
  const [quoteText, setQuoteText] = React.useState("");
  const [quoteAuthor, setQuoteAuthor] = React.useState("");
  const [quoteRole, setQuoteRole] = React.useState("");
  const [quoteAvatar, setQuoteAvatar] = React.useState("");

  // --- Security Settings State ---
  const [adminUsername, setAdminUsername] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [updatingSecurity, setUpdatingSecurity] = React.useState(false);

  // --- UI Filter & Drag States ---
  const [projectSearch, setProjectSearch] = React.useState("");
  const [inboxFilter, setInboxFilter] = React.useState<"all" | "unread">("all");
  const [draggedProjectId, setDraggedProjectId] = React.useState<string | null>(null);
  const [dragOverProjectId, setDragOverProjectId] = React.useState<string | null>(null);

  // --- Loading States ---
  const [loadingData, setLoadingData] = React.useState(true);

  // --- Modal Dialog States ---
  const [isProjectFormOpen, setIsProjectFormOpen] = React.useState(false);
  const [editingProject, setEditingProject] = React.useState<Project | undefined>(undefined);
  const [projectToDelete, setProjectToDelete] = React.useState<Project | null>(null);
  const [isDeletingProject, setIsDeletingProject] = React.useState(false);

  const [isSkillFormOpen, setIsSkillFormOpen] = React.useState(false);

  const [viewingMessage, setViewingMessage] = React.useState<Message | null>(null);

  // --- Profile Form Settings State ---
  const [fullName, setFullName] = React.useState("");
  const [jobTitle, setJobTitle] = React.useState("");
  const [availability, setAvailability] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [introBio, setIntroBio] = React.useState("");
  const [bioP1, setBioP1] = React.useState("");
  const [bioP2, setBioP2] = React.useState("");
  const [bioP3, setBioP3] = React.useState("");
  const [expYears, setExpYears] = React.useState("");
  const [completedProjects, setCompletedProjects] = React.useState("");
  const [websitesLaunched, setWebsitesLaunched] = React.useState("");
  const [githubUrl, setGithubUrl] = React.useState("");
  const [linkedinUrl, setLinkedinUrl] = React.useState("");
  const [resumeUrl, setResumeUrl] = React.useState("");
  const [instagramUrl, setInstagramUrl] = React.useState("");
  const [twitterUrl, setTwitterUrl] = React.useState("");
  const [youtubeUrl, setYoutubeUrl] = React.useState("");
  const [heroTagline, setHeroTagline] = React.useState("");
  const [heroImage, setHeroImage] = React.useState("");
  const [uploadingHeroImage, setUploadingHeroImage] = React.useState(false);
  const heroFileInputRef = React.useRef<HTMLInputElement>(null);
  const [savingProfile, setSavingProfile] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    setQuotes(getStoredQuotes());
    if (typeof window !== "undefined") {
      setAdminUsername(localStorage.getItem("nadhiv_admin_username") || "admin");
    }
  }, []);

  // Guard route: redirect unauthenticated users
  React.useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/admin/login");
    }
  }, [user, authLoading, router]);

  // Combined Resource Loader
  const loadDashboardData = React.useCallback(async () => {
    setLoadingData(true);
    try {
      const [projectsRes, skillsRes, messagesRes, profileRes] =
        await Promise.allSettled([
          getProjects(),
          getSkills(),
          getMessages(),
          getProfile(),
        ]);

      if (projectsRes.status === "fulfilled") {
        setProjects(projectsRes.value);
      } else {
        console.error("Failed to load projects:", projectsRes.reason);
      }

      if (skillsRes.status === "fulfilled") {
        setSkills(skillsRes.value);
      } else {
        console.error("Failed to load skills:", skillsRes.reason);
      }

      if (messagesRes.status === "fulfilled") {
        setMessages(messagesRes.value);
      } else {
        console.error("Failed to load messages:", messagesRes.reason);
      }

      if (profileRes.status === "fulfilled" && profileRes.value) {
        const fetchedProfile = profileRes.value;
        setProfile(fetchedProfile);
        setFullName(fetchedProfile.full_name || "");
        setJobTitle(fetchedProfile.title || "");
        setAvailability(fetchedProfile.availability || "");
        setLocation(fetchedProfile.location || "");
        setEmail(fetchedProfile.email || "");
        setIntroBio(fetchedProfile.intro_bio || "");
        setBioP1(fetchedProfile.bio_p1 || "");
        setBioP2(fetchedProfile.bio_p2 || "");
        setBioP3(fetchedProfile.bio_p3 || "");
        setExpYears(fetchedProfile.exp_years || "");
        setCompletedProjects(fetchedProfile.completed_projects || "");
        setWebsitesLaunched(fetchedProfile.websites_launched || "");
        setGithubUrl(fetchedProfile.github_url || "");
        setLinkedinUrl(fetchedProfile.linkedin_url || "");
        setResumeUrl(fetchedProfile.resume_url || "");
        setInstagramUrl(fetchedProfile.instagram_url || "");
        setTwitterUrl(fetchedProfile.twitter_url || "");
        setYoutubeUrl(fetchedProfile.youtube_url || "");
        setHeroTagline(fetchedProfile.hero_tagline || "");
        setHeroImage(fetchedProfile.hero_image || "/nadhiv-suit-original.webp");
      } else if (profileRes.status === "rejected") {
        console.error("Failed to load profile:", profileRes.reason);
      }

      const firstError = [projectsRes, skillsRes, messagesRes, profileRes].find(
        (r): r is PromiseRejectedResult => r.status === "rejected"
      );
      if (firstError) {
        toast.error(
          "Sebagian data dashboard gagal dimuat: " +
          (firstError.reason?.message || firstError.reason)
        );
      }
    } finally {
      setLoadingData(false);
    }
  }, [toast]);

  React.useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user, loadDashboardData]);

  // Sign out handler
  const handleSignOut = async () => {
    try {
      const { error } = await signOut();
      if (error) {
        toast.error("Failed to sign out: " + error.message);
      } else {
        toast.success("Signed out successfully.");
        router.replace("/admin/login");
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred during sign out.");
    }
  };

  // --- PROJECTS WORKFLOW HANDLERS ---
  const handleProjectDelete = async () => {
    if (!projectToDelete) return;
    setIsDeletingProject(true);
    try {
      await deleteProject(projectToDelete.id);
      setProjects(projects.filter(p => p.id !== projectToDelete.id));
      toast.success(`Project "${projectToDelete.title}" deleted.`);
      setProjectToDelete(null);
    } catch (err: any) {
      toast.error(err.message || "Failed to delete project.");
    } finally {
      setIsDeletingProject(false);
    }
  };

  const handleProjectSuccess = (savedProject: Project) => {
    setIsProjectFormOpen(false);
    setEditingProject(undefined);
    const index = projects.findIndex(p => p.id === savedProject.id);
    if (index !== -1) {
      const updated = [...projects];
      updated[index] = savedProject;
      setProjects(updated);
    } else {
      setProjects([savedProject, ...projects]);
    }
  };

  const handleProjectDrop = async (targetId: string) => {
    if (!draggedProjectId || draggedProjectId === targetId || projectSearch.trim()) {
      setDraggedProjectId(null);
      setDragOverProjectId(null);
      return;
    }

    const fromIndex = projects.findIndex((p) => p.id === draggedProjectId);
    const toIndex = projects.findIndex((p) => p.id === targetId);
    if (fromIndex === -1 || toIndex === -1) {
      setDraggedProjectId(null);
      setDragOverProjectId(null);
      return;
    }

    const previous = projects;
    const reordered = [...projects];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);

    setProjects(reordered);
    setDraggedProjectId(null);
    setDragOverProjectId(null);

    try {
      await reorderProjects(reordered.map((p) => p.id));
      toast.success("Project order updated.");
    } catch (err: any) {
      setProjects(previous);
      toast.error(err.message || "Failed to save project order.");
    }
  };

  // --- SKILLS WORKFLOW HANDLERS ---
  const handleSkillSuccess = (savedSkill: Skill) => {
    setIsSkillFormOpen(false);
    setSkills([...skills, savedSkill]);
  };

  const handleSkillDelete = async (id: string, name: string) => {
    try {
      await deleteSkill(id);
      setSkills(skills.filter(s => s.id !== id));
      toast.success(`Technology "${name}" removed.`);
    } catch (err: any) {
      toast.error(err.message || "Failed to remove skill.");
    }
  };

  // --- MESSAGES WORKFLOW HANDLERS ---
  const handleMessageClick = async (msg: Message) => {
    setViewingMessage(msg);
    if (!msg.is_read) {
      try {
        await markMessageRead(msg.id, true);
        setMessages(messages.map(m => m.id === msg.id ? { ...m, is_read: true } : m));
      } catch (err) {
        console.warn("Failed to mark message read on backend:", err);
      }
    }
  };

  const handleMessageDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      await deleteMessage(id);
      setMessages(messages.filter(m => m.id !== id));
      toast.success("Message deleted successfully.");
    } catch (err: any) {
      toast.error(err.message || "Failed to delete message.");
    }
  };

  // --- PROFILE WORKFLOW HANDLERS ---
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const payload = {
        full_name: fullName.trim(),
        title: jobTitle.trim(),
        availability: availability.trim(),
        location: location.trim(),
        email: email.trim(),
        intro_bio: introBio.trim(),
        bio_p1: bioP1.trim(),
        bio_p2: bioP2.trim(),
        bio_p3: bioP3.trim(),
        exp_years: expYears.trim(),
        completed_projects: completedProjects.trim(),
        websites_launched: websitesLaunched.trim(),
        github_url: githubUrl.trim(),
        linkedin_url: linkedinUrl.trim(),
        resume_url: resumeUrl.trim(),
        instagram_url: instagramUrl.trim(),
        twitter_url: twitterUrl.trim(),
        youtube_url: youtubeUrl.trim(),
        hero_tagline: heroTagline.trim(),
        hero_image: heroImage.trim() || "/nadhiv-suit-original.webp",
      };

      const result = await updateProfile(payload);
      setProfile(result);
      toast.success("Profile bio settings updated successfully!");
    } catch (err: any) {
      toast.error(err.message || "Failed to update profile settings.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleHeroImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Hero photo must be under 5MB.");
      return;
    }
    setUploadingHeroImage(true);
    try {
      const publicUrl = await uploadProjectImage(file);
      setHeroImage(publicUrl);
      toast.success("Hero photo uploaded! Click Save changes to publish.");
    } catch (err: any) {
      toast.error(`Failed to upload hero photo: ${err.message || err}`);
    } finally {
      setUploadingHeroImage(false);
      e.target.value = "";
    }
  };

  // --- QUOTES WORKFLOW HANDLERS ---
  const handleOpenAddQuote = () => {
    setEditingQuote(null);
    setQuoteText("");
    setQuoteAuthor("Nadhiv Adam");
    setQuoteRole("Full-Stack Software Engineer");
    setQuoteAvatar("NA");
    setIsQuoteFormOpen(true);
  };

  const handleOpenEditQuote = (q: QuoteItem) => {
    setEditingQuote(q);
    setQuoteText(q.text);
    setQuoteAuthor(q.author);
    setQuoteRole(q.role);
    setQuoteAvatar(q.avatar);
    setIsQuoteFormOpen(true);
  };

  const handleSaveQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteText.trim() || !quoteAuthor.trim()) {
      toast.warning("Quote text and author name are required.");
      return;
    }

    let updatedQuotes: QuoteItem[];
    if (editingQuote) {
      updatedQuotes = quotes.map((q) =>
        q.id === editingQuote.id
          ? {
            ...q,
            text: quoteText.trim(),
            author: quoteAuthor.trim(),
            role: quoteRole.trim(),
            avatar: quoteAvatar.trim() || "NA",
          }
          : q
      );
    } else {
      const newQuote: QuoteItem = {
        id: Date.now().toString(),
        text: quoteText.trim(),
        author: quoteAuthor.trim(),
        role: quoteRole.trim(),
        avatar: quoteAvatar.trim() || "NA",
      };
      updatedQuotes = [...quotes, newQuote];
    }

    setQuotes(updatedQuotes);
    saveStoredQuotes(updatedQuotes);
    setIsQuoteFormOpen(false);
    toast.success(editingQuote ? "Quote updated!" : "New quote added!");
  };

  const handleDeleteQuote = (id: string) => {
    if (quotes.length <= 1) {
      toast.error("You must keep at least 1 quote for the login page.");
      return;
    }
    const updated = quotes.filter((q) => q.id !== id);
    setQuotes(updated);
    saveStoredQuotes(updated);
    toast.success("Quote removed.");
  };

  // --- SECURITY WORKFLOW HANDLERS ---
  const handleSecuritySave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUsername.trim()) {
      toast.warning("Username cannot be empty.");
      return;
    }
    if (newPassword && newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setUpdatingSecurity(true);
    try {
      const { error } = await updateCredentials(
        adminUsername.trim(),
        newPassword ? newPassword : undefined
      );
      if (error) {
        toast.error(error.message || "Failed to update credentials.");
      } else {
        toast.success("Admin username & password updated successfully!");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (err: any) {
      toast.error(err.message || "Error updating security settings.");
    } finally {
      setUpdatingSecurity(false);
    }
  };

  // --- Computations for Stats ---
  const tabCounts = React.useMemo(() => {
    const unreadMessages = messages.filter(m => !m.is_read).length;
    return { unreadMessages };
  }, [messages]);

  const filteredProjects = React.useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech?.some((t) => t.toLowerCase().includes(q))
    );
  }, [projects, projectSearch]);

  const filteredMessages = React.useMemo(() => {
    if (inboxFilter === "unread") {
      return messages.filter((m) => !m.is_read);
    }
    return messages;
  }, [messages, inboxFilter]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#f15153]" />
          <p className="text-muted-foreground text-xs font-medium tracking-wide">
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  const labelClass =
    "block text-[11px] font-semibold text-muted-foreground tracking-wide uppercase";

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200 font-sans">
      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-40 w-full bg-background/85 backdrop-blur-md border-0">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="h-14 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                href="/"
                className="text-lg font-bold italic tracking-tight text-foreground hover:opacity-80 transition-opacity select-none"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                Nadhiv.
              </Link>
              <span className="text-muted-foreground/40 text-sm select-none">/</span>
              <span className="text-xs font-medium text-muted-foreground">
                Admin
              </span>
              {isMocked && (
                <Badge variant="warning" className="ml-1 text-[10px]">
                  Offline Mode
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
              >
                <span>View site</span>
                <ExternalLink className="h-3 w-3" />
              </Link>

              {mounted && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="h-8 w-8 rounded-lg"
                  aria-label="Toggle Theme"
                >
                  {theme === "dark" ? (
                    <SunMedium className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </Button>
              )}

              <span className="hidden md:inline-block text-xs text-muted-foreground px-2">
                {user.email}
              </span>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="h-8 px-2.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign out</span>
              </Button>
            </div>
          </div>

          {/* Clean Tab Navigation */}
          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-2">
            {[
              { id: "projects", label: "Projects", count: projects.length },
              { id: "skills", label: "Skills", count: skills.length },
              { id: "inbox", label: "Inbox", count: tabCounts.unreadMessages > 0 ? tabCounts.unreadMessages : undefined, highlight: tabCounts.unreadMessages > 0 },
              { id: "profile", label: "Profile" },
              { id: "quotes", label: "Quotes", count: quotes.length },
              { id: "security", label: "Security" },
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as DashboardTab)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer shrink-0 border-0 ${isSelected
                    ? "bg-zinc-200/80 dark:bg-zinc-800 text-foreground font-semibold"
                    : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/40 dark:hover:bg-zinc-900 font-medium"
                    }`}
                >
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`text-[10px] tabular-nums px-1.5 py-0.2 rounded-md ${tab.highlight
                      ? "bg-[#f15153] text-white font-semibold"
                      : "text-muted-foreground"
                      }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="relative z-10 flex-grow py-6 md:py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          {loadingData ? (
            <div className="py-20 text-center flex flex-col items-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground mb-2.5" />
              <p className="text-xs font-medium text-muted-foreground">
                Loading...
              </p>
            </div>
          ) : (
            <div className="space-y-6">

              {/* ========================================== */}
              {/* TAB 1: PROJECTS */}
              {/* ========================================== */}
              {activeTab === "projects" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2.5">
                      <h1 className="text-lg font-semibold tracking-tight text-foreground">
                        Projects
                      </h1>
                      {projects.length > 1 && !projectSearch && (
                        <span className="text-[11px] text-muted-foreground">
                          Drag cards to reorder
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {projects.length > 0 && (
                        <div className="relative flex-1 sm:w-56">
                          <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <Input
                            type="text"
                            value={projectSearch}
                            onChange={(e) => setProjectSearch(e.target.value)}
                            placeholder="Filter projects..."
                            className="h-9 pl-8 text-xs bg-zinc-100 dark:bg-zinc-900"
                          />
                        </div>
                      )}
                      <Button
                        onClick={() => {
                          setEditingProject(undefined);
                          setIsProjectFormOpen(true);
                        }}
                        className="shrink-0 rounded-lg"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add project
                      </Button>
                    </div>
                  </div>

                  {filteredProjects.length === 0 ? (
                    <Card className="text-center py-16 rounded-xl">
                      <FolderGit2 className="h-6 w-6 text-muted-foreground/60 mx-auto mb-2.5" />
                      <p className="text-sm font-medium text-foreground">
                        {projectSearch ? "No matching projects" : "No projects yet"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {projectSearch ? "Try another search term." : "Add a project to show it in your portfolio."}
                      </p>
                    </Card>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredProjects.map((project) => {
                        const canDrag = !projectSearch.trim();
                        const isDragging = draggedProjectId === project.id;
                        const isDragOver = dragOverProjectId === project.id && draggedProjectId !== project.id;
                        return (
                        <Card
                          key={project.id}
                          draggable={canDrag}
                          onDragStart={() => canDrag && setDraggedProjectId(project.id)}
                          onDragOver={(e) => {
                            if (!canDrag) return;
                            e.preventDefault();
                            if (dragOverProjectId !== project.id) {
                              setDragOverProjectId(project.id);
                            }
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            handleProjectDrop(project.id);
                          }}
                          onDragEnd={() => {
                            setDraggedProjectId(null);
                            setDragOverProjectId(null);
                          }}
                          className={`group overflow-hidden rounded-xl flex flex-col justify-between transition-all ${
                            canDrag ? "cursor-grab active:cursor-grabbing" : ""
                          } ${isDragging ? "opacity-45 scale-[0.98]" : "hover:shadow-md"} ${
                            isDragOver ? "ring-2 ring-foreground/40" : ""
                          }`}
                        >
                          <div>
                            <div className="relative aspect-video w-full overflow-hidden bg-zinc-200 dark:bg-zinc-950">
                              {project.image ? (
                                <Image
                                  src={project.image}
                                  alt={project.title}
                                  fill
                                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                  className="object-cover"
                                  unoptimized={project.image.startsWith("blob:")}
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                                  <FolderGit2 className="h-7 w-7 opacity-30" />
                                </div>
                              )}
                            </div>

                            <CardContent className="p-4 space-y-2">
                              <h3 className="font-semibold text-sm text-foreground line-clamp-1">
                                {project.title}
                              </h3>
                              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed min-h-[2.4rem]">
                                {project.description}
                              </p>
                              <div className="flex flex-wrap gap-1 pt-1">
                                {(project.tech && project.tech.length > 0 ? project.tech.slice(0, 3) : ["Full-Stack"]).map((t, i) => (
                                  <Badge key={i} variant="secondary" className="rounded-md px-2 py-0.5 font-medium">
                                    {t}
                                  </Badge>
                                ))}
                                {project.tech && project.tech.length > 3 && (
                                  <Badge variant="secondary" className="rounded-md px-2 py-0.5 text-muted-foreground font-medium">
                                    +{project.tech.length - 3}
                                  </Badge>
                                )}
                              </div>
                            </CardContent>
                          </div>

                          <CardFooter className="px-4 py-2.5 bg-zinc-200/40 dark:bg-zinc-800/40">
                            <div className="flex items-center gap-1.5 min-w-0">
                              {canDrag && (
                                <GripVertical className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
                              )}
                              <span className="text-[11px] text-muted-foreground truncate max-w-[130px]">
                                {project.link ? project.link.replace(/^https?:\/\//, "") : "No URL"}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              {project.link && (
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-background/70 transition cursor-pointer"
                                  title="View Live Site"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              )}
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  setEditingProject(project);
                                  setIsProjectFormOpen(true);
                                }}
                                className="h-7 w-7 rounded-md hover:bg-background/70"
                                title="Edit Project"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setProjectToDelete(project)}
                                className="h-7 w-7 rounded-md hover:bg-rose-500/15 hover:text-rose-500"
                                title="Delete Project"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </CardFooter>
                        </Card>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 2: SKILLS */}
              {/* ========================================== */}
              {activeTab === "skills" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h1 className="text-lg font-semibold tracking-tight text-foreground">
                      Skills & Tech Stack
                    </h1>
                    <Button
                      onClick={() => setIsSkillFormOpen(true)}
                      className="shrink-0 rounded-lg"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add skill
                    </Button>
                  </div>

                  {skills.length === 0 ? (
                    <Card className="text-center py-16 rounded-xl">
                      <p className="text-sm font-medium text-foreground">No skills added yet</p>
                    </Card>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {skills.map((skill) => (
                        <Card
                          key={skill.id}
                          className="group rounded-xl p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-zinc-200/80 dark:bg-zinc-800 flex items-center justify-center text-foreground/80 shrink-0">
                              <TechIcon icon={skill.icon} name={skill.name} className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-foreground truncate">{skill.name}</div>
                              <span className="text-[11px] text-muted-foreground capitalize">
                                {skill.category}
                              </span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleSkillDelete(skill.id, skill.name)}
                            className="h-7 w-7 rounded-md opacity-60 group-hover:opacity-100 hover:bg-rose-500/15 hover:text-rose-500 shrink-0"
                            title="Remove Skill"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 3: INBOX */}
              {/* ========================================== */}
              {activeTab === "inbox" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h1 className="text-lg font-semibold tracking-tight text-foreground">
                      Inbox
                    </h1>
                    <div className="inline-flex items-center rounded-lg bg-zinc-100 dark:bg-zinc-900 p-1 gap-1 self-start sm:self-auto">
                      {(["all", "unread"] as const).map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setInboxFilter(filter)}
                          className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition cursor-pointer border-0 ${inboxFilter === filter
                            ? "bg-foreground text-background shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                          {filter === "all" ? `All (${messages.length})` : `Unread (${tabCounts.unreadMessages})`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredMessages.length === 0 ? (
                    <Card className="text-center py-16 rounded-xl">
                      <Inbox className="h-6 w-6 text-muted-foreground/60 mx-auto mb-2.5" />
                      <p className="text-sm font-medium text-foreground">
                        {inboxFilter === "unread" ? "No unread messages" : "No messages yet"}
                      </p>
                    </Card>
                  ) : (
                    <div className="space-y-2">
                      {filteredMessages.map((msg) => (
                        <Card
                          key={msg.id}
                          onClick={() => handleMessageClick(msg)}
                          className={`rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 cursor-pointer hover:bg-zinc-200/70 dark:hover:bg-zinc-800/80 ${!msg.is_read ? "bg-zinc-200/80 dark:bg-zinc-800/90" : ""
                            }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${!msg.is_read
                              ? "bg-foreground text-background"
                              : "bg-zinc-200 dark:bg-zinc-800 text-muted-foreground"
                              }`}>
                              {msg.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-foreground flex items-center gap-2 flex-wrap">
                                <span>{msg.name}</span>
                                {!msg.is_read && (
                                  <Badge variant="accent" className="px-1.5 py-0 text-[9px]">
                                    Unread
                                  </Badge>
                                )}
                                <span className="text-[11px] font-normal text-muted-foreground font-mono">
                                  {msg.email}
                                </span>
                              </div>
                              <p className={`text-xs truncate max-w-xl mt-0.5 ${!msg.is_read ? "text-foreground" : "text-muted-foreground"}`}>
                                {msg.message}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                            <span className="text-[11px] text-muted-foreground font-mono">
                              {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : ""}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => handleMessageDelete(e, msg.id)}
                              className="h-7 w-7 rounded-md hover:bg-rose-500/15 hover:text-rose-500"
                              title="Delete Message"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 4: PROFILE & HERO */}
              {/* ========================================== */}
              {activeTab === "profile" && (
                <form onSubmit={handleProfileSave} className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h1 className="text-lg font-semibold tracking-tight text-foreground">
                      Profile, Hero &amp; About Me
                    </h1>
                    <Button
                      type="submit"
                      disabled={savingProfile || uploadingHeroImage}
                      className="rounded-lg px-4 shrink-0"
                    >
                      {savingProfile ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-3.5 w-3.5" />
                          Save changes
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Hero Section Editor Card */}
                  <Card className="rounded-xl p-5 sm:p-6 space-y-4">
                    <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                      Hero Section (Text &amp; Photo)
                    </h3>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
                      {/* Hero Photo Upload & Preview */}
                      <div className="space-y-2">
                        <label className={labelClass}>Hero Photo</label>
                        <div className="relative aspect-[1.25/1] w-full max-w-[260px] rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-950">
                          <Image
                            src={heroImage || "/nadhiv-suit-original.webp"}
                            alt={fullName || "Hero photo"}
                            fill
                            sizes="260px"
                            className="object-cover object-[center_20%]"
                            unoptimized={(heroImage || "").startsWith("blob:")}
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled={uploadingHeroImage}
                            onClick={() => heroFileInputRef.current?.click()}
                            className="rounded-lg"
                          >
                            {uploadingHeroImage ? (
                              <>
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                Uploading...
                              </>
                            ) : (
                              <>
                                <ImagePlus className="h-3.5 w-3.5" />
                                Upload photo
                              </>
                            )}
                          </Button>
                          {heroImage && heroImage !== "/nadhiv-suit-original.webp" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setHeroImage("/nadhiv-suit-original.webp")}
                              className="rounded-lg text-xs"
                              title="Reset to default photo"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              Reset
                            </Button>
                          )}
                        </div>
                        <input
                          ref={heroFileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleHeroImageUpload}
                          className="hidden"
                        />
                      </div>

                      {/* Hero Text Fields */}
                      <div className="lg:col-span-2 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className={labelClass}>Hero Display Name</label>
                            <Input
                              type="text"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className={labelClass}>Job Title / Subtitle</label>
                            <Input
                              type="text"
                              value={jobTitle}
                              onChange={(e) => setJobTitle(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className={labelClass}>Hero Tagline (Bottom Left Text)</label>
                          <Textarea
                            value={heroTagline}
                            onChange={(e) => setHeroTagline(e.target.value)}
                            rows={2}
                            placeholder="I SUPPORT DESIGNERS AND AGENCIES WITH CREATIVE DEVELOPMENT"
                            className="resize-y"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className={labelClass}>Hero Photo URL (or uploaded path)</label>
                          <Input
                            type="text"
                            value={heroImage}
                            onChange={(e) => setHeroImage(e.target.value)}
                            placeholder="/nadhiv-suit-original.webp"
                          />
                        </div>
                      </div>
                    </div>
                  </Card>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <Card className="rounded-xl p-5 sm:p-6 space-y-4">
                      <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                        Contact &amp; Availability
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className={labelClass}>Location</label>
                          <Input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className={labelClass}>Availability</label>
                          <Input
                            type="text"
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className={labelClass}>Public Email</label>
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className={labelClass}>Resume / CV Link</label>
                        <Input
                          type="text"
                          value={resumeUrl}
                          onChange={(e) => setResumeUrl(e.target.value)}
                          placeholder="https://drive.google.com/cv-pdf-url"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 pt-1">
                        <div className="space-y-1.5">
                          <label className={labelClass}>Exp. Years</label>
                          <Input
                            type="text"
                            value={expYears}
                            onChange={(e) => setExpYears(e.target.value)}
                            className="text-center font-semibold"
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className={labelClass}>Projects</label>
                          <Input
                            type="text"
                            value={completedProjects}
                            onChange={(e) => setCompletedProjects(e.target.value)}
                            className="text-center font-semibold"
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className={labelClass}>Websites</label>
                          <Input
                            type="text"
                            value={websitesLaunched}
                            onChange={(e) => setWebsitesLaunched(e.target.value)}
                            className="text-center font-semibold"
                            required
                          />
                        </div>
                      </div>
                    </Card>

                    <Card className="rounded-xl p-5 sm:p-6 space-y-4">
                      <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                        Social Links
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className={labelClass}>GitHub URL</label>
                          <Input
                            type="url"
                            value={githubUrl}
                            onChange={(e) => setGithubUrl(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className={labelClass}>LinkedIn URL</label>
                          <Input
                            type="url"
                            value={linkedinUrl}
                            onChange={(e) => setLinkedinUrl(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className={labelClass}>Instagram URL</label>
                          <Input
                            type="url"
                            value={instagramUrl}
                            onChange={(e) => setInstagramUrl(e.target.value)}
                            placeholder="https://instagram.com/username"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className={labelClass}>Twitter / X URL</label>
                          <Input
                            type="url"
                            value={twitterUrl}
                            onChange={(e) => setTwitterUrl(e.target.value)}
                            placeholder="https://twitter.com/username"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className={labelClass}>YouTube URL</label>
                        <Input
                          type="url"
                          value={youtubeUrl}
                          onChange={(e) => setYoutubeUrl(e.target.value)}
                          placeholder="https://youtube.com/@channel"
                        />
                      </div>
                    </Card>
                  </div>

                  {/* About Me Section (Clean Stacked Full-Width Inputs) */}
                  <Card className="rounded-xl p-5 sm:p-6 space-y-4">
                    <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                      About Me
                    </h3>

                    <div className="space-y-1.5">
                      <label className={labelClass}>Intro Bio Hook (Lead Summary)</label>
                      <Textarea
                        value={introBio}
                        onChange={(e) => setIntroBio(e.target.value)}
                        rows={3}
                        className="resize-y leading-relaxed"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className={labelClass}>Paragraph 1 — Who You Are</label>
                      <Textarea
                        value={bioP1}
                        onChange={(e) => setBioP1(e.target.value)}
                        rows={4}
                        className="resize-y leading-relaxed"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className={labelClass}>Paragraph 2 — Philosophy &amp; Stack</label>
                      <Textarea
                        value={bioP2}
                        onChange={(e) => setBioP2(e.target.value)}
                        rows={4}
                        className="resize-y leading-relaxed"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className={labelClass}>Paragraph 3 — Interests &amp; Hobbies</label>
                      <Textarea
                        value={bioP3}
                        onChange={(e) => setBioP3(e.target.value)}
                        rows={4}
                        className="resize-y leading-relaxed"
                        required
                      />
                    </div>
                  </Card>
                </form>
              )}

              {/* ========================================== */}
              {/* TAB 5: LOGIN QUOTES MANAGER */}
              {/* ========================================== */}
              {activeTab === "quotes" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h1 className="text-lg font-semibold tracking-tight text-foreground">
                      Login Quotes
                    </h1>
                    <Button
                      onClick={handleOpenAddQuote}
                      className="shrink-0 rounded-lg"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add quote
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quotes.map((q, idx) => (
                      <Card
                        key={q.id || idx}
                        className="rounded-xl p-5 flex flex-col justify-between space-y-4"
                      >
                        <p className="text-xs sm:text-sm italic text-foreground/90 leading-relaxed">
                          &ldquo;{q.text}&rdquo;
                        </p>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-foreground text-background font-bold text-[10px] flex items-center justify-center">
                              {q.avatar || "NA"}
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-foreground">{q.author}</div>
                              <div className="text-[11px] text-muted-foreground">{q.role}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleOpenEditQuote(q)}
                              className="h-7 w-7 rounded-md"
                              title="Edit Quote"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteQuote(q.id)}
                              className="h-7 w-7 rounded-md hover:bg-rose-500/15 hover:text-rose-500"
                              title="Delete Quote"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 6: SECURITY & CREDENTIALS */}
              {/* ========================================== */}
              {activeTab === "security" && (
                <form onSubmit={handleSecuritySave} className="space-y-5 max-w-xl">
                  <div className="flex items-center justify-between gap-3">
                    <h1 className="text-lg font-semibold tracking-tight text-foreground">
                      Account Security
                    </h1>
                    <Button
                      type="submit"
                      disabled={updatingSecurity}
                      className="rounded-lg px-4 shrink-0"
                    >
                      {updatingSecurity ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-3.5 w-3.5" />
                          Save
                        </>
                      )}
                    </Button>
                  </div>

                  <Card className="rounded-xl p-5 sm:p-6 space-y-4">
                    <div className="space-y-1.5">
                      <label className={labelClass}>Admin Username</label>
                      <Input
                        type="text"
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                        placeholder="admin"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className={labelClass}>New Password (optional)</label>
                      <div className="relative">
                        <Input
                          type={showNewPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Leave blank to keep current password"
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground cursor-pointer border-0 bg-transparent"
                          aria-label={showNewPassword ? "Hide password" : "Show password"}
                        >
                          {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {newPassword && (
                      <div className="space-y-1.5">
                        <label className={labelClass}>Confirm New Password</label>
                        <div className="relative">
                          <Input
                            type={showConfirmPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                            className="pr-10"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground cursor-pointer border-0 bg-transparent"
                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                          >
                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    )}
                  </Card>
                </form>
              )}

            </div>
          )}

        </div>
      </main>

      {/* Workspace Footer (Borderless) */}
      <footer className="w-full border-0 py-6 mt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Nadhiv Adam
        </div>
      </footer>

      {/* DIALOG 1: CREATE / EDIT PROJECT */}
      <Dialog
        isOpen={isProjectFormOpen}
        onClose={() => {
          setIsProjectFormOpen(false);
          setEditingProject(undefined);
        }}
        title={editingProject ? "Edit Project Details" : "Add New Project"}
        maxWidth="max-w-3xl"
      >
        <ProjectForm
          project={editingProject}
          availableSkills={skills}
          onSuccess={handleProjectSuccess}
          onCancel={() => {
            setIsProjectFormOpen(false);
            setEditingProject(undefined);
          }}
        />
      </Dialog>

      {/* DIALOG 2: CONFIRM PROJECT DELETE */}
      <Dialog
        isOpen={!!projectToDelete}
        onClose={() => setProjectToDelete(null)}
        title="Confirm Delete Project"
      >
        <div className="text-left space-y-4">
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl border-0 bg-rose-500/10">
            <span className="shrink-0 mt-0.5">
              <AlertTriangle className="h-5 w-5 text-rose-500" />
            </span>
            <div className="text-xs font-semibold leading-relaxed text-foreground">
              Are you sure you want to delete <strong>&quot;{projectToDelete?.title}&quot;</strong>? This action cannot be undone.
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              variant="secondary"
              onClick={() => setProjectToDelete(null)}
              disabled={isDeletingProject}
            >
              Cancel
            </Button>
            <Button
              onClick={handleProjectDelete}
              disabled={isDeletingProject}
              className="bg-rose-500 text-white hover:bg-rose-600"
            >
              {isDeletingProject ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4" />
                  Delete Project
                </>
              )}
            </Button>
          </div>
        </div>
      </Dialog>

      {/* DIALOG 3: ADD NEW SKILL */}
      <Dialog
        isOpen={isSkillFormOpen}
        onClose={() => setIsSkillFormOpen(false)}
        title="Add New Technology Skill"
      >
        <SkillForm
          onSuccess={handleSkillSuccess}
          onCancel={() => setIsSkillFormOpen(false)}
        />
      </Dialog>

      {/* DIALOG 4: VIEW MESSAGE DETAILS */}
      <Dialog
        isOpen={!!viewingMessage}
        onClose={() => setViewingMessage(null)}
        title="Message Details"
      >
        {viewingMessage && (
          <div className="text-left space-y-4">
            <div className="flex flex-col sm:flex-row justify-between pb-2 gap-2">
              <div>
                <h4 className="text-sm font-bold text-foreground">{viewingMessage.name}</h4>
                <a
                  href={`mailto:${viewingMessage.email}`}
                  className="text-xs text-[#f15153] hover:underline font-mono"
                >
                  {viewingMessage.email}
                </a>
              </div>
              <span className="text-[11px] text-muted-foreground font-medium flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {viewingMessage.created_at ? new Date(viewingMessage.created_at).toLocaleString() : ""}
              </span>
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Message</label>
              <div className="rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/70 p-4 text-xs text-foreground leading-relaxed whitespace-pre-wrap">
                {viewingMessage.message}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button variant="secondary" onClick={() => setViewingMessage(null)}>
                Close
              </Button>
              <Button
                onClick={async (e) => {
                  await handleMessageDelete(e, viewingMessage.id);
                  setViewingMessage(null);
                }}
                className="bg-rose-500 text-white hover:bg-rose-600"
              >
                <Trash2 className="h-4 w-4" />
                Delete Message
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* DIALOG 5: ADD / EDIT LOGIN QUOTE */}
      <Dialog
        isOpen={isQuoteFormOpen}
        onClose={() => setIsQuoteFormOpen(false)}
        title={editingQuote ? "Edit Login Quote" : "Add New Login Quote"}
      >
        <form onSubmit={handleSaveQuote} className="space-y-4 text-left">
          <div className="space-y-1.5">
            <label className={labelClass}>Quote Text</label>
            <Textarea
              value={quoteText}
              onChange={(e) => setQuoteText(e.target.value)}
              rows={3}
              placeholder="Building high-performance applications..."
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className={labelClass}>Author Name</label>
              <Input
                type="text"
                value={quoteAuthor}
                onChange={(e) => setQuoteAuthor(e.target.value)}
                placeholder="Nadhiv Adam"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Author Role / Title</label>
              <Input
                type="text"
                value={quoteRole}
                onChange={(e) => setQuoteRole(e.target.value)}
                placeholder="Full-Stack Software Engineer"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className={labelClass}>Avatar Initials</label>
            <Input
              type="text"
              value={quoteAvatar}
              onChange={(e) => setQuoteAvatar(e.target.value)}
              placeholder="NA"
              maxLength={3}
              className="w-24 uppercase font-bold text-center"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button variant="secondary" onClick={() => setIsQuoteFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" className="px-5">
              Save Quote
            </Button>
          </div>
        </form>
      </Dialog>

    </div>
  );
}
