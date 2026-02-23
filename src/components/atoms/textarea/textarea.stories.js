import "./textarea.js";

export default {
  title: "Atoms/Textarea",
  component: "my-textarea",
  argTypes: {
    disabled: { control: "boolean" },
    error: { control: "boolean" },
  },
};

export const Default = {
  args: {
    disabled: false,
    error: false,
  },
};
