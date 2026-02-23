import "./list.js";

export default {
  title: "Molecules/List",
  component: "my-list",
  argTypes: {
    variant: {
      control: "select",
      options: ["bulleted", "numbered"],
    },
  },
};

export const Bulleted = {
  args: {
    variant: "bulleted",
  },
};

export const Numbered = {
  args: {
    variant: "numbered",
  },
};
