
import { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { X } from "lucide-react";
import { Sidebar } from "../components/layout/Sidebar";
import { Topbar } from "../components/layout/Topbar";
import { NewOperationModal } from "../features/transactions/components/NewOperationModal";

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isOperationModalOpen, setIsOperationModalOpen] = useState(false);
  const [operationNotice, setOperationNotice] = useState("");
  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((open) => !open);
  }, []);
  const openOperationModal = useCallback(() => {
    setOperationNotice("");
    setIsOperationModalOpen(true);
  }, []);
  const closeOperationModal = useCallback(() => {
    setIsOperationModalOpen(false);
  }, []);
  const saveOperation = useCallback((operation) => {
    const action =
      operation.status === "draft" ? "Brouillon préparé" : "Opération préparée";
    setOperationNotice(
      `${action} en mode démonstration : ${operation.description}`
    );
  }, []);

  useEffect(() => {
    if (!isSidebarOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeSidebar();
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) closeSidebar();
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [closeSidebar, isSidebarOpen]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50">
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className="ml-0 min-h-screen min-w-0 lg:ml-[244px]">
        <Topbar
          onNewOperation={openOperationModal}
          onToggleSidebar={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
        />

        <main className="min-w-0 px-3 pb-6 pt-20 sm:px-5 sm:pb-8 md:px-7">
          <Outlet context={{ onNewOperation: openOperationModal }} />
        </main>
      </div>
      {isOperationModalOpen && (
        <NewOperationModal
          onClose={closeOperationModal}
          onSave={saveOperation}
        />
      )}
      {operationNotice && !isOperationModalOpen && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[110] flex max-w-md items-start gap-3 rounded-xl border border-teal-100 bg-white p-4 text-sm text-slate-700 shadow-xl"
        >
          <span>{operationNotice}</span>
          <button
            type="button"
            aria-label="Fermer le message"
            onClick={() => setOperationNotice("")}
            className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-100"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
