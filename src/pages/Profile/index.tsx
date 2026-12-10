import { Alert, Snackbar } from "@mui/material";
import { useEffect, useRef } from "react";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useUsers } from "../../hooks/useUsers";
import { useSnackbarAlert } from "../../hooks/useSnackbarAlert";

const Profile = () => {
  const {
    name,
    setName,
    email,
    setEmail,
    editMode,
    setEditMode,
    handleUpdate,
    getUserFromLocalStorage,
  } = useUsers();

  const { handleCloseAlert, openAlert } = useSnackbarAlert();
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getUserFromLocalStorage();
  }, []);

  useEffect(() => {
    if (editMode) {
      nameInputRef.current?.focus();
    }
  }, [editMode]);

  const handleEditToggle = () => {
    setEditMode(!editMode);
  };

  return (
    <div className="pt-4 lg:pt-8 xl:px-30">
      <div>
        <h2 className="font-bold text-3xl lg:text-4xl">Meu perfil</h2>
        <p className="mt-1 text-textsecondary">
          Gerencie as pessoas que têm acesso à plataforma.
        </p>
      </div>

      <div className="lg:bg-white lg:mt-6 lg:rounded-2xl p-4 lg:p-10">
        <div className="lg:flex lg:justify-between lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 lg:h-32 lg:w-32 items-center justify-center rounded-full bg-violet-100 text-bgprimary font-medium">
              <span className="text-3xl lg:text-4xl font-bold">
                {name.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-xl font-bold">{name}</p>
              <p className="text-bgprimary">Administrador</p>
            </div>
          </div>

          <div className="mt-4 lg:mt-0">
            {editMode ? (
              <button
                className="bg-bgprimary px-5 py-2 rounded-full cursor-pointer flex gap-2"
                onClick={handleUpdate}
              >
                <EditOutlinedIcon sx={{ color: "white" }} />
                <span className="text-white">Salvar</span>
              </button>
            ) : (
              <button
                className="bg-bgprimary px-5 py-2 rounded-full cursor-pointer flex gap-2"
                onClick={handleEditToggle}
              >
                <EditOutlinedIcon sx={{ color: "white" }} />
                <span className="text-white">Editar usuário</span>
              </button>
            )}
          </div>
        </div>

        <hr className="text-gray-200 my-6" />

        <div className="lg:flex lg:gap-12">
          <div className="flex flex-col mb-4 lg:mb-0">
            <label htmlFor="name" className="text-sm text-textsecondary">
              NOME
            </label>
            <input
              ref={nameInputRef}
              className="bg-bgthead px-6 py-3 rounded-xl w-full lg:w-96 mt-2  "
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!editMode}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm text-textsecondary">
              EMAIL
            </label>
            <input
              className="bg-bgthead px-6 py-3 rounded-xl w-full lg:w-96 mt-2"
              type="text"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!editMode}
            />
          </div>
        </div>
      </div>

      <Snackbar
        open={openAlert.open}
        autoHideDuration={6000}
        onClose={handleCloseAlert}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseAlert}
          severity={openAlert.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {openAlert.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Profile;
