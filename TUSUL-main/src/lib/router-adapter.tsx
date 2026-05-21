"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type LinkProps = Omit<ComponentPropsWithoutRef<typeof NextLink>, "href"> & {
  to: string;
  children: ReactNode;
};

export function Link({ to, children, ...props }: LinkProps) {
  return (
    <NextLink href={to} {...props}>
      {children}
    </NextLink>
  );
}

export function useNavigate() {
  const router = useRouter();

  return ({ to }: { to: string }) => {
    router.push(to);
  };
}

export function useLocation() {
  const pathname = usePathname();
  return { pathname };
}
