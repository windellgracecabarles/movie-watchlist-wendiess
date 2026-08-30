const SummaryBar = ({ movies }) => {
  return (
    <div className="stats shadow mb-6 w-full">
      <div className="stat">
        <div className="stat-title">Total</div>
        <div className="stat-value">
          {movies.length}
        </div>
      </div>

      <div className="stat">
        <div className="stat-title">Watched</div>
        <div className="stat-value">
          {movies.filter((m) => m.watched).length}
        </div>
      </div>

      <div className="stat">
        <div className="stat-title">Unwatched</div>
        <div className="stat-value">
          {movies.filter((m) => !m.watched).length}
        </div>
      </div>
    </div>
  );
};

export default SummaryBar;