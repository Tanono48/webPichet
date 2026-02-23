import { AppBar, Toolbar, Typography, IconButton, Drawer, List, ListItem, ListItemText } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const pages = [
    { text: "Status", path: "/" },
    { text: "Report", path: "/report" },
    { text: "Admin", path: "/admin" }
  ];

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>QR Computer System</Typography>
          <IconButton color="inherit" edge="start" sx={{ display: { xs: "block", md: "none" } }} onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
          <div style={{ display: "flex", gap: 10, flexGrow: 1, justifyContent: "flex-end", display: { xs: "none", md: "flex" } }}>
            {pages.map(p => <Typography key={p.text} component={Link} to={p.path} color="inherit" sx={{ textDecoration: "none", mr: 2 }}>{p.text}</Typography>)}
          </div>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <List>
          {pages.map(p => (
            <ListItem button key={p.text} component={Link} to={p.path} onClick={() => setOpen(false)}>
              <ListItemText primary={p.text} />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}
