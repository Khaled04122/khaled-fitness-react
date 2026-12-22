import {
  Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Button, Box
} from "@mui/material";

import { useState } from "react";
import { useUsers } from "../../Hooks/useUsers";

export default function EditUserForm({ user, setSelectedUser }) {
  const { editUser } = useUsers();

  const [data, setData] = useState({
    name: user.name,
    email: user.email,
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (editUser(user.id, data)) {
      setSelectedUser(null);
    }
  };

  return (
    <Dialog open={true} onClose={() => setSelectedUser(null)}>

      <DialogTitle>Edit User</DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>

          <TextField label="Name" name="name"
            value={data.name} onChange={handleChange} />

          <TextField label="Email" name="email" type="email"
            value={data.email} onChange={handleChange} />

        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setSelectedUser(null)}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>

    </Dialog>
  );
}