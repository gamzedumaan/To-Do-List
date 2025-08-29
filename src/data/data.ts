import { ToDoItem } from "./type.js";

export const toDoList: ToDoItem[] = [
  {
    id: "1",
    title: "To Do List",
    image: require("./../../assets/images/Vector.png"),
    categories: [
      {
        name: "",
        items: ["Milk", "Banana", "Apple", "Bread"],
        subject: "",
        subjectTwo: "",
      },
    ],
    isCompleted: false,
  },
  {
    id: "2",
    title: "Wish List",
    image: require("./../../assets/images/List.png"),
    categories: [
      {
        subject:
          "  To design a modern and minimal mobile application of my own ",
        name: "",
        items: [],
        subjectTwo:
          " To design a modern and minimal mobile application of my owns",
      },
    ],
    isCompleted: false,
  },
  {
    id: "3",
    title: "Memory",
    image: require("./../../assets/images/List.png"),
    categories: [
      {
        name: "",
        items: [],
        subject:
          " Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud  ",
        subjectTwo: "",
      },
    ],
    isCompleted: false,
  },
  {
    id: "4",
    title: "My Notes",
    image: require("./../../assets/images/List.png"),
    categories: [
      {
        name: "",
        items: [],
        subject:
          " Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud ",
        subjectTwo:
          " Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud ",
      },
    ],
    isCompleted: false,
  },
];
