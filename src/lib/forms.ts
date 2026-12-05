export type FormSubmission = {
  form: string;
  fields: Record<string, string>;
};

export async function submitForm({ form, fields }: FormSubmission): Promise<{ ok: boolean }> {
  const endpoint = form === "contact" ? "/api/contact" : "/api/newsletter";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form, ...fields }),
  });
  return { ok: res.ok };
}
