import "./notification.js";

export default {
  title: "Molecules/Notification",
  component: "my-notification",
  argTypes: {
    showDescription: { control: "boolean" },
    showLink: { control: "boolean" },
    type: {
      control: "select",
      options: ["information", "warning", "severe"],
    },
  },
};

export const Information = {
  args: {
    showDescription: true,
    showLink: true,
    type: "information",
  },
};

export const Warning = {
  args: {
    showDescription: true,
    showLink: true,
    type: "warning",
  },
};

export const Severe = {
  args: {
    showDescription: true,
    showLink: true,
    type: "severe",
  },
};
