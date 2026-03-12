const VITE_API_URL = import.meta.env.VITE_API_URL
export async function apiFetch(path: string, options: RequestInit = {}) {
  console.log("URL:", `${VITE_API_URL}${path}`)
  console.log("options", options)
  const response = await fetch(`${VITE_API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.headers || {}),
    },
  });
  console.log(response)

  const data = await response.json()

  if (!response.ok) {
    throw new Error( "Request failed");
  }

  return data;
}