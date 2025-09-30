import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Stack,
  Link,
  Drawer,
  List,
  ListItem,
  IconButton,
  Button,
  Box
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import sloth from './sloth.jpeg';
import LogoutButton from '../../utils/logout.js';
import TimeMachineApp from '../../Calendar/TimeMachineApp.tsx';

const pages = [
  { name: "User Page", id: "home" },
  { name: "Calendar", id: "calendar" },
  { name: "Notes", id: "notes" },
  { name: "Pomodoro", id: "pomodoro" },
  { name: "Update info", id: "update" }
];

export default function LoggedInNavbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // drawer open or hidden
  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  // content of drawer
  const drawerList = (
    <Stack
      direction="vertical"
      justifyContent="space-between"
      alignItems="center"
    >
      <Stack direction="vertical" gap={3}>
        {pages.map(page => (
          <Link
            key={page.id}
            href={`/${page.id}`}
            sx={{ color: "white", textDecoration: "none" }}
          >
          {page.name}
        </Link>
      ))}
      </Stack>
    </Stack>
  );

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
          <TimeMachineApp/>
          <Box sx={{ flexGrow: 3 }} />
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems="center"
            sx={{ display: { xs: 'none', sm: 'flex' } }}
          >
            <Stack 
              direction={{ xs: 'column', sm: 'row' }}
              gap={3}
              >
              {pages.map(page => (
                <Link
                  key={page.id}
                  href={`/${page.id}`}
                  sx={{ color: "white", textDecoration: "none" }}
                >
                  {page.name}
                </Link>
              ))}
            </Stack>
          </Stack>
          <LogoutButton />
          {/* Drawer for mobile navigation */}
          <Drawer open={drawerOpen} onClose={toggleDrawer(false)}>
            <List>
              {pages.map(page => (
                <ListItem button key={page.id} component="a" href={`/${page.id}`}>
                  {page.name}
                </ListItem>
              ))}
            </List>
          </Drawer>
          <IconButton 
          sx={{ display: { xs: "flex", sm: "none" } }} 
          onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
