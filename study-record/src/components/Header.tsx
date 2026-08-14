import { Link } from "react-router";

const Header = () => {
  return (
    <header className="bg-emerald-400 flex justify-between items-center">
      <Link to={"/"}>
        <h1 className=" p-4 font-bold text-2xl">学習アプリ</h1>
      </Link>
      <nav className="text-gray-700">
        <ul className="flex gap-4 font-bold mr-4">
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
    </header>
  );
};

export default Header;
