import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
}

function PageContainer({
  children,
}: PageContainerProps) {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {children}
      </div>
    </main>
  );
}

export default PageContainer;