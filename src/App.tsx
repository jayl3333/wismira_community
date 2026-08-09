import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";
import { useAuth, adminRouteGuard } from "./hooks/useAuth";
import { UserRole } from "./types/admin";
import Home from "./pages/Home";
import CompaniesPage from "./pages/CompaniesPage";
import CompanyDetail from "./pages/CompanyDetail";
import SupplierListPage from "./pages/SupplierList";
import SupplierDetailPage from "./pages/SupplierDetail";
import DatasetsPage from "./pages/DatasetsPage";
import DatasetDetail from "./pages/DatasetDetail";
import DatasetCompare from "./pages/DatasetCompare";
import ResourcesPage from "./pages/ResourcesPage";
import KnowledgePage from "./pages/KnowledgePage";
import KnowledgeDetail from "./pages/KnowledgeDetail";
import AboutPage from "./pages/AboutPage";
import ProfilePage from "./pages/ProfilePage";
import CompliancePage from "./pages/CompliancePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForbiddenPage from "./pages/ForbiddenPage";
// Admin pages
import AdminDashboardPage from "./pages/admin/AdminDashboard";
import AdminAuditPage from "./pages/admin/AdminAudit";
import AdminCompanyPage from "./pages/admin/AdminCompany";
import AdminSupplierManagePage from "./pages/admin/AdminSupplierManage";
import AdminDatasetManagePage from "./pages/admin/AdminDatasetManage";
import AdminAssetsPage from "./pages/admin/AdminAssets";
import AdminUserManagePage from "./pages/admin/AdminUserManage";
import AdminSupplierMePage from "./pages/admin/AdminSupplierMe";
import AdminDatasetMyPage from "./pages/admin/AdminDatasetMy";
import AdminKnowledgePage from "./pages/admin/AdminKnowledge";
import AdminMessagesPage from "./pages/admin/AdminMessages";
import AdminTagsPage from "./pages/admin/AdminTags";
import AdminLinksPage from "./pages/admin/AdminLinks";
import AdminReportsPage from "./pages/admin/AdminReports";
import QaListPage from "./pages/QaListPage";
import QaDetailPage from "./pages/QaDetailPage";
import QaAskPage from "./pages/QaAskPage";
import type { Company } from "./types/company";
import type { Supplier } from "./types/supplier";
import type { Dataset } from "./types/dataset";
import type { KnowledgeArticle } from "./types/knowledge";
import type { QAQuestion } from "./types/qa";

// ═══════════════ Route parser ═══════════════

interface RouteState {
  view: string;
  params: Record<string, string>;
}

function parseRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, "") || "";
  const pathOnly = raw.split("?")[0];
  const parts = pathOnly.split("/").filter(Boolean);

  if (parts.length === 0 || parts[0] === "home") return { view: "home", params: {} };
  if (parts[0] === "companies") return { view: "companies", params: {} };
  if (parts[0] === "suppliers" && !parts[1]) return { view: "suppliers", params: {} };
  if (parts[0] === "datasets" && !parts[1]) return { view: "datasets", params: {} };
  if (parts[0] === "resources") return { view: "resources", params: {} };
  if (parts[0] === "knowledge" && !parts[1]) return { view: "knowledge", params: {} };
  if (parts[0] === "about") return { view: "about", params: {} };
  if (parts[0] === "profile") return { view: "profile", params: {} };
  if (parts[0] === "compliance") return { view: "compliance", params: {} };
  if (parts[0] === "login") return { view: "login", params: {} };
  if (parts[0] === "register") return { view: "register", params: {} };
  if (parts[0] === "403") return { view: "forbidden", params: {} };
  if (parts[0] === "qa" && !parts[1]) return { view: "qa", params: {} };
  if (parts[0] === "qa" && parts[1] === "ask") return { view: "qa-ask", params: {} };

  if (parts[0] === "company" && parts[1]) return { view: "company-detail", params: { id: parts[1] } };
  if (parts[0] === "supplier" && parts[1]) return { view: "supplier-detail", params: { id: parts[1] } };
  if (parts[0] === "datasets" && parts[1] === "compare") {
    const ids = raw.split("?")[1]?.replace("ids=", "") ?? "";
    return { view: "dataset-compare", params: { ids } };
  }
  if (parts[0] === "dataset" && parts[1]) return { view: "dataset-detail", params: { id: parts[1] } };
  if (parts[0] === "knowledge" && parts[1]) return { view: "knowledge-detail", params: { id: parts[1] } };
  if (parts[0] === "qa" && parts[1] && parts[1] !== "ask") return { view: "qa-detail", params: { id: parts[1] } };

  // Admin routes
  if (parts[0] === "admin") {
    const child = parts[1] || "dashboard";
    // Map URL paths to view keys
    const adminMap: Record<string, string> = {
      login: "admin-login",
      dashboard: "admin-dashboard",
      audit: "admin-audit",
      company: "admin-company",
      "supplier-manage": "admin-supplier-manage",
      "dataset-manage": "admin-dataset-manage",
      assets: "admin-assets",
      "user-manage": "admin-user-manage",
      "supplier-me": "admin-supplier-me",
      "dataset-my": "admin-dataset-my",
      knowledge: "admin-knowledge",
      message: "admin-message",
      tags: "admin-tags",
      links: "admin-links",
      reports: "admin-reports",
    };
    return { view: adminMap[child] ?? "admin-dashboard", params: {} };
  }

  return { view: "home", params: {} };
}

