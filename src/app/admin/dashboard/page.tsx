"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { 
  getProjects, deleteProject, Project,
  getSkills, deleteSkill, Skill,
  getMessages, markMessageRead, deleteMessage, Message,
  getProfile, updateProfile, Profile
} from "@/lib/supabase";
import { useToast } from "@/components/ui/Toast";
import { Dialog } from "@/components/ui/Dialog";
import { ProjectForm } from "@/components/ProjectForm";
import { SkillForm } from "@/components/SkillForm";
import { 
  FolderGit2, 
  Plus, 
  ExternalLink, 
  Edit2, 
  Trash2, 
  LogOut, 
  Eye, 
  Database, 
  Layers, 
  AlertTriangle,
  Loader2,
  Mail,
  Settings,
  Calendar,
  Sparkles,
  Quote,
  KeyRound,
  Save,
  Sun,
  SunMedium,
  Moon,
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
  const [updatingSecurity, setUpdatingSecurity] = React.useState(false);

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
      const [fetchedProjects, fetchedSkills, fetchedMessages, fetchedProfile] = await Promise.all([
        getProjects(),
        getSkills(),
        getMessages(),
        getProfile(),
      ]);

      setProjects(fetchedProjects);
      setSkills(fetchedSkills);
      setMessages(fetchedMessages);

      if (fetchedProfile) {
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
      }
    } catch (err: any) {
      toast.error("Error loading dashboard resources: " + (err.message || err));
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
      toast.error("Quote text and author name are required.");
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
      toast.error("Username cannot be empty.");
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

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0A1A] text-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#f15153]" />
          <p className="text-zinc-400 text-xs font-medium tracking-wide">
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200 font-sans">
      {/* Single Unified Clean Borderless Header Navbar */}
      <header className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-xl border-0 shadow-xs transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Level: Brand, Database Status & Right User Toolbar */}
          <div className="h-16 flex items-center justify-between">
            {/* Left: Brand logo & connection status */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-xl md:text-2xl font-bold italic tracking-tight text-foreground hover:opacity-80 transition-opacity select-none flex items-center gap-2"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                Nadhiv.
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold not-italic font-sans uppercase bg-[#f15153] text-white tracking-wider shadow-xs">
                  Admin
                </span>
              </Link>

              <span className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                isMocked 
                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" 
                  : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isMocked ? "bg-amber-500" : "bg-emerald-500 animate-pulse"}`} />
                {isMocked ? "Demo Mode" : "Supabase Live"}
              </span>
            </div>

            {/* Right: Actions toolbar */}
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-all"
              >
                <Eye className="h-4 w-4" />
                View Site
              </Link>

              {mounted && (
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-all cursor-pointer border-0"
                  aria-label="Toggle Theme"
                >
                  {theme === "dark" ? (
                    <SunMedium className="h-4 w-4 text-zinc-100" />
                  ) : (
                    <Moon className="h-4 w-4 text-zinc-600" />
                  )}
                </button>
              )}

              <div className="hidden md:flex flex-col text-right px-2 pr-3">
                <span className="text-xs font-bold text-foreground truncate max-w-[140px]">{user.email}</span>
                <span className="text-[10px] text-muted-foreground">Portfolio Owner</span>
              </div>

              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 bg-rose-500/10 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer border-0"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>

          {/* Bottom Level inside Header: Integrated Tab Navigation Links */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-none pb-2 pt-1 border-0">
            {[
              { id: "projects", label: "Projects", icon: FolderGit2 },
              { id: "skills", label: "Skills Stack", icon: Layers },
              { 
                id: "inbox", 
                label: "Inbox", 
                icon: Mail, 
                badge: tabCounts.unreadMessages > 0 ? tabCounts.unreadMessages : undefined 
              },
              { id: "profile", label: "Profile & SEO", icon: Settings },
              { id: "quotes", label: "Login Quotes", icon: Quote },
              { id: "security", label: "Account Security", icon: KeyRound },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as DashboardTab)}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 border-0 ${
                    isSelected
                      ? "bg-secondary/80 text-foreground font-extrabold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                  }`}
                >
                  <TabIcon className={`h-4 w-4 ${isSelected ? "text-[#f15153]" : ""}`} />
                  {tab.label}
                  {tab.badge !== undefined && (
                    <span className="rounded-full bg-[#f15153] px-1.5 py-0.5 text-[9px] font-extrabold text-white animate-pulse">
                      {tab.badge}
                    </span>
                  )}
                  {isSelected && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#f15153] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="relative z-10 flex-grow py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {loadingData ? (
            /* Main Loading State */
            <div className="rounded-3xl border-0 bg-secondary/20 p-12 text-center flex flex-col items-center shadow-xs">
              <Loader2 className="h-8 w-8 animate-spin text-[#f15153] mb-3" />
              <p className="text-sm font-semibold text-muted-foreground">
                Loading dashboard data...
              </p>
            </div>
          ) : (
            /* Dynamic Content Tab Renderer */
            <div className="space-y-6">
              
              {/* ========================================== */}
              {/* TAB 1: PROJECTS */}
              {/* ========================================== */}
              {activeTab === "projects" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-sm font-bold text-foreground tracking-wider uppercase flex items-center gap-2">
                        <FolderGit2 className="h-4.5 w-4.5 text-[#f15153]" />
                        Projects Index ({projects.length})
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Manage software engineering builds featured in your portfolio.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingProject(undefined);
                        setIsProjectFormOpen(true);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f15153] text-white hover:bg-[#d93d3f] px-4 py-2.5 text-xs font-extrabold shadow-sm transition cursor-pointer border-0"
                    >
                      <Plus className="h-4 w-4" />
                      Add New Project
                    </button>
                  </div>

                  {projects.length === 0 ? (
                    <div className="text-center py-16 rounded-3xl border-0 bg-zinc-100 dark:bg-[#151320] shadow-sm">
                      <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground mb-3 mx-auto">
                        <FolderGit2 className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-bold text-foreground">No projects recorded</h3>
                      <p className="text-xs text-muted-foreground mt-1 max-w-[240px] leading-relaxed mx-auto">
                        Add your first project build to display in your portfolio showcase.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {projects.map((project) => (
                        <div
                          key={project.id}
                          className="rounded-2xl border-0 bg-zinc-100 dark:bg-[#14121F] p-4 flex flex-col justify-between space-y-4 transition shadow-sm hover:shadow-md"
                        >
                          <div className="space-y-3">
                            <div className="relative h-40 w-full rounded-xl overflow-hidden bg-zinc-900 border-0">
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
                                <div className="flex h-full w-full items-center justify-center text-muted-foreground bg-secondary/40">
                                  <FolderGit2 className="h-8 w-8 opacity-40" />
                                </div>
                              )}
                            </div>

                            <div>
                              <h3 className="font-bold text-sm text-foreground line-clamp-1">
                                {project.title}
                              </h3>
                              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mt-1">
                                {project.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-0">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider truncate max-w-[150px]">
                              {project.tech?.join(" • ") || "Full-Stack"}
                            </span>

                            <div className="flex items-center gap-1.5">
                              {project.link && (
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-muted-foreground hover:text-foreground transition cursor-pointer"
                                  title="View Project"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              )}
                              <button
                                onClick={() => {
                                  setEditingProject(project);
                                  setIsProjectFormOpen(true);
                                }}
                                className="p-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-muted-foreground hover:text-foreground transition cursor-pointer"
                                title="Edit Project"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => setProjectToDelete(project)}
                                className="p-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 hover:bg-rose-500/20 text-muted-foreground hover:text-rose-500 transition cursor-pointer"
                                title="Delete Project"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 2: SKILLS */}
              {/* ========================================== */}
              {activeTab === "skills" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-sm font-bold text-foreground tracking-wider uppercase flex items-center gap-2">
                        <Layers className="h-4.5 w-4.5 text-[#f15153]" />
                        Skills & Tech Stack ({skills.length})
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Manage language, framework, and tool technologies.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSkillFormOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f15153] text-white hover:bg-[#d93d3f] px-4 py-2.5 text-xs font-extrabold shadow-sm transition cursor-pointer border-0"
                    >
                      <Plus className="h-4 w-4" />
                      Add Technology
                    </button>
                  </div>

                  {skills.length === 0 ? (
                    <div className="text-center py-16 rounded-3xl border-0 bg-zinc-100 dark:bg-[#151320] shadow-sm">
                      <p className="text-xs text-muted-foreground">No skills added yet.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {skills.map((skill) => (
                        <div
                          key={skill.id}
                          className="rounded-xl border-0 bg-zinc-100 dark:bg-[#14121F] p-3 flex items-center justify-between shadow-xs transition"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-zinc-200/60 dark:bg-zinc-800/60 flex items-center justify-center text-foreground font-bold text-xs shrink-0">
                              {skill.name.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-foreground truncate">{skill.name}</div>
                              <div className="text-[10px] text-muted-foreground capitalize truncate">{skill.category}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => handleSkillDelete(skill.id, skill.name)}
                            className="p-1.5 text-muted-foreground hover:text-rose-500 transition cursor-pointer shrink-0"
                            title="Remove Skill"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 3: INBOX */}
              {/* ========================================== */}
              {activeTab === "inbox" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-sm font-bold text-foreground tracking-wider uppercase flex items-center gap-2">
                      <Mail className="h-4.5 w-4.5 text-[#f15153]" />
                      Incoming Messages ({messages.length})
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Contact form submissions from portfolio visitors.
                    </p>
                  </div>

                  {messages.length === 0 ? (
                    <div className="text-center py-16 rounded-3xl border-0 bg-zinc-100 dark:bg-[#151320] shadow-sm">
                      <p className="text-xs text-muted-foreground">No incoming messages yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          onClick={() => handleMessageClick(msg)}
                          className={`rounded-xl border-0 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 cursor-pointer transition shadow-xs ${
                            !msg.is_read
                              ? "bg-[#f15153]/10 dark:bg-[#f15153]/15 font-semibold text-foreground"
                              : "bg-zinc-100 dark:bg-[#14121F] text-muted-foreground"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-2 h-2 rounded-full shrink-0 ${!msg.is_read ? "bg-[#f15153]" : "bg-transparent"}`} />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-foreground flex items-center gap-2">
                                <span>{msg.name}</span>
                                <span className="text-[11px] font-normal text-muted-foreground font-mono">({msg.email})</span>
                              </div>
                              <p className="text-xs text-muted-foreground truncate max-w-lg mt-0.5">
                                {msg.message}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                            <span className="text-[10px] text-muted-foreground font-mono">
                              {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : ""}
                            </span>
                            <button
                              onClick={(e) => handleMessageDelete(e, msg.id)}
                              className="p-1 text-muted-foreground hover:text-rose-500 transition cursor-pointer"
                              title="Delete Message"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 4: PROFILE & SEO */}
              {/* ========================================== */}
              {activeTab === "profile" && (
                <form onSubmit={handleProfileSave} className="rounded-3xl border-0 bg-zinc-100 dark:bg-[#14121F] p-6 sm:p-8 space-y-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-0 pb-4">
                    <div>
                      <h2 className="text-sm font-bold text-foreground tracking-wider uppercase flex items-center gap-2">
                        <Settings className="h-4.5 w-4.5 text-[#f15153]" />
                        Profile Bio & Portfolio Details
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Configure public bio text, contact email, and metrics.
                      </p>
                    </div>
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f15153] text-white hover:bg-[#d93d3f] px-5 py-2.5 text-xs font-extrabold shadow-sm transition cursor-pointer disabled:opacity-50 border-0"
                    >
                      {savingProfile ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4" />
                          Save Profile
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Primary Info */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-[#f15153] tracking-wider uppercase">Identity Credentials</h3>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Full Display Name</label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Hero Job Title / Subtitle</label>
                        <input
                          type="text"
                          value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Location</label>
                          <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Availability</label>
                          <input
                            type="text"
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                            required
                          />
                        </div>
                      </div>

                      {/* Email & Resume */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Public Email</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Resume / CV Link</label>
                        <input
                          type="text"
                          value={resumeUrl}
                          onChange={(e) => setResumeUrl(e.target.value)}
                          placeholder="https://drive.google.com/cv-pdf-url"
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                        />
                      </div>
                    </div>

                    {/* Right Column: Socials & Metrics */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-[#f15153] tracking-wider uppercase">Socials & Metric Stats</h3>

                      {/* Social handles */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">GitHub Profile URL</label>
                          <input
                            type="url"
                            value={githubUrl}
                            onChange={(e) => setGithubUrl(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">LinkedIn Profile URL</label>
                          <input
                            type="url"
                            value={linkedinUrl}
                            onChange={(e) => setLinkedinUrl(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Instagram URL</label>
                          <input
                            type="url"
                            value={instagramUrl}
                            onChange={(e) => setInstagramUrl(e.target.value)}
                            placeholder="https://instagram.com/username"
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Twitter / X URL</label>
                          <input
                            type="url"
                            value={twitterUrl}
                            onChange={(e) => setTwitterUrl(e.target.value)}
                            placeholder="https://twitter.com/username"
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">YouTube Channel URL</label>
                        <input
                          type="url"
                          value={youtubeUrl}
                          onChange={(e) => setYoutubeUrl(e.target.value)}
                          placeholder="https://youtube.com/@channel"
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                        />
                      </div>

                      {/* Metric widgets */}
                      <div className="grid grid-cols-3 gap-2">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Experience Years</label>
                          <input
                            type="text"
                            value={expYears}
                            onChange={(e) => setExpYears(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 text-center"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Projects Done</label>
                          <input
                            type="text"
                            value={completedProjects}
                            onChange={(e) => setCompletedProjects(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 text-center"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Websites Live</label>
                          <input
                            type="text"
                            value={websitesLaunched}
                            onChange={(e) => setWebsitesLaunched(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 text-center"
                            required
                          />
                        </div>
                      </div>

                      {/* Summary Bio */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Intro Bio Hook</label>
                        <textarea
                          value={introBio}
                          onChange={(e) => setIntroBio(e.target.value)}
                          rows={2}
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 resize-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative Bio Editor Section */}
                  <div className="space-y-3.5 pt-4 border-0">
                    <h3 className="text-xs font-bold text-[#f15153] tracking-wider uppercase">About Page Narrative Paragraphs</h3>
                    
                    <div className="space-y-3">
                      {/* Bio 1 */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Paragraph 1 (Who you are)</label>
                        <textarea
                          value={bioP1}
                          onChange={(e) => setBioP1(e.target.value)}
                          rows={3}
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 resize-none"
                          required
                        />
                      </div>

                      {/* Bio 2 */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Paragraph 2 (Philosophy / Stack details)</label>
                        <textarea
                          value={bioP2}
                          onChange={(e) => setBioP2(e.target.value)}
                          rows={3}
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 resize-none"
                          required
                        />
                      </div>

                      {/* Bio 3 */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">Paragraph 3 (Interest details / Off-work hobby)</label>
                        <textarea
                          value={bioP3}
                          onChange={(e) => setBioP3(e.target.value)}
                          rows={3}
                          className="w-full px-4 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 resize-none"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* ========================================== */}
              {/* TAB 5: LOGIN QUOTES MANAGER */}
              {/* ========================================== */}
              {activeTab === "quotes" && (
                <div className="rounded-3xl border-0 bg-zinc-100 dark:bg-[#14121F] p-6 sm:p-8 space-y-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-0 pb-4">
                    <div>
                      <h2 className="text-sm font-bold text-foreground tracking-wider uppercase flex items-center gap-2">
                        <Quote className="h-4.5 w-4.5 text-[#f15153]" />
                        Admin Login Quotes ({quotes.length})
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Configure quotes rotating on the left panel of the admin login page.
                      </p>
                    </div>
                    <button
                      onClick={handleOpenAddQuote}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f15153] text-white hover:bg-[#d93d3f] px-4 py-2.5 text-xs font-extrabold shadow-sm transition cursor-pointer border-0"
                    >
                      <Plus className="h-4 w-4" />
                      Add New Quote
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quotes.map((q, idx) => (
                      <div
                        key={q.id || idx}
                        className="rounded-2xl border-0 bg-zinc-200/50 dark:bg-zinc-900/50 p-5 flex flex-col justify-between space-y-4 transition"
                      >
                        <p className="text-xs italic text-foreground leading-relaxed">
                          &ldquo;{q.text}&rdquo;
                        </p>
                        <div className="flex items-center justify-between pt-3 border-0">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-[#f15153] text-white font-bold text-[10px] flex items-center justify-center shadow-xs">
                              {q.avatar || "NA"}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-foreground">{q.author}</div>
                              <div className="text-[10px] text-muted-foreground">{q.role}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleOpenEditQuote(q)}
                              className="p-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-muted-foreground hover:text-foreground transition cursor-pointer"
                              title="Edit Quote"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteQuote(q.id)}
                              className="p-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 hover:bg-rose-500/20 text-muted-foreground hover:text-rose-500 transition cursor-pointer"
                              title="Delete Quote"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 6: SECURITY & CREDENTIALS */}
              {/* ========================================== */}
              {activeTab === "security" && (
                <form onSubmit={handleSecuritySave} className="rounded-3xl border-0 bg-zinc-100 dark:bg-[#14121F] p-6 sm:p-8 space-y-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-0 pb-4">
                    <div>
                      <h2 className="text-sm font-bold text-foreground tracking-wider uppercase flex items-center gap-2">
                        <KeyRound className="h-4.5 w-4.5 text-[#f15153]" />
                        Account & Credentials Settings
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Update administrator username and password for panel access.
                      </p>
                    </div>
                    <button
                      type="submit"
                      disabled={updatingSecurity}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f15153] text-white hover:bg-[#d93d3f] px-5 py-2.5 text-xs font-extrabold shadow-sm transition cursor-pointer disabled:opacity-50 border-0"
                    >
                      {updatingSecurity ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4" />
                          Save Credentials
                        </>
                      )}
                    </button>
                  </div>

                  <div className="max-w-xl space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground">
                        Admin Username
                      </label>
                      <input
                        type="text"
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                        placeholder="admin"
                        className="w-full px-4 py-3 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 font-medium"
                        required
                      />
                      <p className="text-[11px] text-muted-foreground">
                        Used to sign in to the admin panel.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground">
                        New Password (optional)
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Leave blank to keep current password"
                        className="w-full px-4 py-3 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 font-medium"
                      />
                    </div>

                    {newPassword && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter new password"
                          className="w-full px-4 py-3 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 font-medium"
                          required
                        />
                      </div>
                    )}
                  </div>
                </form>
              )}

            </div>
          )}

        </div>
      </main>

      {/* Workspace Footer - Borderless */}
      <footer className="w-full border-0 py-8 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Nadhiv Adam Portfolio Admin Control Panel. Developed with Next.js & Supabase.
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
      >
        <ProjectForm
          project={editingProject}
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
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl border-0 bg-rose-500/10 text-rose-300">
            <span className="shrink-0 mt-0.5">
              <AlertTriangle className="h-5 w-5 text-rose-500 animate-pulse" />
            </span>
            <div className="text-xs font-semibold leading-relaxed text-foreground">
              Are you sure you want to delete <strong>&quot;{projectToDelete?.title}&quot;</strong>? This action cannot be undone.
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-0">
            <button
              onClick={() => setProjectToDelete(null)}
              disabled={isDeletingProject}
              className="px-4 py-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 text-foreground hover:bg-secondary text-xs font-semibold transition cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleProjectDelete}
              disabled={isDeletingProject}
              className="flex items-center gap-1.5 bg-rose-500 text-white hover:bg-rose-600 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer disabled:opacity-50 border-0"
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
            </button>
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
            <div className="flex flex-col sm:flex-row justify-between border-0 pb-3 gap-2">
              <div>
                <h4 className="text-sm font-bold text-foreground">{viewingMessage.name}</h4>
                <a
                  href={`mailto:${viewingMessage.email}`}
                  className="text-xs text-primary hover:underline font-mono"
                >
                  {viewingMessage.email}
                </a>
              </div>
              <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {viewingMessage.created_at ? new Date(viewingMessage.created_at).toLocaleString() : ""}
              </span>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground uppercase">Message</label>
              <div className="rounded-xl border-0 bg-secondary/15 p-4 text-xs text-foreground leading-relaxed whitespace-pre-wrap">
                {viewingMessage.message}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-0">
              <button
                onClick={() => setViewingMessage(null)}
                className="px-4 py-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 text-foreground hover:bg-secondary text-xs font-semibold transition cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={async (e) => {
                  await handleMessageDelete(e, viewingMessage.id);
                  setViewingMessage(null);
                }}
                className="flex items-center gap-1.5 bg-rose-500 text-white hover:bg-rose-600 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer border-0"
              >
                <Trash2 className="h-4 w-4" />
                Delete Message
              </button>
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
            <label className="text-xs font-bold text-foreground">Quote Text</label>
            <textarea
              value={quoteText}
              onChange={(e) => setQuoteText(e.target.value)}
              rows={3}
              placeholder="Building high-performance applications..."
              className="w-full px-3.5 py-2.5 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">Author Name</label>
              <input
                type="text"
                value={quoteAuthor}
                onChange={(e) => setQuoteAuthor(e.target.value)}
                placeholder="Nadhiv Adam"
                className="w-full px-3.5 py-2 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">Author Role / Title</label>
              <input
                type="text"
                value={quoteRole}
                onChange={(e) => setQuoteRole(e.target.value)}
                placeholder="Full-Stack Software Engineer"
                className="w-full px-3.5 py-2 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">Avatar Initials</label>
            <input
              type="text"
              value={quoteAvatar}
              onChange={(e) => setQuoteAvatar(e.target.value)}
              placeholder="NA"
              maxLength={3}
              className="w-24 px-3.5 py-2 rounded-xl border-0 bg-zinc-200/50 dark:bg-zinc-900/60 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 uppercase font-bold text-center"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-0">
            <button
              type="button"
              onClick={() => setIsQuoteFormOpen(false)}
              className="px-4 py-2 rounded-xl border-0 bg-zinc-200/60 dark:bg-zinc-800/60 text-foreground hover:bg-secondary text-xs font-semibold transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#f15153] text-white font-bold hover:bg-[#d93d3f] text-xs transition cursor-pointer border-0"
            >
              Save Quote
            </button>
          </div>
        </form>
      </Dialog>

    </div>
  );
}
