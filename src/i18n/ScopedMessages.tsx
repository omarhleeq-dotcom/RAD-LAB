import { getMessages } from "next-intl/server";
import type { ReactNode } from "react";
import { MergeMessages } from "./MergeMessages";
import { pickNamespaces, type Messages } from "./scope";

export async function ScopedMessages({
  namespaces,
  messages,
  children,
}: {
  namespaces?: readonly string[];
  messages?: Messages;
  children: ReactNode;
}) {
  const scoped = messages ?? (namespaces?.length ? pickNamespaces(await getMessages(), namespaces) : {});
  return <MergeMessages messages={scoped}>{children}</MergeMessages>;
}
