import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

async function ensureSession(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  if (data.session?.user) return data.session.user.id;
  const { data: signIn, error } = await supabase.auth.signInAnonymously();
  if (error || !signIn.user) return null;
  return signIn.user.id;
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [ownerId, setOwnerId] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const id = await ensureSession();
      if (cancelled || !id) {
        setLoading(false);
        return;
      }
      setOwnerId(id);
      const { data } = await supabase
        .from("favorites")
        .select("memory_key");
      if (!cancelled && data) {
        setFavorites(new Set(data.map((r) => r.memory_key)));
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const toggle = useCallback(
    async (memoryKey: string) => {
      if (!ownerId) return;
      const isFav = favorites.has(memoryKey);
      const next = new Set(favorites);
      if (isFav) {
        next.delete(memoryKey);
        setFavorites(next);
        await supabase
          .from("favorites")
          .delete()
          .eq("memory_key", memoryKey);
      } else {
        next.add(memoryKey);
        setFavorites(next);
        await supabase
          .from("favorites")
          .insert({ owner_id: ownerId, memory_key: memoryKey });
      }
    },
    [favorites, ownerId],
  );

  return { favorites, toggle, loading };
}