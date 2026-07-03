function ResultView({ goAgain, data }) {
  return (
    <main className="container">

      <div className="logo">
        <img
          src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f37f.svg"
          alt="PopChoice"
        />
        <h1>PopChoice</h1>
      </div>

      <div className="result-card">

        <h2>{data?.title}</h2>

        <p>
          <strong>Release Year:</strong> {data?.year}
        </p>

        <p>{data?.description}</p>

        <h3>Why we recommend it</h3>
        <p>{data?.why}</p>

        <button onClick={goAgain}>
          Go Again
        </button>

      </div>

    </main>
  );
}

export default ResultView;