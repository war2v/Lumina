'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/browserClient';
import type { User } from '@supabase/supabase-js';
import { Account } from '@/app/types';
import { getAccount } from '@/lib/queries/client/getAccount';

export function useUser() {
    const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      const account = await getAccount();
      setAccount(account);
      setLoading(false);
    };

    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, [supabase.auth]);

  return { user, account, loading };
}
