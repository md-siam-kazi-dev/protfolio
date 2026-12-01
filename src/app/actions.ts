"use server";

export async function submitContact(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  // TODO: Connect email provider (e.g., Resend, SendGrid, or a custom API route)
  console.log("Contact form submission:", { name, email, subject, message });
  console.log("TODO: Connect email provider to send this data to your email.");

  // void — form action expects Promise<void>
}