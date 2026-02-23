import "./button.js";

export default {
  title: "Atoms/Button",
  component: "my-button",
  argTypes: {
    disabled: {
      control: "boolean",
    },
    label: { control: "text" },
    variant: {
      control: "select",
      options: ["primary", "secondary", "tertiary", "quaternary"],
    },
  },
};

export const Primary = {
  args: {
    disabled: false,
    label: "Button",
    variant: "primary",
  },
};

export const Secondary = {
  args: {
    disabled: false,
    label: "Button",
    variant: "secondary",
  },
};

export const Tertiary = {
  args: {
    disabled: false,
    label: "Button",
    variant: "tertiary",
  },
};

export const Quaternary = {
  args: {
    disabled: false,
    label: "Button",
    variant: "quaternary",
  },
};
