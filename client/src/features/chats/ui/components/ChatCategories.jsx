import { UserRound, Users, MessagesSquare } from "lucide-react";

const CATEGORY_CONFIG = [
  {
    key: "all",
    title: "All Conversations",
    subtitle: "Your team conversations",
    icon: MessagesSquare,
  },
  {
    key: "direct",
    title: "Direct Messages",
    subtitle: "One-to-one conversations",
    icon: UserRound,
  },
  {
    key: "group",
    title: "Group Chats",
    subtitle: "Team discussions",
    icon: Users,
  },
];

const ChatCategories = ({
  activeType = "all",
  onSelectType,
  counts = { all: 0, direct: 0, group: 0 },
}) => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:gap-4">
      {CATEGORY_CONFIG.map((category, index) => {
        const Icon = category.icon;
        const isActive = activeType === category.key;
        const count = String(counts[category.key] ?? 0).padStart(2, "0");

        return (
          <button
            type="button"
            key={category.key}
            aria-pressed={isActive}
            onClick={() => onSelectType(category.key)}
            className={`flex min-h-16 sm:min-h-18 cursor-pointer items-center gap-3 xl:gap-4 rounded-xl sm:rounded-2xl border p-3.5 xl:p-4 text-left transition ${
              index === 0 ? "sm:col-span-2 lg:col-span-1" : ""
            } ${
              isActive
                ? "border-(--tertiary)/30 bg-(--tertiary)/10"
                : "border-(--border-color) bg-(--bg-main) hover:border-(--tertiary)/30"
            }`}
          >
            <div
              className={`flex size-10 xl:size-11.5 shrink-0 items-center justify-center rounded-xl ${
                isActive
                  ? "bg-(--tertiary)/15 text-(--tertiary)"
                  : "bg-(--bg-hover) text-(--text-secondary)"
              }`}
            >
              <Icon className="size-4.5 xl:size-5" aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-(--text-primary)">
                {category.title}
              </p>

              <p className="text-xs leading-5 text-(--text-muted)">
                {category.subtitle}
              </p>
            </div>

            <span className="flex size-8 xl:size-8.25 shrink-0 items-center justify-center rounded-lg bg-(--bg-hover) text-xs sm:text-sm font-semibold tabular-nums text-(--text-secondary)">
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ChatCategories;
