import * as React from "react";
import Box from "@mui/material/Box";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { FixedSizeList } from "react-window";
import useUser from "../hooks/useUser";

export default function VirtualizedList() {
  const { signupuser } = useUser();

  return (
    <Box
      sx={{
        width: "100%",
        height: 200,
        minWidth: 390,
        bgcolor: "#778899",
        position: "absolute",
        color: "white",
        zIndex: 50,
        borderRadius: "20px",
        overflow: "hidden",
      }}
    >
      <FixedSizeList
        height={200}
        width={360}
        itemSize={46}
        itemCount={signupuser.length}
        overscanCount={5}
      >
        {({ index, style }) => {
          const user = signupuser[index];
          if (!user) return null;

          return (
            <ListItem style={style} key={index} component="div" disablePadding>
              <ListItemButton sx={{ display: "flex", gap: "16px" }}>
                <div className="bg-blue-700 px-3 py-1 text-white rounded-full text-center rounded-2xl">
                  <span>{user.username.charAt(0)}</span>
                </div>
                <ListItemText primary={user.username} />
              </ListItemButton>
            </ListItem>
          );
        }}
      </FixedSizeList>
    </Box>
  );
}
