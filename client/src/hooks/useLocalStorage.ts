import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Get from local storage then parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue] as const;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>("ladder-of-lies-bookmarks", []);

  const addBookmark = (claimId: string) => {
    setBookmarks((prev) => [...prev.filter((id) => id !== claimId), claimId]);
  };

  const removeBookmark = (claimId: string) => {
    setBookmarks((prev) => prev.filter((id) => id !== claimId));
  };

  const isBookmarked = (claimId: string) => {
    return bookmarks.includes(claimId);
  };

  const toggleBookmark = (claimId: string) => {
    if (isBookmarked(claimId)) {
      removeBookmark(claimId);
    } else {
      addBookmark(claimId);
    }
  };

  return {
    bookmarks,
    addBookmark,
    removeBookmark,
    isBookmarked,
    toggleBookmark,
  };
}
