import { useState } from "react";
import { Layout } from "./components/Layout";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { DashboardPage } from "./components/DashboardPage";
import { TransactionsPage } from "./components/TransactionsPage";
import { AddTransactionPage } from "./components/AddTransactionPage";
import { GoalsPage } from "./components/GoalsPage";
import { StatisticsPage } from "./components/StatisticsPage";
import { ProfilePage } from "./components/ProfilePage";

export type Page =
  | "login"
  | "register"
  | "dashboard"
  | "transactions"
  | "add-transaction"
  | "goals"
  | "statistics"
  | "profile";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("login");

  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return <LoginPage onNavigate={setCurrentPage} />;
      case "register":
        return <RegisterPage onNavigate={setCurrentPage} />;
      case "dashboard":
        return <DashboardPage />;
      case "transactions":
        return <TransactionsPage onNavigate={setCurrentPage} />;
      case "add-transaction":
        return (
          <AddTransactionPage onNavigate={setCurrentPage} />
        );
      case "goals":
        return <GoalsPage />;
      case "statistics":
        return <StatisticsPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <LoginPage onNavigate={setCurrentPage} />;
    }
  };

  // Pages sans layout (login, register)
  if (currentPage === "login" || currentPage === "register") {
    return renderPage();
  }

  // Pages avec layout
  return (
    <Layout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
    >
      {renderPage()}
    </Layout>
  );
}