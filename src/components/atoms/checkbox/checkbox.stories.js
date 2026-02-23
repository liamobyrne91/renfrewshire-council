import "./checkbox.js";

export default {
  title: "Atoms/Checkbox",
  component: "my-checkbox",
  argTypes: {
    description: { control: "text" },
    label: { control: "text" },
    quantity: { control: "text" },
    showDescription: { control: "boolean" },
    showQuantity: { control: "boolean" },
  },
};

export const Default = {
  args: {
    description: "Elderslie, Kilbarchan, Howwood and Lochwinnoch",
    label: "Johnstone",
    quantity: "6",
    showDescription: true,
    showQuantity: true,
  },
};
