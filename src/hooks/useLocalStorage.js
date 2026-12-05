import { useCallback, useEffect, useState } from 'react';

export const PROGRESS_EVENT = 'p5-progress';

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* bộ nhớ bị chặn — bỏ qua */
  }
}

/** useState đồng bộ với localStorage (giá trị JSON). */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => readJSON(key, initial));
  useEffect(() => setValue(readJSON(key, initial)), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = useCallback(
    (next) => {
      setValue((prev) => {
        const v = typeof next === 'function' ? next(prev) : next;
        writeJSON(key, v);
        return v;
      });
    },
    [key],
  );
  return [value, set];
}

/** Đọc tiến độ quiz của các trang; tự cập nhật khi có quiz mới được làm. */
export function useQuizProgress(slugs) {
  const read = () => Object.fromEntries(slugs.map((s) => [s, readJSON('p5quiz-' + s, null)]));
  const [data, setData] = useState(read);
  useEffect(() => {
    const update = () => setData(read());
    window.addEventListener(PROGRESS_EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, [slugs.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return data;
}
