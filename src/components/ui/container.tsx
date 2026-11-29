
import type { ReactNode } from "react";

// Tipe data untuk komponen Container.
type ContainerProps = {
  children: ReactNode;
  className?: string;
};

// Container untuk menjaga konsistensi lebar,
// alignment, dan padding seluruh section website.
export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`
        mx-auto w-full max-w-6xl
        px-6 sm:px-10 lg:px-16
        ${className}
      `}
    >
      {children}
    </div>
  );
}
