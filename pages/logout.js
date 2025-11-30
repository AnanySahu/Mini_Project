export default function Logout() {
  if (typeof window !== "undefined") {
    document.cookie = "authToken=; Path=/; Max-Age=0";
    window.location.href = "/";
  }

  return <p>Logging out...</p>;
}
