import { useCallback, useEffect, useRef, useState } from 'react';

interface UseInfiniteScrollProps<T> {
  items: T[];
  initialLimit?: number; //сколько показывать карточек
  step?: number; //сколько подгружать за раз
}

export const useInfiniteScroll = <T>({
  items,
  initialLimit = 21,
  step = 20,
}: UseInfiniteScrollProps<T>) => {
  const [displayedItems, setDisplayedItems] = useState<T[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [currentLimit, setCurrentLimit] = useState(initialLimit);
  const [isLoading, setIsLoading] = useState(false);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastElementRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const initialItems = items.slice(0, initialLimit);
    setDisplayedItems(initialItems);
    setCurrentLimit(initialLimit);
    setHasMore(items.length > initialLimit);
  }, [items, initialLimit]);

  const loadMore = useCallback(() => {
    if (!hasMore || isLoading) return;
    setIsLoading(true);
    const nextLimit = currentLimit + step;
    const newItems = items.slice(currentLimit, nextLimit);

    setDisplayedItems(prev => [...prev, ...newItems]);
    setCurrentLimit(nextLimit);
    setIsLoading(false);

    if (nextLimit >= items.length) {
      setHasMore(false);
    }
  }, [currentLimit, hasMore, isLoading, items, step]);

  useEffect(() => {
    if (!hasMore || isLoading) return;
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && hasMore && !isLoading) {
            loadMore();
          }
        });
      },
      {
        root: containerRef.current,
        rootMargin: '200px',
        threshold: 0,
      }
    );

    if (lastElementRef.current) {
      observerRef.current.observe(lastElementRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasMore, isLoading, loadMore]);

  return {
    displayedItems,
    hasMore,
    isLoading,
    lastElementRef,
    containerRef,
  };
};
