import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
        gap: "1.25rem",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(4rem, 12vw, 8rem)",
          lineHeight: 1,
          color: "var(--primary-color)",
        }}
      >
        404
      </span>
      <h1 style={{ margin: 0, fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
        {t("notFound.title", "Página no encontrada")}
      </h1>
      <p style={{ margin: 0, color: "var(--text-muted)", maxWidth: "42ch" }}>
        {t("notFound.description", "La ruta que buscás no existe o fue movida.")}
      </p>
      <Link
        to="/"
        style={{
          marginTop: "0.5rem",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.75rem 1.5rem",
          borderRadius: "var(--radius-full)",
          background: "linear-gradient(90deg, var(--primary-color), var(--secondary-color))",
          color: "#fff",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        <FaArrowLeft /> {t("notFound.backHome", "Volver al inicio")}
      </Link>
    </main>
  );
}
