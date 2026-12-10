"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const WISHLIST_STORAGE_KEY = "wishlist";
const WISHLIST_CHANGE_EVENT = "wishlist-change";
const EMPTY_WISHLIST = "[]";

function readWishlistIds(): string[] {
  const storedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
  if (!storedWishlist) return [];

  try {
    const parsed: unknown = JSON.parse(storedWishlist);
    if (!Array.isArray(parsed)) return [];

    return [...new Set(parsed.filter((id): id is string => typeof id === "string"))];
  } catch (error) {
    console.error("Could not read saved cars from localStorage.", error);
    return [];
  }
}

function getWishlistSnapshot() {
  return JSON.stringify(readWishlistIds());
}

function getServerWishlistSnapshot() {
  return EMPTY_WISHLIST;
}

function subscribeToWishlist(onChange: () => void) {
  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === WISHLIST_STORAGE_KEY || event.key === null) onChange();
  };

  window.addEventListener(WISHLIST_CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener(WISHLIST_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorageChange);
  };
}

function writeWishlistIds(ids: string[]) {
  window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(WISHLIST_CHANGE_EVENT));
}

export function useWishlist(carId?: string) {
  const snapshot = useSyncExternalStore(
    subscribeToWishlist,
    getWishlistSnapshot,
    getServerWishlistSnapshot,
  );
  const savedIds = useMemo(() => JSON.parse(snapshot) as string[], [snapshot]);

  const toggleWishlist = useCallback((id: string) => {
    const currentIds = readWishlistIds();
    const isCurrentlySaved = currentIds.includes(id);
    const updatedIds = isCurrentlySaved
      ? currentIds.filter((savedId) => savedId !== id)
      : [...currentIds, id];

    writeWishlistIds(updatedIds);
    return !isCurrentlySaved;
  }, []);

  const removeFromWishlist = useCallback((id: string) => {
    writeWishlistIds(readWishlistIds().filter((savedId) => savedId !== id));
  }, []);

  return {
    savedIds,
    isSaved: carId ? savedIds.includes(carId) : false,
    toggleWishlist,
    removeFromWishlist,
  };
}
