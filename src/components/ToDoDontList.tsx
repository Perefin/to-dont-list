interface ToDoDontItem {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
}

export default function ToDoDontList() {
  const placeholderItems: ToDoDontItem[] = [
    {
      id: '1',
      title: "Don't procrastinate on this project",
      description: "A reminder to actually build the to-don't list app",
      createdAt: new Date(),
    },
  ];

  return (
    <div className="todo-dont-list">
      <h2>To-Don't List</h2>
      <p>Things you shouldn't do, but probably will anyway.</p>

      <div className="todo-dont-items">
        {placeholderItems.map((item) => (
          <div key={item.id} className="todo-dont-item">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>Added: {item.createdAt.toLocaleDateString()}</small>
          </div>
        ))}
      </div>

      <div
        className="empty-state"
        style={{ display: placeholderItems.length === 0 ? 'block' : 'none' }}
      >
        <p>No to-don'ts yet! Add one to get started.</p>
      </div>
    </div>
  );
}
