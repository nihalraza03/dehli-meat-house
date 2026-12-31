export function ErrorBox({ message }) {
  return (
    <div role="alert" className="mt-6 rounded-2xl border-2 border-mirch bg-white p-8">
      <h3 className="text-2xl font-extrabold text-mirch">The menu could not load</h3>
      <p className="mt-2 text-lg">
        We can't reach the kitchen right now. Check that the server is running, then try again.
      </p>
      <p className="mt-1 text-soft">Details: {message}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-5 cursor-pointer rounded-lg bg-plum px-5 py-2.5 text-lg font-bold text-white hover:bg-plum-dark"
      >
        Try again
      </button>
    </div>
  );
}
