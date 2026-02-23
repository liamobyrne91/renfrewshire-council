import "./hero.js";

export default {
  title: "Organisms/Hero",
  component: "my-hero",
  argTypes: {
    amount: { control: "text" },
    closing: { control: "text" },
    heading: { control: "text" },
    opening: { control: "text" },
    status: {
      control: { type: "select" },
      options: ["open", "closed"],
    },
    who: { control: "text" },
  },
};

export const Default = {
  args: {
    amount: "£20,000",
    closing: "28 August 2025",
    heading: "Culture, Heritage and Events Fund (CHEF)",
    opening: "26 June 2025",
    status: "open",
    who: "Business",
  },
};
