import { createContext, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../interface/User";
import { useSnackbarAlert } from "../hooks/useSnackbarAlert";

interface UsersContextType {
  checkLogin: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  registerUser: (formData: FormData) => Promise<void>;
  updateUser: (user: User) => Promise<User>;
  deleteUser: (id: string) => void;
  handleUpdate: () => void;
  handleCreateUser: () => Promise<void>;
  handleEditUser: (id: string) => void;
  getUserFromLocalStorage: () => void;
  handleDeleteUser: (id: string) => void;
  logout: () => void;
  getUsers: () => Promise<void>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  editMode: boolean;
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  error: string | null;
  loading: boolean;
}

export const UsersContext = createContext<UsersContextType | undefined>(
  undefined,
);

interface UsersProviderProps {
  children: ReactNode;
}

export const UsersProvider: React.FC<UsersProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [users, setUsers] = useState<User[]>([]);

  const navigate = useNavigate();

  const { setOpenAlert } = useSnackbarAlert();

  const checkLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        setError("Email ou senha inválido");
        setOpenAlert({
          open: true,
          message: "Email ou senha inválido",
          severity: "error",
        });
        setEmail("");
        setPassword("");
        setLoading(false);
        return;
      }

      const data = await response.json();
      const { user, token } = data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setEmail("");
      setPassword("");
      // setOpenAlert({
      //   open: true,
      //   message: "Seja bem-vindo!",
      //   severity: "success",
      // });
      navigate("/");
    } catch (err: any) {
      console.log(err);
      setError("Erro no servidor");
      setOpenAlert({
        open: true,
        message: "Erro no servidor",
        severity: "error",
      });
      setEmail("");
      setPassword("");

      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const createUserRequest = async (formData: FormData): Promise<boolean> => {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password.trim()
    ) {
      const message = "Preencha todos os campos para cadastrar";
      setError(message);
      setOpenAlert({
        open: true,
        message,
        severity: "error",
      });
      return false;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        const message =
          data?.message || data?.error || "Houve um erro nos dados";

        setError(message);

        setOpenAlert({
          open: true,
          message,
          severity: "error",
        });

        return false;
      }

      return true;
    } catch (error) {
      console.error("Erro ao cadastrar usuário:", error);
      setError("Erro no servidor");
      setOpenAlert({
        open: true,
        message: "Erro no servidor",
        severity: "error",
      });
      return false;
    }
  };

  const registerUser = async (formData: FormData) => {
    if (!(await createUserRequest(formData))) return;

    setEmail("");
    setPassword("");
    setName("");

    setOpenAlert({
      open: true,
      message: "Usuário cadastrado com sucesso!",
      severity: "success",
    });

    navigate("/login");
  };

  const updateUser = async (user: User) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/users/${user._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        },
      );

      if (!response.ok) {
        setOpenAlert({
          open: true,
          message: `Erro ao atualizar usuário: ${response.status}`,
          severity: "error",
        });
        throw new Error(`Erro ao atualizar usuário: ${response.status}`);
      }

      const updatedUser: User = await response.json();
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setOpenAlert({
        open: true,
        message: "Usuário atualizado com sucesso!",
        severity: "success",
      });

      return updatedUser;
    } catch (error) {
      setOpenAlert({
        open: true,
        message: `Erro ao salvar usuário: ${error}`,
        severity: "error",
      });
      console.error("Erro ao salvar usuário:", error);
      throw error;
    }
  };

  const handleUpdate = () => {
    if (!user) return;

    const updatedUser: User = { ...user, name, email };
    updateUser(updatedUser);

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditMode(false);
  };

  const handleCreateUser = async () => {
    const name = prompt("Nome:");
    if (name === null) return;

    const email = prompt("Email:");
    if (email === null) return;

    const password = prompt("Senha:");
    if (password === null) return;

    const formData = new FormData();
    formData.set("name", name);
    formData.set("email", email);
    formData.set("password", password);

    if (!(await createUserRequest(formData))) return;

    setOpenAlert({
      open: true,
      message: "Usuário criado com sucesso!",
      severity: "success",
    });
    void getUsers();
  };

  const handleEditUser = async (id: string) => {
    const user = users.find((u) => u._id === id);
    if (!user) return;
    const newName = prompt("Novo nome:", user.name);
    const newEmail = prompt("Novo email:", user.email);
    if (newName && newEmail) {
      try {
        const updatedUser = await updateUser({
          ...user,
          name: newName,
          email: newEmail,
        });

        setUsers((prev) =>
          prev.map((u) => (u._id === updatedUser._id ? updatedUser : u)),
        );

        setOpenAlert({
          open: true,
          message: "Usuário alterado com sucesso!",
          severity: "success",
        });
      } catch (error) {
        setOpenAlert({
          open: true,
          message: `Erro ao atualizar usuário: ${error}`,
          severity: "error",
        });
        console.error("Erro ao atualizar usuário:", error);
      }
    }
  };

  const getUserFromLocalStorage = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser: User = JSON.parse(storedUser);
        setUser(parsedUser);
        setName(parsedUser.name);
        setEmail(parsedUser.email);
      } catch (error) {
        console.error("Erro ao buscar usuário no localstorage:", error);
        setUser(null);
      }
    }
  };

  const getUsers = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`);

      if (!response.ok) throw new Error("Erro ao buscar usuários");

      const data: User[] = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Erro ao pegar dados dos usuários:", error);
      setOpenAlert({
        open: true,
        message: `Erro ao pegar dados dos usuários: ${error}`,
        severity: "error",
      });
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDeleteUser = (id: string) => {
    if (confirm("Deseja excluir este usuário?")) deleteUser(id);
  };

  const deleteUser = async (id: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/users/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        console.error("Erro ao deletar usuário:", response.status);

        setOpenAlert({
          open: true,
          message: `Erro ao deletar usuário: ${response.status}`,
          severity: "error",
        });
      }

      setOpenAlert({
        open: true,
        message: `Usuário deletado com sucesso!`,
        severity: "success",
      });

      setUsers((prev) => prev.filter((u) => u._id !== id));

      return response.json();
    } catch (error) {
      console.error("Erro no servidor: ", error);

      setOpenAlert({
        open: true,
        message: `Erro no servidor: ${error}`,
        severity: "error",
      });
    }
  };

  return (
    <UsersContext.Provider
      value={{
        checkLogin,
        registerUser,
        updateUser,
        deleteUser,
        handleUpdate,
        handleCreateUser,
        handleEditUser,
        getUserFromLocalStorage,
        handleDeleteUser,
        logout,
        getUsers,
        users,
        setUsers,
        editMode,
        setEditMode,
        user,
        setUser,
        email,
        setEmail,
        password,
        setPassword,
        name,
        setName,
        error,
        loading,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
};
