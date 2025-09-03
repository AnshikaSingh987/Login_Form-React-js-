export async function login(email, password) {
  // Vite proxy use ho raha hai — frontend se same origin request hoga
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error('Login failed bro!');
  return await res.text();
}
