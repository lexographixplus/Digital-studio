export async function approveBook({ apiUrl, adminSecret, bookId }) {
  const response = await fetch(`${apiUrl}/api/admin/review/approve`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-secret": adminSecret
    },
    body: JSON.stringify({ bookId })
  });

  if (!response.ok) {
    throw new Error("Approval failed");
  }

  return response.json();
}

export async function rejectBook({ apiUrl, adminSecret, bookId, reason }) {
  const response = await fetch(`${apiUrl}/api/admin/review/reject`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-secret": adminSecret
    },
    body: JSON.stringify({ bookId, reason })
  });

  if (!response.ok) {
    throw new Error("Rejection failed");
  }

  return response.json();
}
