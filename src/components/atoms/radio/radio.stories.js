import "./radio.js";

export default {
  title: "Atoms/Radio",
  component: "my-radio",
  argTypes: {
    label: { control: "text" },
    quantity: { control: "text" },
    showQuantity: { control: "boolean" },
  },
};

export const Default = {
  args: {
    label: "Johnstone",
    quantity: "6",
    showQuantity: true,
  },
};
