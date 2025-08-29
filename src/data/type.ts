export type ToDoItem = {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  categories: Category[];
  image: string;
};
export type Category = {
  name: string;
  items: string[];
  subject: string;
  subjectTwo: string;
};
