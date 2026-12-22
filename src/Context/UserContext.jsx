import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const UserContext = createContext();

export default function UserProvider({ children }) {
  const navigate = useNavigate();

  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  const register = (data) => {
    if (!data.name || !data.email || !data.password) {
      toast.error("Fill all fields");
      return;
    }

    if (data.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const existingUser = users.find(
      (user) => user.email === data.email
    );

    if (existingUser) {
      toast.error("Email already exists");
      return;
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

    toast.success("Account created");
    navigate("/login");
  };

  const login = (data) => {
    const user = users.find(
      (user) => user.email === data.email &&
                user.password === data.password
    );

    if (!user) {
      toast.error("Invalid email or password");
      return;
    }

    setCurrentUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));

    toast.success("Welcome " + user.name);
    navigate("/");
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
    toast.success("Logged out");
    navigate("/");
  };


  const subscribe = (title, price, duration) => {

    if (!currentUser) {
        toast.error("Please login first");
        navigate("/login");
        return;
    }

    if (currentUser.role !== "user") {
        toast.error("Only members can subscribe");
        return;
    }

    const updatedUser = {
        ...currentUser,
        membership: {
            title: title,
            price: price,
            duration: duration,
        },
    };

    const updatedUsers = users.map((user) => {
        if (user.id === currentUser.id) {
            return updatedUser;
        }

        return user;
    });

    setUsers(updatedUsers);
    setCurrentUser(updatedUser);

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
    );

    toast.success("Membership selected successfully");

    navigate("/user/dashboard");
};


const saveFitnessResult = (result) => {

    if (!currentUser) {
        toast.error("Please login first");
        navigate("/login");
        return;
    }

    if (currentUser.role !== "user") {
        toast.error("Only members can save results");
        return;
    }

    const updatedUser = {
        ...currentUser,
        fitnessResult: result
    };

    const updatedUsers = users.map((user) => {
        if (user.id === currentUser.id) {
            return updatedUser;
        }

        return user;
    });

    setUsers(updatedUsers);
    setCurrentUser(updatedUser);

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
    );

    toast.success("Fitness results saved");
};
const addWeight = (weight) => {

    if (!currentUser || currentUser.role !== "user") {
        return;
    }

    if (!(Number(weight) > 0 && Number(weight) <= 500)) {
        toast.error("Enter a valid weight");
        return;
    }

    const newWeight = {
        weight: Number(weight),
        date: new Date().toLocaleDateString(),
    };

    const weightHistory = currentUser.weightHistory || [];

    const updatedUser = {
        ...currentUser,
        weightHistory: [...weightHistory, newWeight],
    };

    const updatedUsers = users.map((user) => {
        if (user.id === currentUser.id) {
            return updatedUser;
        }

        return user;
    });

    setUsers(updatedUsers);
    setCurrentUser(updatedUser);

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
    );

    toast.success("Weight saved");
};
  return (
    <UserContext.Provider
     value={{ users, setUsers, currentUser, register, login, logout, subscribe, saveFitnessResult, addWeight }}>
      {children}
    </UserContext.Provider>
  );
}