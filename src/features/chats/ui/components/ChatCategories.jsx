import { UserRound, Users, MessagesSquare } from "lucide-react";

const chatCategories = [
  {
    title: "All Conversations",
    subtitle: "Your team conversations",
    icon: MessagesSquare,
    active: true,
    count: "12",
  },
  {
    title: "Direct Messages",
    subtitle: "One-to-one conversations",
    icon: UserRound,
    count: "08",
  },
  {
    title: "Group Chats",
    subtitle: "Team discussions",
    icon: Users,
    count: "04",
  },
];

const ChatCategories = () => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:gap-4">
      {chatCategories.map((category, index) => {
        const Icon = category.icon;

        return (
          <div
            key={category.title}
            className={`flex min-h-16 sm:min-h-18 items-center gap-3 xl:gap-4 rounded-xl sm:rounded-2xl border p-3.5 xl:p-4 transition ${
              index === 0 ? "sm:col-span-2 lg:col-span-1" : ""
            } ${
              category.active
                ? "border-(--tertiary)/30 bg-(--tertiary)/10"
                : "border-(--border-color) bg-(--bg-main) hover:border-(--tertiary)/30"
            }`}
          >
            <div
              className={`flex size-10 xl:size-11.5 shrink-0 items-center justify-center rounded-xl ${
                category.active
                  ? "bg-(--tertiary)/15 text-(--tertiary)"
                  : "bg-(--bg-hover) text-(--text-secondary)"
              }`}
            >
              <Icon className="size-4.5 xl:size-5" />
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
              {category.count}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default ChatCategories;
