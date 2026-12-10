import { useUsers } from "../../hooks/useUsers";
import { useEffect } from "react";
import AddIcon from "@mui/icons-material/Add";
import UsersTable from "../../components/UsersTable";
import { Alert, Snackbar } from "@mui/material";
import { useSnackbarAlert } from "../../hooks/useSnackbarAlert";

const System = () => {
  const { getUsers, handleCreateUser } = useUsers();
  const { openAlert, handleCloseAlert } = useSnackbarAlert();

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="pt-4 lg:pt-8 lg:px-30">
      <div className="lg:flex lg:justify-between lg:items-center">
        <div>
          <h2 className="font-bold text-3xl lg:text-4xl">Usuários</h2>
          <p className="mt-1 text-textsecondary">
            Gerencie as pessoas que têm acesso à plataforma.
          </p>
        </div>
        <button
          type="button"
          className="self-start inline-flex items-center gap-1 rounded-full bg-bgprimary px-4 py-1.5 lg:px-8 lg:py-3 text-sm leading-none font-semibold text-white cursor-pointer mt-2 lg:mt-0"
          onClick={() => handleCreateUser()}
        >
          <AddIcon sx={{ fontSize: 18 }} />
          <span className="text-base">Novo usuário</span>
        </button>
      </div>
      <div className="my-8">
        <UsersTable />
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

export default System;
