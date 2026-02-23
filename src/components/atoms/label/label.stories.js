import "./label.js";

export default {
  title: "Atoms/Label",
  component: "my-label",
  argTypes: {
    error: { control: "boolean" },
    errorText: { control: "text" },
    hintText: { control: "text" },
    label: { control: "text" },
    optionalText: { control: "text" },
    showHintText: { control: "boolean" },
    showOptionalText: { control: "boolean" },
  },
};

export const Default = {
  args: {
    error: false,
    errorText: "Error text",
    hintText: "Hint text",
    label: "Form label",
    optionalText: "Optional",
    showHintText: true,
    showOptionalText: true,
  },
};
