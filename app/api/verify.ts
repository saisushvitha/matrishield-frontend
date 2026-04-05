export const verifyBio = async (formData: FormData) => {
  const res = await fetch("http://localhost:8000/verify-bio", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    throw new Error("Backend connection failed. Is FastAPI running?");
  }
  return await res.json();
};