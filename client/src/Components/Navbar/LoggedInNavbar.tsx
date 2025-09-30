import React from "react";
import LogoutButton from '../../utils/logout.js';
import TimeMachineApp from '../../Calendar/TimeMachineApp.tsx';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Stack,
  Link,
  Box
} from "@mui/material";
import sloth from './sloth.jpeg';

const pages = [
  { name: "User Page", id: "home" },
  { name: "Calendar", id: "calendar" },
  { name: "Notes", id: "notes" },
  { name: "Pomodoro", id: "pomodoro" },
  { name: "Update info", id: "update" }
];

const Navbar = () => {
  return (
    <AppBar position="static">
      <Container>
        <Toolbar>
          <Box
            component="img"
            sx={{ height: 80, marginRight: 0 }}  
            alt="Logo"
            src={sloth}
          />
          <Box sx={{ flexGrow: 1 }} />
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack direction="row" gap={3}>
              {pages.map(page => (
                <Link
                  key={page.id}
                  href={`/${page.id}`}
                  sx={{ color: "white", textDecoration: "none" }}
                >
                  {page.name}
                </Link>
              ))}
              <LogoutButton />
              <TimeMachineApp/>
            </Stack>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
