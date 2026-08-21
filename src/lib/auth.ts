import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "transmissionpme-cameroun-secret-key-2024"
);

export interface UserSession {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
}

export async function createSession(user: UserSession): Promise<string> {
  const token = await new SignJWT({
    id: user.id,
    email: user.email,
    role: user.role,
    firstName: user.firstName,
    lastName: user.lastName,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET);

  return token;
}

export async function getSession(): Promise<UserSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;

    if (!token) return null;

    const { payload } = await jwtVerify(token, JWT_SECRET);

    return {
      id: payload.id as string,
      email: payload.email as string,
      role: payload.role as string,
      firstName: payload.firstName as string,
      lastName: payload.lastName as string,
    };
  } catch {
    return null;
  }
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

export function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    admin: "Administrateur",
    cedant: "Cédant",
    repreneur: "Repreneur",
    banque: "Banque",
    cabinet: "Cabinet",
    notaire: "Notaire",
    expert_comptable: "Expert-comptable",
    investisseur: "Investisseur",
  };
  return labels[role] || role;
}
