function QuestionsView({ onSubmit }) {
  function handleSubmit(e) {
    e.preventDefault();

    const data = {
      movie: e.target[0].value,
      mood: e.target[1].value,
      type: e.target[2].value
    };

    onSubmit(data);
  }

  return (
    <main className="container">

      <div className="logo">
        <img
          src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f37f.svg"
          alt="PopChoice"
        />
        <h1>PopChoice</h1>
      </div>

      <form onSubmit={handleSubmit}>

        <label>What's your favorite movie and why?</label>
        <textarea placeholder="Write here..." />

        <label>New or Classic?</label>
        <select>
          <option>Choose...</option>
          <option>New</option>
          <option>Classic</option>
        </select>

        <label>Fun or Serious?</label>
        <select>
          <option>Choose...</option>
          <option>Fun</option>
          <option>Serious</option>
        </select>

        <button type="submit">
          Let's Go
        </button>

      </form>

    </main>
  );
}

export default QuestionsView;