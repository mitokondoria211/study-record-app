import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div>
      <h2>404 - ページが見つかりません</h2>
      <p>お探しのページは存在しないか、移動した可能性があります。</p>
      <Link to={"/"}>トップページに戻る</Link>
    </div>
  );
};

export default NotFound;
