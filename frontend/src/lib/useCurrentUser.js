import { useEffect, useState, useCallback } from "react";
import { getCurrentUser } from "./authApi.js";
import { demoUser } from "./demoData.js";

export function useCurrentUser() {
  const [user, setUser] = useState(demoUser);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const current = await getCurrentUser();
    setUser(current || demoUser);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { user, loading, refresh };
}