// ═══════════════ App ═══════════════

export default function App() {
  const [route, setRoute] = useState<RouteState>(parseRoute);
  const [loginOpen, setLoginOpen] = useState(false);
  const [guardReason, setGuardReason] = useState("");
  const { isLoggedIn, role, user } = useAuth();

  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [route.view, route.params.id]);

  // Route guard for admin pages
  useEffect(() => {
    if (route.view.startsWith("admin-") && route.view !== "admin-login") {
      const childRoute = route.view.replace("admin-", "");
      const result = adminRouteGuard(childRoute, role);
      if (!result.allowed) {
        setGuardReason(result.reason ?? "");
        window.location.hash = result.redirectTo ?? "#/login";
      }
    }
  }, [route.view, role]);

  const navigate = (hash: string) => { window.location.hash = hash; };
  const goToCompany = (c: Company) => navigate("/company/" + c.id);
  const goToSupplier = (s: Supplier) => navigate("/supplier/" + s.id);
  const goToDataset = (d: Dataset) => navigate("/dataset/" + d.id);
  const goToArticle = (a: KnowledgeArticle) => navigate("/knowledge/" + a.id);
  const goToQuestion = (q: QAQuestion) => navigate("/qa/" + q.id);

  const activeNav = (
    route.view === "company-detail" ? "companies" :
    route.view === "supplier-detail" ? "suppliers" :
    route.view === "dataset-detail" ? "datasets" :
    route.view.startsWith("admin-") ? "about" :
    route.view
  );

  const isAdmin = route.view.startsWith("admin-");

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      {!isAdmin && <Navbar active={activeNav} onOpenLogin={() => setLoginOpen(true)} />}

      {/* ─── Public routes ─── */}
      {route.view === "home" && <Home />}
      {route.view === "companies" && <CompaniesPage onSelect={goToCompany} />}
      {route.view === "company-detail" && <CompanyDetail companyId={route.params.id} onBack={() => navigate("/companies")} />}
      {route.view === "suppliers" && <SupplierListPage onSelect={goToSupplier} />}
      {route.view === "supplier-detail" && <SupplierDetailPage supplierId={route.params.id} onBack={() => navigate("/suppliers")} />}
      {route.view === "datasets" && <DatasetsPage onSelect={goToDataset} />}
      {route.view === "dataset-detail" && <DatasetDetail datasetId={route.params.id} onBack={() => navigate("/datasets")} />}
      {route.view === "dataset-compare" && <DatasetCompare ids={route.params.ids} onBack={() => navigate("/datasets")} />}
      {route.view === "resources" && <ResourcesPage onOpen={(c: Company) => goToCompany(c)} />}
      {route.view === "knowledge" && <KnowledgePage onSelect={goToArticle} />}
      {route.view === "knowledge-detail" && <KnowledgeDetail articleId={route.params.id} onBack={() => navigate("/knowledge")} />}
      {route.view === "about" && <AboutPage />}
      {route.view === "profile" && <ProfilePage onBack={() => navigate("/")} />}
      {route.view === "compliance" && <CompliancePage />}
      {route.view === "login" && <LoginPage onLoginSuccess={() => {}} redirectAfter={isLoggedIn ? (role === "admin" ? "#/admin/dashboard" : "#/") : undefined} />}
      {route.view === "register" && <RegisterPage />}
      {route.view === "forbidden" && <ForbiddenPage reason={guardReason} />}
      {route.view === "qa" && <QaListPage onSelect={goToQuestion} />}
      {route.view === "qa-detail" && <QaDetailPage questionId={route.params.id} onBack={() => navigate("/qa")} />}
      {route.view === "qa-ask" && <QaAskPage />}

      {/* ─── Admin login (reuses LoginPage) ─── */}
      {route.view === "admin-login" && <LoginPage onLoginSuccess={() => {}} redirectAfter="#/admin/dashboard" />}

      {/* ─── Admin routes (guard already checked above) ─── */}
      {route.view === "admin-dashboard" && <AdminDashboardPage />}
      {route.view === "admin-audit" && <AdminAuditPage />}
      {route.view === "admin-company" && <AdminCompanyPage />}
      {route.view === "admin-supplier-manage" && <AdminSupplierManagePage />}
      {route.view === "admin-dataset-manage" && <AdminDatasetManagePage />}
      {route.view === "admin-assets" && <AdminAssetsPage />}
      {route.view === "admin-user-manage" && <AdminUserManagePage />}
      {route.view === "admin-supplier-me" && <AdminSupplierMePage />}
      {route.view === "admin-dataset-my" && <AdminDatasetMyPage />}
      {route.view === "admin-knowledge" && <AdminKnowledgePage />}
      {route.view === "admin-message" && <AdminMessagesPage />}
      {route.view === "admin-tags" && <AdminTagsPage />}
      {route.view === "admin-links" && <AdminLinksPage />}
      {route.view === "admin-reports" && <AdminReportsPage />}

      {route.view === "home" && <Footer />}

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
