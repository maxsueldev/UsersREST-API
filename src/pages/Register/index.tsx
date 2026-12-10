import { Alert, Snackbar } from "@mui/material";
import { useUsers } from "../../hooks/useUsers";
import { useSnackbarAlert } from "../../hooks/useSnackbarAlert";
import Intro from "../../components/Intro";
import { Link } from "react-router-dom";

const Register = () => {
  const {
    registerUser,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
  } = useUsers();

  const { openAlert, handleCloseAlert } = useSnackbarAlert();

  return (
    <Intro
      textoApresentacao="Comece uma gestão mais humana."
      subtituloApresentacao="Crie sua conta e centralize usuários, perfis e permissões em um só lugar."
      detalheCard="NOVO CADASTRO"
      tituloCard="Crie sua conta"
      subtituloCard="Preencha seus dados para começar."
    >
      <form action={registerUser}>
        <div className="inputsForm flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-bold text-sm">
              Nome
            </label>
            <input
              type="text"
              placeholder="Seu nome"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-xl px-4 py-3 border-borderform w-full lg:min-w-96"
            />
          </div>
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

        <button
          className="cursor-pointer bg-bgprimary text-white w-full lg:min-w-96 h-11 rounded-xl mt-5 mb-2"
          type="submit"
        >
          Cadastrar
        </button>
      </form>

      <div className="flex justify-center text-sm mb-4">
        <p className="text-textsecondary">Já possui uma conta?</p>
        <Link to="/login">
          <span className="text-bgprimary font-bold ml-1">
            Voltar para o login
          </span>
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

export default Register;
