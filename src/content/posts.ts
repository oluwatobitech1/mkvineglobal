// Published articles. Each article has a cover picture: save it as public/insights/<slug>/cover.png
export type Post = { slug: string; title: string; excerpt: string; date: string; category: string; readingMinutes: number; body: string[] };
export const posts: Post[] = [
  {
    slug: "what-a-brand-identity-includes",
    title: "What a brand identity includes (and why a logo is only the start)",
    excerpt: "A logo is one piece of a larger system. Here is what a complete brand identity covers and how each part helps your business look consistent.",
    date: "3 December 2026",
    category: "Branding",
    readingMinutes: 4,
    body: [
      "When people ask for a brand, they often mean a logo. A logo matters, but on its own it does not tell customers who you are or how to recognise you across a website, a social post and a printed card. A brand identity is the wider system that does that job.",
      "It starts with research. Before anything is drawn, it helps to understand the business, the audience and the market the brand will sit in. This stage decides the direction, so the later design choices have a reason behind them instead of being a matter of taste.",
      "Next comes the logo itself, and usually more than one version of it. A primary logo, a secondary or stacked version and a simple symbol each have a place: the symbol suits a social profile picture, the full logo suits a letterhead. A good logo is also built on a grid, so its proportions stay correct at any size.",
      "Colour and typography follow. A defined palette and a small set of typefaces with a clear hierarchy are what make separate pieces of work feel like they come from the same business. Without them, every new design starts from zero and drifts a little further from the last one.",
      "Rules keep it all together. Clear space, minimum size and examples of correct and incorrect use mean that anyone who handles your brand, whether a printer, a developer or a new team member, can apply it properly without having to ask.",
      "Finally, the identity is shown in use: stationery, social media graphics, signage, packaging or screens, depending on the business. Seeing the system applied is the best test of whether it works, and it gives you ready examples to build from.",
      "If you are planning a new brand or refreshing an existing one, a useful first step is to list where your brand will actually appear, such as your website, product, invoices and social channels. That list shapes what the identity needs to cover. If you would like to talk it through, start a project with us and we will help you scope it.",
    ],
  },
];
