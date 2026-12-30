"use client";

import { useState, type ReactNode } from "react";

export function AdminGuard({ children }: { children: ReactNode }) {
  const [authorized, setAuthorized] = useState(false);

  return <>{authorized ? children : null}</>;
}
