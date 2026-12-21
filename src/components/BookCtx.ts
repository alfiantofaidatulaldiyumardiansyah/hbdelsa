import { createContext, useContext } from "react";
export const BookCtx = createContext<{ cur: number; goto: (n: number) => void; last: number }>({ cur: 0, goto: () => {}, last: 0 });
export const useBook = () => useContext(BookCtx);
