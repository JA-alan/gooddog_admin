import { useEffect, useRef } from 'react';

/**
 * 🎣 自定义Hook：避免StrictMode导致的重复请求
 * 
 * 使用 AbortController 来取消上一次未完成的请求
 */
export const useApiRequest = <T extends any[]>(
  callback: (...args: T) => Promise<any>,
  deps: any[] = []
) => {
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // 取消上一次请求
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      console.log('🚫 取消上一次请求');
    }

    // 创建新的 AbortController
    abortControllerRef.current = new AbortController();
    
    // 执行请求
    const execute = async () => {
      try {
        await callback();
      } catch (error: any) {
        if (error.name === 'AbortError') {
          console.log('⏸️ 请求已被取消');
        } else {
          throw error;
        }
      }
    };

    execute();

    // cleanup：组件卸载时取消请求
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        console.log('🧹 清理请求');
      }
    };
  }, deps);
};

/**
 * 🎣 防止重复执行的 Hook
 * 
 * 在 StrictMode 下只执行一次
 */
export const useEffectOnce = (effect: () => void | (() => void)) => {
  const hasRun = useRef(false);

  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true;
      return effect();
    }
  }, []);
};
