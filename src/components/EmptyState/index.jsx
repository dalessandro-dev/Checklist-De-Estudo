import "./empty-state.css";

export function EmptyState() {
  return (
    <section className="empty-state-section">
        <p>Ainda não tem tarefas cadastradas, adicione para começar!</p>
      <img src="./../../../public/empty.svg" alt="empty" />
    </section>
  );
}
