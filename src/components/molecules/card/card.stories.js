import "./card.js";

export default {
  title: "Molecules/Card",
  component: "my-card",
  argTypes: {
    description: { control: "text" },
    heading: { control: "text" },
    variant: {
      control: "select",
      options: ["horizontal", "listing", "vertical"],
    },
  },
};

export const Horizontal = {
  args: {
    description:
      "Several roads which were closed over the weekend due to localised flooding have been reopened.",
    heading: "Gleniffer High School",
    variant: "horizontal",
  },
};

export const Listing = {
  args: {
    description:
      "Several roads which were closed over the weekend due to localised flooding have been reopened.",
    heading: "Gleniffer High School",
    variant: "listing",
  },
};

export const Vertical = {
  args: {
    description:
      "Several roads which were closed over the weekend due to localised flooding have been reopened.",
    heading: "Gleniffer High School",
    variant: "vertical",
  },
};
