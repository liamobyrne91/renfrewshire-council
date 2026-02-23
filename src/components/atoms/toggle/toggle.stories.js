import "./toggle.js";

export default {
  title: "Atoms/Toggle",
  component: "my-toggle",
  argTypes: {
    label: { control: "text" },
    quantity: { control: "text" },
    showQuantity: { control: "boolean" },
  },
};

export const Default = {
  args: {
    label: "Toggle label",
    quantity: "7",
    showQuantity: true,
  },
};
