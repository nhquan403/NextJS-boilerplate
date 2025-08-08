/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable func-call-spacing */
/* eslint-disable no-unused-vars */
/* eslint-disable no-spaced-func */

"use client";

import { cn } from "@/lib/utils";
import { CircleAlert, CircleCheckBig, TriangleAlert } from "lucide-react";
import React from "react";
import {
  Slide,
  ToastContainer,
  ToastContent,
  toast as toastify,
  ToastOptions,
} from "react-toastify";

const ToastContext = React.createContext<{
  default: (
    content: ToastContent,
    options?: ToastOptions | undefined
  ) => string | number;
  dark: (
    content: ToastContent,
    options?: ToastOptions | undefined
  ) => string | number;
  info: (
    content: ToastContent,
    description?: string,
    options?: ToastOptions | undefined
  ) => string | number;
  success: (
    content: ToastContent,
    description?: string,
    options?: ToastOptions | undefined
  ) => string | number;
  error: (
    content: ToastContent,
    description?: string,
    options?: ToastOptions | undefined
  ) => string | number;
  warn: (
    content: ToastContent,
    description?: string,
    options?: ToastOptions | undefined
  ) => string | number;
}>({} as any);
const defaultOptions: ToastOptions = {
  autoClose: 2000,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: false,
  pauseOnFocusLoss: false,
  className: "text-sm",
  position: "top-right",
  icon: false,
};

const icons = {
  info: <CircleAlert className="text-link" size={14} />,
  success: <CircleCheckBig className="text-success" size={14} />,
  error: <CircleAlert className="text-error" size={14} />,
  warn: <TriangleAlert className="text-warning" size={14} />,
};

const bgIcons = {
  info: "bg-blue-25",
  success: "bg-green-25",
  error: "bg-red-25",
  warn: "bg-yellow-25",
};

const createToastContent = (
  type: "info" | "success" | "error" | "warn",
  content: any,
  description?: string
) => (
  <div className="flex items-start gap-x-3 bg-white">
    <i
      className={cn(
        "size-6 grow-0 shrink-0 rounded-full grid place-items-center",
        bgIcons[type]
      )}
    >
      {icons[type]}
    </i>
    <div className="first-letter:capitalize">
      <div className="font-semibold text-gray-800 mt-1">{content}</div>
      {description && <div className="text-a2">{description}</div>}
    </div>
  </div>
);

export const toastConfig = {
  default: (content: ToastContent, options?: ToastOptions) =>
    toastify(content, { ...defaultOptions, ...options }),
  dark: (content: ToastContent, options?: ToastOptions) =>
    toastify.dark(content, { ...defaultOptions, ...options }),
  info: (content: ToastContent, description?: string, options?: ToastOptions) =>
    toastify.info(createToastContent("info", content, description), {
      progressClassName: "bg-link",
      ...defaultOptions,
      ...options,
    }),
  success: (
    content: ToastContent,
    description?: string,
    options?: ToastOptions
  ) =>
    toastify.success(createToastContent("success", content, description), {
      progressClassName: "bg-success",
      ...defaultOptions,
      ...options,
    }),
  error: (
    content: ToastContent,
    description?: string,
    options?: ToastOptions
  ) =>
    toastify.error(createToastContent("error", content, description), {
      progressClassName: "bg-error",
      ...defaultOptions,
      ...options,
    }),
  warn: (content: ToastContent, description?: string, options?: ToastOptions) =>
    toastify.warn(createToastContent("warn", content, description), {
      progressClassName: "bg-warning",
      ...defaultOptions,
      ...options,
    }),
};

export function ToastProvider({ children }: any) {
  const toast = React.useMemo(() => toastConfig, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer newestOnTop limit={5} transition={Slide} />
    </ToastContext.Provider>
  );
}

export const useToast = () => React.useContext(ToastContext);
