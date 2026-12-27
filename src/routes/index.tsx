import { createFileRoute } from "@tanstack/react-router";
import { Reader } from "@/components/book/Reader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Ikhlaqiat-o-Ibadat — Islamic Ethics & Worship Book" },
      {
        name: "description",
        content:
          "A colourful English and Urdu Islamic book for children, with continuous reading, Quran signs, Arabic tracing, chapter exercises and an achievement certificate.",
      },
      { property: "og:title", content: "Ikhlaqiat-o-Ibadat — Islamic Ethics & Worship Book" },
      {
        property: "og:description",
        content:
          "Ethics and Worship for ages 6-14: Rabi' al-Awwal, the Seerah, daily manners, salah, sawm, zakat and the Quran — with quizzes and star rewards.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Reader />;
}
