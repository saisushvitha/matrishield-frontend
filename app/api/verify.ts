export const verifyBio = async (formData: FormData) => {
 const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

const response = await fetch(`${API_BASE_URL}/verify-bio`, {
  method: "POST",
  body: formData,
});
  if (!response.ok) {
    throw new Error("Backend connection failed. Is FastAPI running?");
  }
  return await response.json();
};