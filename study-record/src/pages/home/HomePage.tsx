import { Link } from "react-router";

const HomePage = () => {
  return (
    <div>
      <h1>ホーム</h1>
      <nav>
        <ul>
          <li>
            <Link to={"dashboard"}>ダッシュボード</Link>
          </li>
          <li>
            <Link to={"records"}>学習記録一覧</Link>
          </li>
          <li>
            <Link to={"records/new"}>学習記録作成</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default HomePage;
