import { createElement, type ComponentProps } from "react";
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

const navigation = createNavigation(routing);
export const { usePathname, useRouter } = navigation;

type LinkProps = ComponentProps<typeof navigation.Link>;
export function Link({ prefetch = false, ...props }: LinkProps) {
  return createElement(navigation.Link, { prefetch, ...props });
}
