import { Alert, CircularProgress, Snackbar } from "@mui/material";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../../hooks/useUsers";
import { useSnackbarAlert } from "../../hooks/useSnackbarAlert";

import Intro from "../../components/Intro";

const Login = () => {
  const { checkLogin, email, setEmail, password, setPassword, loading } =
    useUsers();

  const { handleCloseAlert, openAlert } = useSnackbarAlert();

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <Intro
      textoApresentacao="Pessoas organizadas. Acessos seguros."
      subtituloApresentacao="Gerencie sua equipe com clareza, velocidade e a segurança que sua operação precisa."
      detalheCard="BEM-VINDO"
      tituloCard="Acesse sua conta"
      subtituloCard="Entre com seus dados para continuar."
    >
      <form onSubmit={checkLogin}>
        <div className="inputsForm flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-bold text-sm">
              Email
            </label>
            <input
              type="text"
              placeholder="voce@empresa.com"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-xl px-4 py-3 border-borderform w-full lg:min-w-96"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="senha" className="font-bold text-sm">
              Senha
            </label>
            <input
              type="password"
              placeholder="Digite sua senha"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border rounded-xl px-4 py-3 border-borderform w-full lg:min-w-96"
            />
          </div>
        </div>

        <div className="text-center">
          {loading && <CircularProgress className="mt-6" />}
        </div>

        <button
          className="cursor-pointer bg-bgprimary text-white w-full lg:min-w-96 h-11 rounded-xl mt-5 mb-2"
          type="submit"
        >
          {loading ? "Entrando" : "Entrar"}
        </button>
      </form>

      <div className="flex justify-center text-sm mb-4">
        <p className="text-textsecondary">Ainda não tem uma conta?</p>
        <Link to="/register">
          <span className="text-bgprimary font-bold ml-1">Cadastre-se</span>
        </Link>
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
    </Intro>
  );
};

export default Login;
