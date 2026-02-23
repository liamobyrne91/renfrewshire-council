import "./tag.js";

export default {
  title: "Atoms/Tag",
  component: "my-tag",
  argTypes: {
    label: { control: "text" },
    status: {
      control: "select",
      options: ["open", "closed"],
    },
  },
};

export const Open = {
  args: {
    label: "Tag",
    status: "open",
  },
};

export const Closed = {
  args: {
    label: "Tag",
    status: "closed",
  },
};
