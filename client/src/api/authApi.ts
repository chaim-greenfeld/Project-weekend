import { apiFetch } from "./http";


export async function login(agentCode: string, password: string) {
    return apiFetch('/auth/login', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({agentCode, password})
    })
}

export async function getMe() {
  return apiFetch("/auth/me", {
    method: "GET",
  });
}

export async function logout() {
  return apiFetch("/auth/logout", {
    method: "GET",
  });
}