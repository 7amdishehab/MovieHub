export default function Message({ title, children, action, as: Tag = "h2" }) {
  return (
    <div className="max-w-xl py-16">
      <Tag className="board-text text-5xl text-balance">{title}</Tag>
      <p className="mt-4 text-lg text-soft">{children}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function LoadError({ error, retry }) {
  const offline = !error?.status;
  return (
    <div role="alert">
      <Message
        title="The list didn’t load"
        action={
          <button type="button" className="button-red" onClick={retry}>
            Try again
          </button>
        }
      >
        {offline
          ? "TMDB could not be reached. Check your connection."
          : "TMDB, where the films come from, returned an error. It is usually back within a few minutes."}
      </Message>
    </div>
  );
}
