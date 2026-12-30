"use client";

import { useEffect, useState, type ReactNode } from "react";

export function AdminGuard({ children }: { children: ReactNode }) {
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Pemeriksaan akses akan ditambahkan pada tahap berikutnya.
  }, []);

  return <>{authorized ? children : null}</>;
}
