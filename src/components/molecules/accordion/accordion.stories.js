import "./accordion.js";

export default {
  title: "Molecules/Accordion",
  component: "my-accordion",
  argTypes: {
    heading: { control: "text" },
    paragraph: { control: "text" },
  },
};

export const Default = {
  args: {
    heading: "Accordion heading",
    paragraph: "Accordion paragraph.",
  },
};
