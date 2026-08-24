import "./globals.css";

export const metadata = {
  title: "SuManVee | Creative Aesthetics and Party Styling",
  description:
    "SuManVee is a full-service event planning studio offering decorations, catering, transportation, priest services, and pooja requirements for weddings, birthdays, anniversaries, baby showers and traditional events.",
  keywords: [
    "event planning",
    "decorations",
    "wedding planner",
    "birthday party",
    "baby shower",
    "pooja requirements",
    "priest services",
    "SuManVee",
  ],
  openGraph: {
    title: "SuManVee | Creative Aesthetics and Party Styling",
    description:
      "Full-service event planning: decorations, food, transportation, priest services and pooja requirements.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
