import {
  Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Button, Box
} from "@mui/material";

import { useState } from "react";
import { useUsers } from "../../Hooks/useUsers";

export default function AddUserForm({ setOpenAddForm }) {
  const { addUser } = useUsers();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (addUser(data)) {
      setOpenAddForm(false);
    }
  };

  return (
    <Dialog open={true} onClose={() => setOpenAddForm(false)}>

      <DialogTitle>Add New User</DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>

          <TextField label="Name" name="name"
            value={data.name} onChange={handleChange} />

          <TextField label="Email" name="email" type="email"
            value={data.email} onChange={handleChange} />

          <TextField label="Password" name="password" type="password"
            value={data.password} onChange={handleChange} />

        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpenAddForm(false)}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSubmit}>
          Add User
        </Button>
      </DialogActions>

    </Dialog>
  );
}