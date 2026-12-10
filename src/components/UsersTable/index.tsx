import { useState } from "react";
import { useUsers } from "../../hooks/useUsers";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";

const UsersTable = () => {
  const { users, handleDeleteUser, handleEditUser } = useUsers();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;
  const totalPages = Math.ceil(users.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedUsers = users.slice(startIndex, startIndex + pageSize);

  function handlePreviousPage() {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }

  function handleNextPage() {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead className="bg-bgthead">
            <tr>
              <th className="px-6 py-4 text-sm font-medium text-textsecondary">
                NOME
              </th>

              <th className="px-6 py-4 text-sm font-medium text-textsecondary">
                E-MAIL
              </th>

              <th className="px-6 py-4 text-sm font-medium text-textsecondary">
                AÇÕES
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.map((user) => (
              <tr
                key={user._id}
                className="border-t border-gray-200 hover:bg-gray-50"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-bgprimary font-medium">
                      {user.name.charAt(0)}
                    </div>

                    <span className="text-sm font-medium text-textprimary">
                      {user.name}
                    </span>
                  </div>
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-sm text-textprimary">
                  {user.email}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      className="cursor-pointer"
                      onClick={() => handleEditUser(user._id)}
                    >
                      <EditOutlinedIcon sx={{ color: "purple" }} />
                    </button>
                    <button
                      className="cursor-pointer"
                      onClick={() => handleDeleteUser(user._id)}
                    >
                      <DeleteOutlinedIcon sx={{ color: "red" }} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 border-t border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm text-textsecondary">
          {users.length} usuários
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="cursor-pointer rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Anterior
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 w-9 rounded-md text-sm cursor-pointer ${
                  currentPage === page
                    ? "bg-bgprimary text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ),
          )}

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="cursor-pointer rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Próxima
          </button>
        </div>
      </div>
    </div>
  );
};

export default UsersTable;
