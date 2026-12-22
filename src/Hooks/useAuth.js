import { useContext } from "react";
import { UserContext } from "../Context/UserContext";

export function useAuth() {
  return useContext(UserContext);
}