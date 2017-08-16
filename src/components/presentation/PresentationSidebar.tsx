"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import type { AgendaItem } from "@/lib/slides";
import { ChevronDown } from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";

type Props = {
  items: AgendaItem[];
  currentIndex: number;
  onSelect: (index: number) => void;
  className?: string;
  collapsible?: "offcanvas" | "icon" | "none";
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  style?: React.CSSProperties;
};

export default function PresentationSidebar({
  items,
  currentIndex,
  onSelect,
  className,
  collapsible = "offcanvas",
  side = "left",
  variant = "sidebar",
  style,
}: Props) {
  // Group items by H2 sections (memoized to keep stable reference)
  const groupedItems = useMemo(
    () =>
      items.reduce(
        (groups, item) => {
          if (item.level === 2) {
            groups.push({ h2: item, h3s: [] });
          } else if (item.level === 3 && groups.length > 0) {
            groups[groups.length - 1].h3s.push(item);
          }
          return groups;
        },
        [] as Array<{ h2: AgendaItem; h3s: AgendaItem[] }>,
      ),
    [items],
  );

  // State to track which H2 groups are open
  const [openGroups, setOpenGroups] = useState<Set<number>>(new Set());
  // When true, we skip one auto-sync run to respect the last manual toggle
  const manualOverrideRef = useRef(false);

  // Auto-open/collapse logic
  useEffect(() => {
    // If the effect was triggered right after a manual toggle, skip once
    if (manualOverrideRef.current) {
      manualOverrideRef.current = false;
      return;
    }
    // Helper function to check if a slide is within a group's range
    const isSlideInGroup = (group: { h2: AgendaItem; h3s: AgendaItem[] }, slideIndex: number) => {
      const groupStart = group.h2.index;
      const groupEnd =
        group.h3s.length > 0 ? group.h3s[group.h3s.length - 1].index : group.h2.index;
      return slideIndex >= groupStart && slideIndex <= groupEnd;
    };

    // Helper function to check if all H3 slides in a group are completed
    const areAllH3sCompleted = (group: {
      h2: AgendaItem;
      h3s: AgendaItem[];
    }) => {
      if (group.h3s.length === 0) return false;
      const lastH3Index = group.h3s[group.h3s.length - 1].index;
      return currentIndex > lastH3Index;
    };

    const next = new Set(openGroups);

    groupedItems.forEach((group, groupIndex) => {
      const isCurrentSlideInGroup = isSlideInGroup(group, currentIndex);
      const allH3sCompleted = areAllH3sCompleted(group);

      if (isCurrentSlideInGroup) {
        next.add(groupIndex);
      } else if (allH3sCompleted) {
        next.delete(groupIndex);
      }
    });

    const isEqual = next.size === openGroups.size && [...next].every((i) => openGroups.has(i));
    if (!isEqual) {
      setOpenGroups(next);
    }
  }, [currentIndex, groupedItems, openGroups]);

  // Helper function to check if a slide is within a group's range (for render logic)
  const isSlideInGroup = (group: { h2: AgendaItem; h3s: AgendaItem[] }, slideIndex: number) => {
    const groupStart = group.h2.index;
    const groupEnd = group.h3s.length > 0 ? group.h3s[group.h3s.length - 1].index : group.h2.index;
    return slideIndex >= groupStart && slideIndex <= groupEnd;
  };

  // Handle manual open/close with accordion behavior (only one open at a time)
  const handleGroupOpenChange = (groupIndex: number, isOpen: boolean) => {
    manualOverrideRef.current = true;
    setOpenGroups((prev) => {
      const next = new Set<number>();
      if (isOpen) {
        next.add(groupIndex); // exclusively open this one
      } else {
        // closing current -> none open
      }
      // Guard: if no change, return prev to avoid extra renders
      const isEqual = next.size === prev.size && [...next].every((i) => prev.has(i));
      return isEqual ? prev : next;
    });
  };

  return (
    <Sidebar
      className={className}
      collapsible={collapsible}
      side={side}
      variant={variant}
      style={style}
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Agenda</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {groupedItems.map((group, groupIndex) => {
                const isGroupOpen = openGroups.has(groupIndex);
                const isCurrentSlideInGroup = isSlideInGroup(group, currentIndex);
                const isH2Active = currentIndex === group.h2.index;

                return (
                  <Collapsible
                    key={group.h2.index}
                    open={isGroupOpen}
                    onOpenChange={(open) => handleGroupOpenChange(groupIndex, Boolean(open))}
                    className="group/collapsible"
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          data-active={isH2Active}
                          onClick={() => onSelect(group.h2.index)}
                          className={
                            isH2Active
                              ? "bg-yellow-400/90 text-yellow-900 font-semibold shadow-sm"
                              : ""
                          }
                        >
                          <span className="inline-block tabular-nums w-6 text-xs opacity-70">
                            {groupIndex + 1}
                          </span>
                          <span className="truncate">{group.h2.title}</span>
                          {group.h3s.length > 0 ? (
                            <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                          ) : null}
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      {group.h3s.length > 0 && (
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {group.h3s.map((h3Item) => {
                              const isH3Active = currentIndex === h3Item.index;
                              return (
                                <SidebarMenuSubItem key={h3Item.index}>
                                  <SidebarMenuSubButton
                                    data-active={isH3Active}
                                    onClick={() => onSelect(h3Item.index)}
                                    className={
                                      isH3Active
                                        ? "bg-yellow-400/90 text-yellow-900 font-semibold shadow-sm"
                                        : ""
                                    }
                                  >
                                    <span className="truncate">{h3Item.title}</span>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              );
                            })}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      )}
                    </SidebarMenuItem>
                  </Collapsible>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
