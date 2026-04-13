import { useEffect, useState } from "react";
import { getUsers } from "../../services";

function Users({ active }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const data = await getUsers();
      setUsers(data);
    };
    if (active === "users" && users.length === 0) getData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <div
      className={`${active === "users" ? "flex" : "hidden"} flex-wrap justify-center gap-5 bg-slate-100 rounded-3xl shadow-xl overflow-hidden border border-slate-100 `}
    >
      {users.map((user) => (
        <div
          key={user.id}
          className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-3 basis-62.5"
        >
          <img
            src={user.image}
            className="rounded-full w-16 h-16 object-cover"
          />
          <div>
            <h2 className="font-bold text-slate-900 text-lg">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-slate-400 text-sm">Age: {user.age}</p>
          </div>
          <p className="text-slate-500 text-sm">{user.email}</p>
          <p className="text-slate-500 text-sm">{user.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default Users;
