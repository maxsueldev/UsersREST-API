import { Avatar, Box, IconButton, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../../hooks/useUsers";
import logoNuvemID from "../../../public/logo2.png";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import LogoutIcon from "@mui/icons-material/Logout";

const Header = () => {
  const navigate = useNavigate();
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const { user, logout } = useUsers();

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <header className="bg-white px-12 py-5 flex justify-between items-center border-b-1 border-gray-200">
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img src={logoNuvemID} alt="Logo NuvemID" />
        <p className="font-bold text-xl invisible md:visible">NuvemID</p>
      </div>
      <div className="flex items-center gap-3">
        <p className="font-bold text-sm invisible md:visible">{user?.name}</p>
        <Box sx={{ flexGrow: 0 }}>
          <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
            <Avatar
              sx={{ bgcolor: "#ececff", cursor: "pointer" }}
              alt={user?.name}
            >
              <p className="text-bgprimary">
                {user?.name ? user.name[0].toUpperCase() : "?"}
              </p>
            </Avatar>
          </IconButton>
          <Menu
            sx={{ mt: "50px" }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            slotProps={{
              paper: {
                sx: {
                  minWidth: 260,
                  boxSizing: "border-box",
                  borderRadius: "12px",
                },
              },
              list: {
                sx: { width: "100%" },
              },
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <p className="text-sm">{user?.name}</p>
              <p className="text-xs text-textsecondary">{user?.email}</p>
            </Box>
            <MenuItem
              onClick={() => {
                handleCloseUserMenu();
                navigate("/profile");
              }}
            >
              <PersonRoundedIcon sx={{ color: "#5b5ce2" }} className="mr-4" />
              <p className="text-bgprimary">Perfil</p>
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleCloseUserMenu();
                logout();
              }}
            >
              <LogoutIcon sx={{ color: "red" }} className="mr-4" />
              <p className="text-red-700">Sair</p>
            </MenuItem>
          </Menu>
        </Box>
      </div>
    </header>
  );
};

export default Header;
