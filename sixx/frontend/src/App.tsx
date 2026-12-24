import { Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/scroll/ScrollToTop";
import { WebsiteVisitTracker } from "./utils/websiteAnalytics";

// Marketing Pages
import Homepage from "./pages/marketing/pages/Homepage";
import NewsletterPage from "./pages/marketing/pages/NewsletterPage";
import AboutUsPage from "./pages/marketing/pages/AboutUsPage";
import FourOFourPage from "./pages/errors/FourOFourPage";
import BlogPage from "./pages/blog/BlogPage";
import BlogArticlePage from "./pages/blog/BlogArticlePage";
import EcosystemPage from "./pages/marketing/pages/EcosystemPage";
import PlatformsPage from "./pages/marketing/pages/PlatformsPage";
import DonationsPage from "./pages/marketing/pages/DonationsPage";
import TheMissionPage from "./pages/marketing/pages/TheMissionPage";
import JoinTheTeamPage from "./pages/marketing/pages/JoinTheTeamPage";
import MakingADifferencePage from "./pages/marketing/pages/MakingADifferencePage";
import StatusPage from "./pages/marketing/pages/StatusPage";
import StatusHistoryPage from "./pages/marketing/pages/StatusHistoryPage";
import GrowthAndImpactPage from "./pages/marketing/pages/GrowthAndImpactPage";
import EcosystemPolicyPage from "./pages/shared/EcosystemPolicyPage";
import PrivacyPolicyPage from "./pages/shared/PrivacyPolicyPage";
import TermsPage from "./pages/shared/TermsPage";
import DataProtectionPolicy from "./pages/shared/DataProtectionPolicy";
import AviationPage from "./pages/marketing/pages/AviationPage";
import EntertainmentPage from "./pages/marketing/pages/EntertainmentPage";
import AdvertiseWithUsPage from "./pages/marketing/components/company/advertisement/AdvertiseWithUsPage";

// Auth
import LoginPage from "./pages/auth/LoginPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RoleGuard from "./components/auth/RoleGuard";

// Admin Layout
import DashboardLayout from "./components/layout/DashboardLayout";

// Employee Layout
import EmployeeLayout from "./components/layout/EmployeeLayout";

// Employee Pages
import EmployeeDashboardPage from "./pages/employee/DashboardPage";
import EmployeeProfilePage from "./pages/employee/EmployeeProfilePage";
import EmployeeSchedulePage from "./pages/employee/SchedulePage";
import EmployeeTimeClockPage from "./pages/employee/TimeClockPage";
import EmployeeTimeOffPage from "./pages/employee/TimeOffRequestPage";
import EmployeeSickLeavePage from "./pages/employee/SickLeavePage";
import EmployeePayHistoryPage from "./pages/employee/PayHistoryPage";
import EmployeeMyPayoutPage from "./pages/employee/MyPayoutPage";
import EmployeeNotificationsPage from "./pages/employee/NotificationsPage";
import LeaveBalancePage from "./pages/employee/LeaveBalancePage";
import MyLeaveRequestsPage from "./pages/employee/MyLeaveRequestsPage";

// Admin Modules
import DashboardPage from "./pages/admin/dashboard/DashboardPage";
import AnalyticsPage from "./pages/admin/analytics/AnalyticsPage";
import TaskAnalyticsPage from "./pages/admin/analytics/TaskAnalyticsPage";
import EmployeeManagementPage from "./pages/admin/employees/EmployeeManagementPage";
import AddEmployeePage from "./pages/admin/employees/AddEmployeePage";
import EmployeeRolesPage from "./pages/admin/employees/EmployeeRolesPage";
import EmployeeTasksPage from "./pages/admin/employees/EmployeeTasksPage";
import UpcomingShiftsPage from "./pages/admin/employees/UpcomingShiftsPage";
import OvertimeShiftsPage from "./pages/admin/employees/OvertimeShiftsPage";
import PayrollHistoryPage from "./pages/admin/employees/PayrollHostoryPage";
import EmployeePayrollDetailPage from "./pages/admin/employees/EmployeePayrollDetailPage";
import PayoutSchedulePage from "./pages/admin/employees/PayoutSchedulePage";
import BlogManagementPage from "./pages/admin/blog/BlogManagementPage";
import BlogDraftsPage from "./pages/blog/BlogDraftsPage";
import ScheduledBlogsPage from "./pages/admin/blog/ScheduledBlogsPage";
import ViewBlogsPage from "./pages/admin/blog/ViewBlogsPage";
import PermissionsPage from "./pages/admin/permissions/PermissionsPage";
import CompanySettingsPage from "./pages/admin/settings/CompanySettingsPage";
import AdminProfilePage from "./pages/admin/settings/AdminProfilePage";
import LeaveDashboardPage from "./pages/admin/leave/LeaveDashboardPage";
import LeaveRequestsPage from "./pages/admin/leave/LeaveRequestsPage";
import LeavePoliciesPage from "./pages/admin/leave/LeavePoliciesPage";
import LeaveBalancesPage from "./pages/admin/leave/LeaveBalancesPage";
import SettingsIndex from "./pages/admin/settings/index";
import SettingsProfile from "./pages/admin/settings/AdminProfilePage";
import SettingsCompany from "./pages/admin/settings/CompanySettingsPage";
import SettingsCreateEmployee from "./pages/admin/settings/CreateEmployeePage";
import SettingsDeleteEmployee from "./pages/admin/settings/DeleteEmployeePage";
import SettingsManageRoles from "./pages/admin/settings/ManageRolesPage";
import SettingsSystem from "./pages/admin/settings/SystemsPreferencesPage";
import StatusManagementPage from "./pages/admin/status/StatusManagementPage";
import CareersManagementPage from "./pages/admin/careers/CareersManagementPage";
import ApplicantsPage from "./pages/admin/careers/ApplicantsPage";
import WebsiteAnalyticsPage from "./pages/admin/analytics/WebsiteAnalyticsPage";
import NewsletterAnalyticsPage from "./pages/admin/analytics/NewsletterAnalyticsPage";
import NewsletterSettingsPage from "./pages/admin/newsletter/NewsletterSettingsPage";
import BlogAnalyticsPage from "./pages/admin/analytics/BlogAnalyticsPage";
import ArticleInflationPage from "./pages/admin/analytics/ArticleInflationPage";
import ContactPage from "./pages/marketing/pages/ContactPage";
import { Navigate } from "react-router-dom";

function App() {
  return (
    <>
      <ScrollToTop />
      <WebsiteVisitTracker />

      <Routes>
        {/* Marketing Routes */}
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/FourOFour" element={<FourOFourPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogArticlePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/ecosystem" element={<EcosystemPage />} />
        <Route path="/platforms" element={<PlatformsPage />} />
        <Route path="/donations" element={<DonationsPage />} />
        <Route path="/the-mission" element={<TheMissionPage />} />
        <Route path="/join-the-team" element={<JoinTheTeamPage />} />
        <Route path="/making-a-difference" element={<MakingADifferencePage />} />
        <Route path="/newsletter" element={<NewsletterPage />} />
        <Route path="/status" element={<StatusPage />} />
        <Route path="/status/history" element={<StatusHistoryPage />} />
        <Route path="/growth-and-impact" element={<GrowthAndImpactPage />} />
        <Route path="/ecosystem-policy" element={<EcosystemPolicyPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsPage />} />
        <Route path="/data-protection" element={<DataProtectionPolicy />} />
        <Route path="/aviation" element={<AviationPage />} />
        <Route path="/entertainment" element={<EntertainmentPage />} />
        <Route path="/advertise-with-us" element={<AdvertiseWithUsPage />} />

        {/* ============================
            ADMIN ROUTES (Protected)
           ============================ */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={["admin"]}>
                <DashboardLayout />
              </RoleGuard>
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="analytics/tasks" element={<TaskAnalyticsPage />} />
          <Route path="analytics/website" element={<WebsiteAnalyticsPage />} />
          <Route path="analytics/blog" element={<BlogAnalyticsPage />} />
          <Route path="analytics/article-inflation" element={<ArticleInflationPage />} />
          <Route path="newsletter" element={<NewsletterAnalyticsPage />} />
          <Route path="newsletter/settings" element={<NewsletterSettingsPage />} />
          <Route path="employees" element={<EmployeeManagementPage />} />
          <Route path="employees/add" element={<AddEmployeePage />} />
          <Route path="employees/roles" element={<EmployeeRolesPage />} />
          <Route path="employees/tasks" element={<EmployeeTasksPage />} />
          <Route path="employees/shifts" element={<UpcomingShiftsPage />} />
          <Route path="employees/overtime" element={<OvertimeShiftsPage />} />
          <Route path="employees/payroll" element={<PayrollHistoryPage />} />
          <Route path="employees/:employeeId/payroll" element={<EmployeePayrollDetailPage />} />
          <Route path="employees/payout-schedule" element={<PayoutSchedulePage />} />
          <Route path="blog" element={<BlogManagementPage />} />
          <Route path="blog/drafts" element={<BlogDraftsPage />} />
          <Route path="blog/:id/edit" element={<BlogManagementPage />} />
          <Route path="blog/view" element={<ViewBlogsPage />} />
          <Route path="blog/scheduled" element={<ScheduledBlogsPage />} />
          <Route path="permissions" element={<PermissionsPage />} />
          <Route path="settings" element={<CompanySettingsPage />} />
          <Route path="settings/profile" element={<AdminProfilePage />} />
          <Route path="leave" element={<LeaveDashboardPage />} />
          <Route path="leave/requests" element={<LeaveRequestsPage />} />
          <Route path="leave/policies" element={<LeavePoliciesPage />} />
          <Route path="leave/balances" element={<LeaveBalancesPage />} />
          <Route path="settings" element={<SettingsIndex />} />
          <Route path="settings/profile" element={<SettingsProfile />} />
          <Route path="settings/company" element={<SettingsCompany />} />
          <Route path="settings/create-employee" element={<SettingsCreateEmployee />} />
          <Route path="settings/delete-employee" element={<SettingsDeleteEmployee />} />
          <Route path="settings/manage-roles" element={<SettingsManageRoles />} />
          <Route path="settings/system" element={<SettingsSystem />} />
          <Route path="status" element={<StatusManagementPage />} />
          <Route path="careers" element={<CareersManagementPage />} />
          <Route path="careers/applicants" element={<ApplicantsPage />} />

          {/* Catch unregistered admin paths — redirect to dashboard instead of empty shell */}
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>

        {/* ============================
            EMPLOYEE ROUTES (Protected)
           ============================ */}
        <Route
          path="/employee"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={["employee", "admin"]}>
                <EmployeeLayout />
              </RoleGuard>
            </ProtectedRoute>
          }
        >
          <Route index element={<EmployeeDashboardPage />} />
          <Route path="profile" element={<EmployeeProfilePage />} />
          <Route path="schedule" element={<EmployeeSchedulePage />} />
          <Route path="time-clock" element={<EmployeeTimeClockPage />} />
          <Route path="time-off" element={<EmployeeTimeOffPage />} />
          <Route path="sick-leave" element={<EmployeeSickLeavePage />} />
          <Route path="pay-history" element={<EmployeePayHistoryPage />} />
          <Route path="my-payout" element={<EmployeeMyPayoutPage />} />
          <Route path="notifications" element={<EmployeeNotificationsPage />} />
          <Route path="leave-balance" element={<LeaveBalancePage />} />
          <Route path="my-requests" element={<MyLeaveRequestsPage />} />
          {/* Catch unregistered employee paths */}
          <Route path="*" element={<Navigate to="/employee" replace />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<FourOFourPage />} />
      </Routes>
    </>
  );
}

export default App;
