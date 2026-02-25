import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuth = create(
    persist(
        (set)=>({
            user: null,
            token: null,
            isAuth: false,


            login: (data)=>
                set({
                    user: data,
                    token: data.token,
                    isAuth: true,
                }),

            logout: ()=>
                set({
                    user: null,
                    token: null,
                    isAuth: false,
                }),
            register: (newUser) => {
                    const users =
                      JSON.parse(localStorage.getItem("fakeUsers")) || [];
            
                    users.push(newUser);
            
                    localStorage.setItem("fakeUsers", JSON.stringify(users));
                  },

        }),
        {
            name: "auth-storage",
        }
    )
)