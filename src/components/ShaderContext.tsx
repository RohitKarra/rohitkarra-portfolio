'use client';

import React, { createContext, useContext, useState } from 'react';
import { TopographicShader } from './TopographicShader';

export type ShaderMode = 'contours' | 'flow' | 'still';

interface ShaderContextValue {
  mode: ShaderMode;
  setMode: (mode: ShaderMode) => void;
}

const ShaderContext = createContext<ShaderContextValue>({
  mode: 'contours',
  setMode: () => {},
});

export function ShaderProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ShaderMode>('contours');

  return (
    <ShaderContext.Provider value={{ mode, setMode }}>
      <TopographicShader mode={mode} />
      {children}
    </ShaderContext.Provider>
  );
}

export function useShaderMode() {
  return useContext(ShaderContext);
}
