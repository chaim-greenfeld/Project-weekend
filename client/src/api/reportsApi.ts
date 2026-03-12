import { apiFetch } from "./http";

export async function getReports(filters?: {
    agentCode?: string;
    category?: string;
    urgency?: string;
}) {
    const params = new URLSearchParams();

    if (filters?.agentCode) params.append("agentCode", filters.agentCode);
    if (filters?.category) params.append("category", filters.category);
    if (filters?.urgency) params.append("urgency", filters.urgency);


    const query = params.toString() ? `${params.toString()}` : "";

    return apiFetch(`/reports${query}`, {
        method: "GET",
    });
}


export async function sendingReport(
    message: string,
    category: string,
    urgency: string,
    image?: File
) {

    const formData = new FormData()
    formData.append("message", message)
    formData.append("category", category)
    formData.append("urgency", urgency)
    if (image) formData.append("image", image)

    return apiFetch('/', {
        method: 'POST',
        body: formData
    })
}