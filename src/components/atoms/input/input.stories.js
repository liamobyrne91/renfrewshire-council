import "./input.js";

export default {
  title: "Atoms/Input",
  component: "my-input",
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
