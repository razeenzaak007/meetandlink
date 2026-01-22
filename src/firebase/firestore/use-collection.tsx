'use client';
import { useEffect, useState, useRef } from 'react';
import {
  onSnapshot,
  collection,
  query,
  where,
  getDocs,
  type Query,
  type DocumentData,
} from 'firebase/firestore';

import { useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

// Helper to check if two queries are equal
function areQueriesEqual(q1: Query | null, q2: Query | null): boolean {
  if (!q1 || !q2) return q1 === q2;
  return q1.isEqual(q2);
}

export function useCollection<T>(q: Query | null) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const queryRef = useRef<Query | null>(q);

  useEffect(() => {
    // Only update ref if query has changed
    if (!areQueriesEqual(queryRef.current, q)) {
      queryRef.current = q;
    }
  }, [q]);

  const query = queryRef.current;

  useEffect(() => {
    if (!query) {
      setData([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = onSnapshot(
      query,
      (querySnapshot) => {
        const data: T[] = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() } as T);
        });
        setData(data);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error(err);
        const permissionError = new FirestorePermissionError({
          path: (query as any)._path?.segments.join('/'),
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        setError(permissionError);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [query]);

  return { data, loading, error };
}
