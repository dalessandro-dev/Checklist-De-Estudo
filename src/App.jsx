import { use } from "react";
import { ChecklistsWrapper } from "./components/ChecklistsWrapper";
import { Container } from "./components/Container";
import { Dialog } from "./components/Dialog";
import { FabButton } from "./components/FabButton";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Heading } from "./components/Heading";
import { IconPlus, IconSchool } from "./components/icons";
import { Form } from "./components/Form";
import TodoContext from "./components/TodoProvider/TodoContext";
import { TodoGroup } from "./components/TodoGroup/TodoGroup";
import { EmptyState } from "./components/EmptyState";

function App() {
  const {
    todos,
    createItem,
    updateItem,
    closeDialog,
    openDialog,
    showDialog,
    selectedTodo,
  } = use(TodoContext);

  const onSubmit = (formData) => {
    const description = formData.get("description");

    if (selectedTodo) {
      updateItem(selectedTodo.id, description);
    } else {
      createItem(description);
    }

    closeDialog();
  };

  return (
    <main>
      <Container>
        <Header>
          <Heading>
            <IconSchool /> Plano de estudos
          </Heading>
        </Header>
        <ChecklistsWrapper>
          <TodoGroup
            heading={"Para estudar"}
            items={todos.filter((item) => !item.completed)}
          >
            {todos.length === 0 && <EmptyState />}
          </TodoGroup>
          <TodoGroup
            heading={"Concluído"}
            items={todos.filter((item) => item.completed)}
          />
          <Footer>
            <Dialog isOpen={showDialog} onClose={closeDialog}>
              <Form onSubmit={onSubmit} />
            </Dialog>
            <FabButton onClick={() => openDialog()}>
              <IconPlus />
            </FabButton>
          </Footer>
        </ChecklistsWrapper>
      </Container>
    </main>
  );
}

export default App;
