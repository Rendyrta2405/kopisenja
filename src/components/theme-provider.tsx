"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes";

// Ini adalah komponen wrapper. Fungsinya membungkus next-themes
// agar bisa digunakan di dalam Server Component (layout.tsx)
export function ThemeProvider(
   { children, ...props }: ThemeProviderProps
) {
   return (
      <NextThemesProvider {...props}>
         {children}
      </NextThemesProvider>
   ) 
}