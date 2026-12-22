import { useAuth } from "./useAuth";
import toast from "react-hot-toast";

export function useUsers() {
  const { users, setUsers } = useAuth();

  const addUser = (data) => {
    if (!data.name || !data.email || !data.password) {
      toast.error("Fill all fields");
      return false;
    }

    if (data.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return false;
    }

    const existingUser = users.find(
      (user) => user.email === data.email
    );

    if (existingUser) {
      toast.error("Email already exists");
      return false;
    }

    const newUser = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      password: data.password,
      role: "user",
    };

    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    toast.success("User added");
    return true;
  };

  const deleteUser = (id) => {
    const updatedUsers = users.filter(
      (user) => user.id !== id
    );

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    toast.success("User deleted");
  };


  const editUser = (id, data) => {
  if (!data.name || !data.email) {
    toast.error("Fill all fields");
    return false;
  }

  const existingUser = users.find(
    (user) => user.email === data.email && user.id !== id
  );

  if (existingUser) {
    toast.error("Email already exists");
    return false;
  }

  const updatedUsers = users.map((user) => {
    if (user.id === id) {
      return { ...user, name: data.name, email: data.email };
    }

    return user;
  });

  setUsers(updatedUsers);
  localStorage.setItem("users", JSON.stringify(updatedUsers));

  toast.success("User updated");
  return true;
};
  return { users, addUser, deleteUser, editUser };
}