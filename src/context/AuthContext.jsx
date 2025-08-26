import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { storage } from "../utils/storage.js";

const AuthContext = createContext(null);
export function AuthProvider({ children }){
  const [user, setUser] = useState(storage.get("sessionUser", null));

  useEffect(()=>storage.set("sessionUser", user), [user]);

  const signin = (role, email, password) => {
    const users = storage.get(role==="driver"?"drivers":"customers", []);
    const found = users.find(u => u.email === email && u.password === password);
    if(!found) throw new Error("Invalid credentials");
    const session = { id: found.id, role, email: found.email, wallet: found.wallet ?? 500 };
    setUser(session);
    return session;
  };

  const signup = (role, payload) => {
    const key = role==="driver"?"drivers":"customers";
    const list = storage.get(key, []);
    if(list.find(u => u.email === payload.email)) throw new Error("Email already in use");
    const id = crypto.randomUUID();
    const record = { id, ...payload, wallet: 500, createdAt: Date.now() };
    storage.set(key, [...list, record]);
    return true;
  };

  const signout = ()=> setUser(null);

  const value = useMemo(()=>({ user, signin, signup, signout, isAuthed: !!user }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
