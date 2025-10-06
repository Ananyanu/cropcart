import React from "react";
import { Box, Typography, List, ListItem, ListItemIcon, ListItemText, Divider } from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

const notifications = [
  { id: 1, text: 'New order received from John Doe', type: 'order' },
  { id: 2, text: 'Payment pending for order ORD005', type: 'payment' },
  { id: 3, text: 'Product "Carrot" stock running low', type: 'stock' },
];

const SellerNotifications = () => {
  return (
    <Box sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
      <Typography variant="h4" gutterBottom>
        Notifications
      </Typography>

      <List>
        {notifications.map((notif) => (
          <React.Fragment key={notif.id}>
            <ListItem alignItems="flex-start">
              <ListItemIcon>
                <NotificationsActiveIcon color="primary" />
              </ListItemIcon>
              <ListItemText
                primary={notif.text}
                secondary={new Date().toLocaleString()}
              />
            </ListItem>
            <Divider component="li" />
          </React.Fragment>
        ))}
      </List>
    </Box>
  );
};

export default SellerNotifications;
