import {
    Box, Typography, Paper, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow,
    IconButton, Button, TextField
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import { useUsers } from "../../Hooks/useUsers";
import { useState } from "react";
import AddUserForm from "./AddUserForm";
import EditUserForm from "./EditUserForm";

export default function ManageUsers() {

    const { users, deleteUser } = useUsers();

    const [openAddForm, setOpenAddForm] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [search, setSearch] = useState("");

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Box>
            <Typography variant="h4" color="primary" mb={3}>
                Manage Users
            </Typography>

            <Button
                variant="contained"
                startIcon={<PersonAddIcon />}
                sx={{ mb: 3 }}
                onClick={() => setOpenAddForm(true)}
            >
                Add User
            </Button>

            <TextField
                label="Search Users"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                fullWidth
                sx={{ mb: 3 }}
            />

            {openAddForm && (
                <AddUserForm setOpenAddForm={setOpenAddForm} />
            )}

            {selectedUser && (
                <EditUserForm
                    user={selectedUser}
                    setSelectedUser={setSelectedUser}
                />
            )}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Role</TableCell>
                            <TableCell>Membership</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredUsers.map((user) => (
                            <TableRow key={user.id}>

                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.role}</TableCell>

                                <TableCell>
                                    {user.membership
                                        ? user.membership.title
                                        : "No Membership"}
                                </TableCell>

                                <TableCell>

                                    {user.role !== "admin" && (
                                        <IconButton
                                            color="primary"
                                            onClick={() => setSelectedUser(user)}
                                        >
                                            <EditIcon />
                                        </IconButton>
                                    )}

                                    {user.role !== "admin" && (
                                        <IconButton
                                            color="error"
                                            onClick={() => {
                                                if (window.confirm("Delete this user?")) {
                                                    deleteUser(user.id);
                                                }
                                            }}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    )}

                                </TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}