import { TextInput } from "../TextInput";
import { SaveButton } from "../SaveButton/SaveButton";
import { use } from "react";
import TodoContext from "../TodoProvider/TodoContext";

export function Form({ onSubmit }) {
  const { selectedTodo } = use(TodoContext);

  return (
    <form action={onSubmit}>
      <TextInput
        type="text"
        name="description"
        defaultValue={selectedTodo?.description}
        required
        placeholder="Digite aqui o que deve ser estudado"
      />

      <SaveButton type="submit">Salvar item</SaveButton>
    </form>
  );
}
