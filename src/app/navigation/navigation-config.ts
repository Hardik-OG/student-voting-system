import {
  Activity,
  Apple,
  Award,
  BarChart3,
  BrainCircuit,
  CalendarDays,
  ChartNoAxesCombined,
  Dumbbell,
  Goal,
  HeartPulse,
  House,
  Leaf,
  NotebookPen,
  ScanLine,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  WandSparkles
} from "lucide-react";
import type { ComponentType } from "react";

export interface NavigationItem {
  readonly label: string;
  readonly path: string;
  readonly icon: ComponentType<{ className?: string }>;
  readonly phase: 1 | 2 | 3 | 4 | 5;
}

export interface NavigationGroup {
  readonly label: string;
  readonly items: readonly NavigationItem[];
}

export const navigationGroups: readonly NavigationGroup[] = [
  {
    label: "Command",
    items: [
      { label: "Dashboard", path: "/", icon: House, phase: 1 },
      { label: "Today", path: "/today", icon: CalendarDays, phase: 2 }
    ]
  },
  {
    label: "Training",
    items: [
      { label: "Fitness", path: "/fitness", icon: Dumbbell, phase: 2 },
      { label: "Workouts", path: "/workouts", icon: Activity, phase: 2 },
      { label: "Personal Records", path: "/personal-records", icon: Trophy, phase: 2 },
      { label: "Mobility", path: "/mobility", icon: Leaf, phase: 3 }
    ]
  },
  {
    label: "Body & Wellness",
    items: [
      { label: "Body Analytics", path: "/body", icon: ScanLine, phase: 3 },
      { label: "Progress Photos", path: "/progress-photos", icon: UserRound, phase: 3 },
      { label: "Nutrition", path: "/nutrition", icon: Apple, phase: 3 },
      { label: "Recovery", path: "/recovery", icon: HeartPulse, phase: 3 },
      { label: "Skincare", path: "/skincare", icon: Sparkles, phase: 3 }
    ]
  },
  {
    label: "Growth",
    items: [
      { label: "Habits", path: "/habits", icon: ShieldCheck, phase: 4 },
      {
        label: "Self Development",
        path: "/self-development",
        icon: NotebookPen,
        phase: 4
      },
      { label: "Goals", path: "/goals", icon: Goal, phase: 4 },
      { label: "Achievements", path: "/achievements", icon: Award, phase: 4 }
    ]
  },
  {
    label: "Intelligence",
    items: [
      { label: "Analytics", path: "/analytics", icon: BarChart3, phase: 5 },
      { label: "AI Coach", path: "/coach", icon: BrainCircuit, phase: 5 },
      {
        label: "Future Predictor",
        path: "/future-predictor",
        icon: ChartNoAxesCombined,
        phase: 5
      }
    ]
  }
] as const;

export const utilityNavigation: readonly NavigationItem[] = [
  { label: "Profile", path: "/profile", icon: UserRound, phase: 1 },
  { label: "Settings", path: "/settings", icon: Settings, phase: 1 }
] as const;

export const allNavigationItems = [
  ...navigationGroups.flatMap((group) => group.items),
  ...utilityNavigation
];

export const mobileNavigation: readonly NavigationItem[] = [
  { label: "Dashboard", path: "/", icon: House, phase: 1 },
  { label: "Today", path: "/today", icon: CalendarDays, phase: 2 },
  { label: "Progress", path: "/analytics", icon: Target, phase: 5 },
  { label: "Coach", path: "/coach", icon: WandSparkles, phase: 5 }
] as const;

export function getNavigationItem(pathname: string): NavigationItem | undefined {
  return allNavigationItems.find((item) =>
    item.path === "/" ? pathname === "/" : pathname.startsWith(item.path)
  );
}

