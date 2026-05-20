'use client'
import { useState, createContext, useContext, ReactNode, useCallback } from 'react'

type ToastType = 'success' | 'error' | 'info'
interface Toast { id: string; message: string; type: ToastType }
interface ToastCtx { show: (msg: string, type?: ToastType) => void }

const ToastContext = createContext<ToastCtx>({ show: () => {} })
export const useToast = () => useContext(ToastContext)

const icons: Record<ToastType, React.ReactNode> = {
  success: (
    <span className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-950/60 flex items-center justify-center flex-shrink-0">
      <svg width="10" height="10" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 5l2.5 2.5L8 2" />
      </svg>
    </span>
  ),
  error: (
    <span className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-950/60 flex items-center justify-center flex-shrink-0">
      <svg width="10" height="10" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round">
        <path d="M2 2l6 6M8 2L2 8" />
      </svg>
    </span>
  ),
  info: (
    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center flex-shrink-0">
      <svg width="10" height="10" fill="none" stroke="#0066FF" strokeWidth="2.5" strokeLinecap="round">
        <circle cx="5" cy="5" r="4" /><path d="M5 4v3M5 7.5v.1" />
      </svg>
    </span>
  ),
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const show = useCallback((message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).slice(2)
    setToasts(p => [...p, { id, message, type }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500)
  }, [])

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed top-20 right-4 z-[150] flex flex-col gap-2 pointer-events-none" aria-live="polite">
        {toasts.map(t => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-3 bg-surface border border-surface-border rounded-xl px-4 py-3 shadow-lg min-w-[280px] max-w-sm"
            style={{ animation: 'toastIn 0.3s cubic-bezier(0.22,1,0.36,1)' }}
            role="alert"
          >
            {icons[t.type]}
            <p className="text-sm font-medium text-text-primary flex-1 leading-snug">{t.message}</p>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes toastIn { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:translateX(0); } }
      `}</style>
    </ToastContext.Provider>
  )
}
