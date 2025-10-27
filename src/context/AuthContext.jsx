import { Children, createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext()

export const AuthProvider = ({ Children }) => {
    const [user, setUser] = useState(null)

    // Load userif already logged in
    useEffect(() => {
        const storedUser = localStorage.getItem("user")
        if (storedUser) setUser(JSON.parse(storedUser)) 
    }, [])

    const register = (email, password) => {
        const users = JSON.parse(localStorage.getItem("users")) || []
        const existingUser = users.find((u) => u.email === email)

        if (existingUser) {
            alert("User already exists!")
            return false
        }

        const newUser = { email, password }
        users.push(newUser)
        localStorage.setItem("users", JSON.stringify(users))
        return true
    }

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem("users")) || []
        const validUser = users.find(
            (u) => u.email === email && u.password === password
        )

        if (!validUser) {
            alert("Invalid email or password!")
            return false 
        }

        setUser(validUser)
        localStorage.setItem("user", JSON.stringify(validUser))
        return true
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("user")
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {Children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)