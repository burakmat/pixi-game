import gameStore from "../store/gameStore";
import { Outlet, useNavigate } from "react-router";

const Layout = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="fixed top-0 left-0 z-10 flex">
        <div
          className=" bg-zinc-900 text-white font-semibold py-2 px-4 rounded cursor-pointer"
          onClick={() => navigate(-1)}
        >
          back
        </div>
        <button
          onClick={() => gameStore.passTurn()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
        >
          End Day
        </button>
      </div>
      <Outlet />
    </div>
  );
};
export default Layout;
